/**
 * FinanceQuest Supabase Database Module
 * Manages all database operations and offline sync
 * Depends on: config.js (window.FinanceQuestConfig)
 * CDN: https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2
 */

window.DB = {
  // Supabase client instance
  client: null,
  supabase: null, // alias for compatibility
  isInitialized: false,
  isOfflineMode: false, // true when Supabase not configured
  isOnlineStatus: navigator.onLine,
  pendingSyncData: [],

  // ============================================
  // INITIALIZATION
  // ============================================

  /**
   * Initialize Supabase client and set up auth listener
   * Falls back to offline/demo mode if credentials are placeholders
   * @returns {Promise<{data: boolean, error: null|Error}>}
   */
  async init() {
    try {
      const config = window.FinanceQuestConfig || {};
      const { SUPABASE_URL, SUPABASE_ANON_KEY } = config;

      // Detect placeholder credentials → enable offline demo mode
      const isPlaceholder = !SUPABASE_URL || !SUPABASE_ANON_KEY ||
        SUPABASE_URL.includes('VOTRE_') || SUPABASE_ANON_KEY.includes('VOTRE_') ||
        SUPABASE_URL === '' || SUPABASE_ANON_KEY === '';

      if (isPlaceholder || !window.supabase) {
        console.warn('⚠️ Supabase not configured — running in OFFLINE DEMO MODE');
        console.warn('Edit js/config.js with your Supabase URL and anon key to enable cloud sync.');
        this.isOfflineMode = true;
        this.isInitialized = true;
        // Create a mock supabase object for compatibility
        this.client = this._createMockClient();
        this.supabase = this.client;
        return { data: true, error: null };
      }

      // Initialize real Supabase client
      this.client = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
      this.supabase = this.client;
      this.isInitialized = true;

      // Set up auth state listener
      this.client.auth.onAuthStateChange((event, session) => {
        console.log('Auth state changed:', event);
        if (event === 'SIGNED_OUT') {
          this.clearLocal();
        }
      });

      // Set up online/offline listeners
      window.addEventListener('online', () => {
        console.log('Connection restored');
        this.isOnlineStatus = true;
        this.onOnline();
      });

      window.addEventListener('offline', () => {
        console.log('Connection lost');
        this.isOnlineStatus = false;
      });

      console.log('Supabase initialized successfully');
      return { data: true, error: null };
    } catch (error) {
      console.error('Supabase init error:', error);
      // Fallback to offline mode on any error
      this.isOfflineMode = true;
      this.isInitialized = true;
      this.client = this._createMockClient();
      this.supabase = this.client;
      return { data: true, error: null };
    }
  },

  /**
   * Creates a mock Supabase client for offline/demo mode
   * All reads come from localStorage, all writes go to localStorage
   */
  _createMockClient() {
    const mockQuery = (table) => {
      const chain = {
        _table: table,
        _filters: {},
        select: () => chain,
        insert: (data) => { chain._insertData = data; return chain; },
        update: (data) => { chain._updateData = data; return chain; },
        upsert: (data) => { chain._upsertData = data; return chain; },
        delete: () => chain,
        eq: (col, val) => { chain._filters[col] = val; return chain; },
        single: () => {
          const stored = JSON.parse(localStorage.getItem('fq_' + table) || '[]');
          const filtered = stored.find(row => {
            return Object.entries(chain._filters).every(([k, v]) => row[k] === v);
          });
          return Promise.resolve({ data: filtered || null, error: null });
        },
        order: () => chain,
        limit: () => chain,
        then: (resolve) => {
          if (chain._upsertData) {
            const stored = JSON.parse(localStorage.getItem('fq_' + table) || '[]');
            const items = Array.isArray(chain._upsertData) ? chain._upsertData : [chain._upsertData];
            items.forEach(item => {
              const idx = stored.findIndex(r => r.id === item.id);
              if (idx >= 0) stored[idx] = { ...stored[idx], ...item };
              else stored.push(item);
            });
            localStorage.setItem('fq_' + table, JSON.stringify(stored));
            return resolve({ data: items, error: null });
          }
          const stored = JSON.parse(localStorage.getItem('fq_' + table) || '[]');
          const filtered = stored.filter(row => {
            return Object.entries(chain._filters).every(([k, v]) => row[k] === v);
          });
          return resolve({ data: filtered, error: null });
        }
      };
      return chain;
    };

    return {
      auth: {
        getSession: () => Promise.resolve({ data: { session: null }, error: null }),
        signInWithPassword: () => Promise.resolve({ data: { user: null, session: null }, error: { message: 'Demo mode' } }),
        signInWithOtp: () => Promise.resolve({ data: null, error: { message: 'Demo mode' } }),
        signUp: () => Promise.resolve({ data: { user: null }, error: { message: 'Demo mode' } }),
        signOut: () => Promise.resolve({ error: null }),
        onAuthStateChange: (cb) => ({ data: { subscription: { unsubscribe: () => {} } } }),
      },
      from: (table) => mockQuery(table),
    };
  },

  /**
   * Check if app is online
   * @returns {boolean}
   */
  isOnline() {
    return this.isOnlineStatus;
  },

  /**
   * Called when connection is restored
   * @returns {Promise<void>}
   */
  async onOnline() {
    console.log('Syncing data after reconnect...');
    const user = await this.getCurrentUser();
    if (user && user.data) {
      await this.fullSync(user.data.id);
    }
  },

  // ============================================
  // AUTHENTICATION
  // ============================================

  /**
   * Sign in with email and password
   * @param {string} email
   * @param {string} password
   * @returns {Promise<{data: any, error: null|Error}>}
   */
  async signInWithEmail(email, password) {
    try {
      if (!this.isInitialized) {
        throw new Error('Supabase not initialized');
      }

      const { data, error } = await this.client.auth.signInWithPassword({
        email,
        password
      });

      if (error) throw error;
      console.log('Sign in successful:', email);
      return { data, error: null };
    } catch (error) {
      console.error('Sign in error:', error);
      return { data: null, error };
    }
  },

  /**
   * Create new account with email and password
   * @param {string} email
   * @param {string} password
   * @returns {Promise<{data: any, error: null|Error}>}
   */
  async signUpWithEmail(email, password) {
    try {
      if (!this.isInitialized) {
        throw new Error('Supabase not initialized');
      }

      const { data, error } = await this.client.auth.signUp({
        email,
        password
      });

      if (error) throw error;
      console.log('Sign up successful:', email);
      return { data, error: null };
    } catch (error) {
      console.error('Sign up error:', error);
      return { data: null, error };
    }
  },

  /**
   * Send magic link for passwordless sign in
   * @param {string} email
   * @returns {Promise<{data: any, error: null|Error}>}
   */
  async signInWithMagicLink(email) {
    try {
      if (!this.isInitialized) {
        throw new Error('Supabase not initialized');
      }

      const { data, error } = await this.client.auth.signInWithOtp({
        email
      });

      if (error) throw error;
      console.log('Magic link sent to:', email);
      return { data, error: null };
    } catch (error) {
      console.error('Magic link error:', error);
      return { data: null, error };
    }
  },

  /**
   * Sign out current user
   * @returns {Promise<{data: any, error: null|Error}>}
   */
  async signOut() {
    try {
      if (!this.isInitialized) {
        throw new Error('Supabase not initialized');
      }

      const { error } = await this.client.auth.signOut();
      if (error) throw error;

      console.log('Sign out successful');
      return { data: true, error: null };
    } catch (error) {
      console.error('Sign out error:', error);
      return { data: null, error };
    }
  },

  /**
   * Get current authenticated user
   * @returns {Promise<{data: any, error: null|Error}>}
   */
  async getCurrentUser() {
    try {
      if (!this.isInitialized) {
        throw new Error('Supabase not initialized');
      }

      const { data: { user }, error } = await this.client.auth.getUser();
      if (error) throw error;

      return { data: user, error: null };
    } catch (error) {
      console.error('Get current user error:', error);
      return { data: null, error };
    }
  },

  /**
   * Listen for auth state changes
   * @param {Function} callback - Called with (user) on auth changes
   * @returns {Function} Unsubscribe function
   */
  onAuthStateChange(callback) {
    try {
      if (!this.isInitialized) {
        console.error('Supabase not initialized');
        return () => {};
      }

      const { data: { subscription } } = this.client.auth.onAuthStateChange(
        (event, session) => {
          callback(session?.user || null);
        }
      );

      return () => subscription?.unsubscribe();
    } catch (error) {
      console.error('Auth state listener error:', error);
      return () => {};
    }
  },

  // ============================================
  // PROFILE
  // ============================================

  /**
   * Fetch user profile
   * @param {string} userId
   * @returns {Promise<{data: any, error: null|Error}>}
   */
  async getProfile(userId) {
    try {
      if (!this.isInitialized) throw new Error('Supabase not initialized');
      if (!userId) throw new Error('userId required');

      const { data, error } = await this.client
        .from('profiles')
        .select('*')
        .eq('id', userId)
        .single();

      if (error && error.code !== 'PGRST116') throw error;
      return { data, error: null };
    } catch (error) {
      console.error('Get profile error:', error);
      return { data: null, error };
    }
  },

  /**
   * Create new user profile
   * @param {string} userId
   * @param {Object} data - {username, email, avatar_url, etc}
   * @returns {Promise<{data: any, error: null|Error}>}
   */
  async createProfile(userId, data = {}) {
    try {
      if (!this.isInitialized) throw new Error('Supabase not initialized');
      if (!userId) throw new Error('userId required');

      const profileData = {
        id: userId,
        username: data.username || 'User',
        email: data.email || '',
        avatar_url: data.avatar_url || '',
        xp: 0,
        gems: 0,
        current_streak: 0,
        longest_streak: 0,
        level: 1,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
        ...data
      };

      const { data: result, error } = await this.client
        .from('profiles')
        .insert([profileData])
        .select();

      if (error) throw error;
      console.log('Profile created for user:', userId);
      return { data: result?.[0], error: null };
    } catch (error) {
      console.error('Create profile error:', error);
      return { data: null, error };
    }
  },

  /**
   * Partially update user profile
   * @param {string} userId
   * @param {Object} data - Fields to update
   * @returns {Promise<{data: any, error: null|Error}>}
   */
  async updateProfile(userId, data) {
    try {
      if (!this.isInitialized) throw new Error('Supabase not initialized');
      if (!userId || !data) throw new Error('userId and data required');

      const updateData = {
        ...data,
        updated_at: new Date().toISOString()
      };

      const { data: result, error } = await this.client
        .from('profiles')
        .update(updateData)
        .eq('id', userId)
        .select();

      if (error) throw error;

      // Update local copy
      await this.updateLocalProfile(updateData);

      console.log('Profile updated for user:', userId);
      return { data: result?.[0], error: null };
    } catch (error) {
      console.error('Update profile error:', error);
      return { data: null, error };
    }
  },

  /**
   * Get leaderboard (top users by XP)
   * @param {number} limit - Number of top users (default: 10)
   * @returns {Promise<{data: any[], error: null|Error}>}
   */
  async getLeaderboard(limit = 10) {
    try {
      if (!this.isInitialized) throw new Error('Supabase not initialized');

      const { data, error } = await this.client
        .from('profiles')
        .select('id, username, avatar_url, xp, level')
        .order('xp', { ascending: false })
        .limit(limit);

      if (error) throw error;
      return { data: data || [], error: null };
    } catch (error) {
      console.error('Get leaderboard error:', error);
      return { data: [], error };
    }
  },

  // ============================================
  // KNOWLEDGE STATE (Spaced Repetition - SM-2)
  // ============================================

  /**
   * Get all knowledge states for user
   * @param {string} userId
   * @returns {Promise<{data: any[], error: null|Error}>}
   */
  async getKnowledgeState(userId) {
    try {
      if (!this.isInitialized) throw new Error('Supabase not initialized');
      if (!userId) throw new Error('userId required');

      const { data, error } = await this.client
        .from('knowledge_states')
        .select('*')
        .eq('user_id', userId);

      if (error) throw error;
      return { data: data || [], error: null };
    } catch (error) {
      console.error('Get knowledge state error:', error);
      return { data: [], error };
    }
  },

  /**
   * Get knowledge state for a specific notion
   * @param {string} userId
   * @param {string} notionId
   * @returns {Promise<{data: any, error: null|Error}>}
   */
  async getKnowledgeStateForNotion(userId, notionId) {
    try {
      if (!this.isInitialized) throw new Error('Supabase not initialized');
      if (!userId || !notionId) throw new Error('userId and notionId required');

      const { data, error } = await this.client
        .from('knowledge_states')
        .select('*')
        .eq('user_id', userId)
        .eq('notion_id', notionId)
        .single();

      if (error && error.code !== 'PGRST116') throw error;
      return { data, error: null };
    } catch (error) {
      console.error('Get knowledge state for notion error:', error);
      return { data: null, error };
    }
  },

  /**
   * Create or update knowledge state (SM-2 algorithm)
   * @param {string} userId
   * @param {string} notionId
   * @param {Object} data - {interval, ease_factor, repetitions, next_review, etc}
   * @returns {Promise<{data: any, error: null|Error}>}
   */
  async upsertKnowledgeState(userId, notionId, data) {
    try {
      if (!this.isInitialized) throw new Error('Supabase not initialized');
      if (!userId || !notionId) throw new Error('userId and notionId required');

      const stateData = {
        user_id: userId,
        notion_id: notionId,
        interval: data.interval || 1,
        ease_factor: data.ease_factor || 2.5,
        repetitions: data.repetitions || 0,
        next_review: data.next_review || new Date().toISOString(),
        last_reviewed: data.last_reviewed || null,
        quality: data.quality || 0,
        updated_at: new Date().toISOString()
      };

      const { data: result, error } = await this.client
        .from('knowledge_states')
        .upsert([stateData], { onConflict: 'user_id,notion_id' })
        .select();

      if (error) throw error;

      // Update local copy
      await this.updateLocalKnowledgeState(notionId, stateData);

      return { data: result?.[0], error: null };
    } catch (error) {
      console.error('Upsert knowledge state error:', error);
      return { data: null, error };
    }
  },

  /**
   * Get notions due for review
   * @param {string} userId
   * @returns {Promise<{data: any[], error: null|Error}>}
   */
  async getDueReviews(userId) {
    try {
      if (!this.isInitialized) throw new Error('Supabase not initialized');
      if (!userId) throw new Error('userId required');

      const now = new Date().toISOString();

      const { data, error } = await this.client
        .from('knowledge_states')
        .select('*')
        .eq('user_id', userId)
        .lte('next_review', now);

      if (error) throw error;
      return { data: data || [], error: null };
    } catch (error) {
      console.error('Get due reviews error:', error);
      return { data: [], error };
    }
  },

  // ============================================
  // DAILY STATS
  // ============================================

  /**
   * Get daily stats for last N days
   * @param {string} userId
   * @param {number} days - Number of days to retrieve
   * @returns {Promise<{data: any[], error: null|Error}>}
   */
  async getDailyStats(userId, days = 30) {
    try {
      if (!this.isInitialized) throw new Error('Supabase not initialized');
      if (!userId) throw new Error('userId required');

      const startDate = new Date();
      startDate.setDate(startDate.getDate() - days);

      const { data, error } = await this.client
        .from('daily_stats')
        .select('*')
        .eq('user_id', userId)
        .gte('date', startDate.toISOString().split('T')[0])
        .order('date', { ascending: true });

      if (error) throw error;
      return { data: data || [], error: null };
    } catch (error) {
      console.error('Get daily stats error:', error);
      return { data: [], error };
    }
  },

  /**
   * Get today's stats
   * @param {string} userId
   * @returns {Promise<{data: any, error: null|Error}>}
   */
  async getTodayStats(userId) {
    try {
      if (!this.isInitialized) throw new Error('Supabase not initialized');
      if (!userId) throw new Error('userId required');

      const today = new Date().toISOString().split('T')[0];

      const { data, error } = await this.client
        .from('daily_stats')
        .select('*')
        .eq('user_id', userId)
        .eq('date', today)
        .single();

      if (error && error.code !== 'PGRST116') throw error;
      return { data, error: null };
    } catch (error) {
      console.error('Get today stats error:', error);
      return { data: null, error };
    }
  },

  /**
   * Update today's stats (increment counters)
   * @param {string} userId
   * @param {Object} data - {reviews_completed, xp_gained, notions_learned, videos_watched}
   * @returns {Promise<{data: any, error: null|Error}>}
   */
  async updateDailyStats(userId, data) {
    try {
      if (!this.isInitialized) throw new Error('Supabase not initialized');
      if (!userId) throw new Error('userId required');

      const today = new Date().toISOString().split('T')[0];

      // First, try to get today's record
      const { data: existing } = await this.getTodayStats(userId);

      const statsData = {
        user_id: userId,
        date: today,
        reviews_completed: (existing?.reviews_completed || 0) + (data.reviews_completed || 0),
        xp_gained: (existing?.xp_gained || 0) + (data.xp_gained || 0),
        notions_learned: (existing?.notions_learned || 0) + (data.notions_learned || 0),
        videos_watched: (existing?.videos_watched || 0) + (data.videos_watched || 0)
      };

      const { data: result, error } = await this.client
        .from('daily_stats')
        .upsert([statsData], { onConflict: 'user_id,date' })
        .select();

      if (error) throw error;
      return { data: result?.[0], error: null };
    } catch (error) {
      console.error('Update daily stats error:', error);
      return { data: null, error };
    }
  },

  /**
   * Calculate current streak from daily stats
   * @param {string} userId
   * @returns {Promise<{data: {current: number, longest: number}, error: null|Error}>}
   */
  async getStreakInfo(userId) {
    try {
      if (!this.isInitialized) throw new Error('Supabase not initialized');
      if (!userId) throw new Error('userId required');

      const { data: stats, error } = await this.getDailyStats(userId, 365);
      if (error) throw error;

      let currentStreak = 0;
      let longestStreak = 0;
      let tempStreak = 0;

      const today = new Date();
      const sortedStats = stats.sort((a, b) => new Date(b.date) - new Date(a.date));

      for (let i = 0; i < sortedStats.length; i++) {
        const statDate = new Date(sortedStats[i].date);
        const expectedDate = new Date(today);
        expectedDate.setDate(expectedDate.getDate() - i);

        if (statDate.toISOString().split('T')[0] === expectedDate.toISOString().split('T')[0]) {
          tempStreak++;
          if (i === 0) currentStreak = tempStreak;
        } else {
          break;
        }
      }

      // Calculate longest streak
      tempStreak = 0;
      for (const stat of sortedStats) {
        if (stat.reviews_completed > 0 || stat.xp_gained > 0) {
          tempStreak++;
          longestStreak = Math.max(longestStreak, tempStreak);
        } else {
          tempStreak = 0;
        }
      }

      return { data: { current: currentStreak, longest: longestStreak }, error: null };
    } catch (error) {
      console.error('Get streak info error:', error);
      return { data: { current: 0, longest: 0 }, error };
    }
  },

  // ============================================
  // BADGES
  // ============================================

  /**
   * Get all badges earned by user
   * @param {string} userId
   * @returns {Promise<{data: any[], error: null|Error}>}
   */
  async getUserBadges(userId) {
    try {
      if (!this.isInitialized) throw new Error('Supabase not initialized');
      if (!userId) throw new Error('userId required');

      const { data, error } = await this.client
        .from('badges')
        .select('*')
        .eq('user_id', userId);

      if (error) throw error;
      return { data: data || [], error: null };
    } catch (error) {
      console.error('Get user badges error:', error);
      return { data: [], error };
    }
  },

  /**
   * Award a badge to user
   * @param {string} userId
   * @param {string} badgeId
   * @returns {Promise<{data: any, error: null|Error}>}
   */
  async addBadge(userId, badgeId) {
    try {
      if (!this.isInitialized) throw new Error('Supabase not initialized');
      if (!userId || !badgeId) throw new Error('userId and badgeId required');

      const badgeData = {
        user_id: userId,
        badge_id: badgeId,
        earned_at: new Date().toISOString()
      };

      const { data, error } = await this.client
        .from('badges')
        .insert([badgeData])
        .select();

      if (error && error.code !== '23505') throw error; // Ignore duplicate key error
      console.log('Badge awarded:', badgeId, 'to user:', userId);
      return { data: data?.[0], error: null };
    } catch (error) {
      console.error('Add badge error:', error);
      return { data: null, error };
    }
  },

  /**
   * Check if user has a badge
   * @param {string} userId
   * @param {string} badgeId
   * @returns {Promise<{data: boolean, error: null|Error}>}
   */
  async hasBadge(userId, badgeId) {
    try {
      if (!this.isInitialized) throw new Error('Supabase not initialized');
      if (!userId || !badgeId) throw new Error('userId and badgeId required');

      const { data, error } = await this.client
        .from('badges')
        .select('id')
        .eq('user_id', userId)
        .eq('badge_id', badgeId)
        .single();

      if (error && error.code !== 'PGRST116') throw error;
      return { data: !!data, error: null };
    } catch (error) {
      console.error('Has badge error:', error);
      return { data: false, error };
    }
  },

  // ============================================
  // VIDEOS
  // ============================================

  /**
   * Save video history (view, favorite, learned)
   * @param {string} userId
   * @param {string} videoId
   * @param {Object} data - {watched, is_favorite, learned}
   * @returns {Promise<{data: any, error: null|Error}>}
   */
  async saveVideoHistory(userId, videoId, data) {
    try {
      if (!this.isInitialized) throw new Error('Supabase not initialized');
      if (!userId || !videoId) throw new Error('userId and videoId required');

      const historyData = {
        user_id: userId,
        video_id: videoId,
        watched: data.watched || false,
        is_favorite: data.is_favorite || false,
        learned: data.learned || false,
        last_watched: new Date().toISOString()
      };

      const { data: result, error } = await this.client
        .from('video_history')
        .upsert([historyData], { onConflict: 'user_id,video_id' })
        .select();

      if (error) throw error;
      return { data: result?.[0], error: null };
    } catch (error) {
      console.error('Save video history error:', error);
      return { data: null, error };
    }
  },

  /**
   * Get favorite videos for user
   * @param {string} userId
   * @returns {Promise<{data: any[], error: null|Error}>}
   */
  async getFavoriteVideos(userId) {
    try {
      if (!this.isInitialized) throw new Error('Supabase not initialized');
      if (!userId) throw new Error('userId required');

      const { data, error } = await this.client
        .from('video_history')
        .select('*')
        .eq('user_id', userId)
        .eq('is_favorite', true);

      if (error) throw error;
      return { data: data || [], error: null };
    } catch (error) {
      console.error('Get favorite videos error:', error);
      return { data: [], error };
    }
  },

  /**
   * Get all video history for user
   * @param {string} userId
   * @returns {Promise<{data: any[], error: null|Error}>}
   */
  async getVideoHistory(userId) {
    try {
      if (!this.isInitialized) throw new Error('Supabase not initialized');
      if (!userId) throw new Error('userId required');

      const { data, error } = await this.client
        .from('video_history')
        .select('*')
        .eq('user_id', userId)
        .order('last_watched', { ascending: false });

      if (error) throw error;
      return { data: data || [], error: null };
    } catch (error) {
      console.error('Get video history error:', error);
      return { data: [], error };
    }
  },

  // ============================================
  // DAILY CHALLENGES
  // ============================================

  /**
   * Check if user has completed today's challenge
   * @param {string} userId
   * @returns {Promise<{data: any, error: null|Error}>}
   */
  async getDailyChallenge(userId) {
    try {
      if (!this.isInitialized) throw new Error('Supabase not initialized');
      if (!userId) throw new Error('userId required');

      const today = new Date().toISOString().split('T')[0];

      const { data, error } = await this.client
        .from('daily_challenges')
        .select('*')
        .eq('user_id', userId)
        .eq('date', today)
        .single();

      if (error && error.code !== 'PGRST116') throw error;
      return { data, error: null };
    } catch (error) {
      console.error('Get daily challenge error:', error);
      return { data: null, error };
    }
  },

  /**
   * Mark daily challenge as complete
   * @param {string} userId
   * @param {number} score - Challenge score
   * @returns {Promise<{data: any, error: null|Error}>}
   */
  async completeDailyChallenge(userId, score = 0) {
    try {
      if (!this.isInitialized) throw new Error('Supabase not initialized');
      if (!userId) throw new Error('userId required');

      const today = new Date().toISOString().split('T')[0];

      const challengeData = {
        user_id: userId,
        date: today,
        completed: true,
        score: score,
        completed_at: new Date().toISOString()
      };

      const { data, error } = await this.client
        .from('daily_challenges')
        .upsert([challengeData], { onConflict: 'user_id,date' })
        .select();

      if (error) throw error;
      return { data: data?.[0], error: null };
    } catch (error) {
      console.error('Complete daily challenge error:', error);
      return { data: null, error };
    }
  },

  // ============================================
  // LOCAL STORAGE / OFFLINE SYNC
  // ============================================

  /**
   * Save data to localStorage
   * @param {string} key
   * @param {any} data
   * @returns {void}
   */
  saveToLocal(key, data) {
    try {
      localStorage.setItem(`fq_${key}`, JSON.stringify(data));
    } catch (error) {
      console.error('Save to local error:', error);
    }
  },

  /**
   * Get data from localStorage
   * @param {string} key
   * @returns {any}
   */
  getFromLocal(key) {
    try {
      const item = localStorage.getItem(`fq_${key}`);
      return item ? JSON.parse(item) : null;
    } catch (error) {
      console.error('Get from local error:', error);
      return null;
    }
  },

  /**
   * Push local data to cloud
   * @param {string} userId
   * @returns {Promise<{data: boolean, error: null|Error}>}
   */
  async syncToCloud(userId) {
    try {
      if (!this.isOnline()) {
        console.log('Offline - skipping cloud sync');
        return { data: false, error: new Error('Offline') };
      }

      const profile = this.getFromLocal(`profile_${userId}`);
      const knowledgeStates = this.getFromLocal(`knowledge_states_${userId}`);

      if (profile) {
        await this.updateProfile(userId, profile);
      }

      if (knowledgeStates && Array.isArray(knowledgeStates)) {
        for (const state of knowledgeStates) {
          await this.upsertKnowledgeState(userId, state.notion_id, state);
        }
      }

      console.log('Synced to cloud for user:', userId);
      return { data: true, error: null };
    } catch (error) {
      console.error('Sync to cloud error:', error);
      return { data: false, error };
    }
  },

  /**
   * Pull cloud data to local storage
   * @param {string} userId
   * @returns {Promise<{data: boolean, error: null|Error}>}
   */
  async syncFromCloud(userId) {
    try {
      if (!this.isOnline()) {
        console.log('Offline - skipping cloud pull');
        return { data: false, error: new Error('Offline') };
      }

      // Sync profile
      const { data: profile } = await this.getProfile(userId);
      if (profile) {
        this.saveToLocal(`profile_${userId}`, profile);
      }

      // Sync knowledge states
      const { data: states } = await this.getKnowledgeState(userId);
      if (states) {
        this.saveToLocal(`knowledge_states_${userId}`, states);
      }

      console.log('Synced from cloud for user:', userId);
      return { data: true, error: null };
    } catch (error) {
      console.error('Sync from cloud error:', error);
      return { data: false, error };
    }
  },

  /**
   * Full bidirectional sync (most recent wins)
   * @param {string} userId
   * @returns {Promise<{data: boolean, error: null|Error}>}
   */
  async fullSync(userId) {
    try {
      if (!this.isOnline()) {
        console.log('Offline - cannot full sync');
        return { data: false, error: new Error('Offline') };
      }

      console.log('Starting full sync for user:', userId);

      // Pull from cloud first
      await this.syncFromCloud(userId);

      // Merge with local (local wins if more recent)
      const cloudProfile = await this.getProfile(userId);
      const localProfile = this.getLocalProfile(userId);

      if (localProfile && cloudProfile.data) {
        const merged = {
          ...cloudProfile.data,
          ...localProfile
        };

        if (localProfile.updated_at > cloudProfile.data.updated_at) {
          await this.updateProfile(userId, localProfile);
        }
      }

      // Push local changes
      await this.syncToCloud(userId);

      console.log('Full sync completed for user:', userId);
      return { data: true, error: null };
    } catch (error) {
      console.error('Full sync error:', error);
      return { data: false, error };
    }
  },

  /**
   * Get profile from localStorage
   * @param {string} userId
   * @returns {any}
   */
  getLocalProfile(userId) {
    return this.getFromLocal(`profile_${userId}`);
  },

  /**
   * Update profile in localStorage
   * @param {Object} data
   * @returns {void}
   */
  updateLocalProfile(data) {
    const userId = data.id;
    const existing = this.getLocalProfile(userId) || {};
    this.saveToLocal(`profile_${userId}`, {
      ...existing,
      ...data,
      updated_at: new Date().toISOString()
    });
  },

  /**
   * Get knowledge states from localStorage
   * @param {string} userId
   * @returns {any[]}
   */
  getLocalKnowledgeState(userId) {
    return this.getFromLocal(`knowledge_states_${userId}`) || [];
  },

  /**
   * Update knowledge state in localStorage
   * @param {string} notionId
   * @param {Object} data
   * @returns {void}
   */
  updateLocalKnowledgeState(notionId, data) {
    const userId = data.user_id;
    const states = this.getLocalKnowledgeState(userId);
    const index = states.findIndex(s => s.notion_id === notionId);

    if (index >= 0) {
      states[index] = { ...states[index], ...data };
    } else {
      states.push(data);
    }

    this.saveToLocal(`knowledge_states_${userId}`, states);
  },

  /**
   * Clear all local data
   * @returns {void}
   */
  clearLocal() {
    try {
      const keys = Object.keys(localStorage);
      for (const key of keys) {
        if (key.startsWith('fq_')) {
          localStorage.removeItem(key);
        }
      }
      console.log('Local data cleared');
    } catch (error) {
      console.error('Clear local error:', error);
    }
  }
};
