/**
 * FinanceQuest Main Application
 * Central controller for routing, state management, and app lifecycle
 */

window.App = {
  /**
   * Global app state
   */
  state: {
    user: null,
    profile: null,
    knowledgeStates: [],
    dailyStats: [],
    badges: [],
    currentRoute: 'home',
    isOnline: navigator.onLine,
  },

  /**
   * Initialize the entire application
   */
  async init() {
    try {
      console.log('🚀 FinanceQuest initializing...');

      // 1. Initialize DB layer (handles Supabase or offline mode)
      await window.DB.init();

      // 2. Register service worker
      if ('serviceWorker' in navigator) {
        try {
          await navigator.serviceWorker.register('sw.js');
          console.log('Service Worker registered');
        } catch (error) {
          console.log('Service Worker registration failed:', error);
        }
      }

      // 3. Check if running in offline/demo mode
      if (window.DB.isOfflineMode) {
        console.log('📱 Running in DEMO mode (no Supabase)');
        // Check if demo user exists in localStorage
        const demoProfile = JSON.parse(localStorage.getItem('fq_demo_profile') || 'null');

        if (!demoProfile) {
          // First time → show auth/onboarding
          window.App.hideSplash();
          window.App.showDemoLogin();
          return;
        }

        // Returning demo user
        window.App.state.user = { id: 'demo-user', email: 'demo@financequest.app' };
        window.App.state.profile = demoProfile;
      } else {
        // Real Supabase mode
        const { data: { session } } = await window.DB.supabase.auth.getSession();

        if (!session) {
          window.App.hideSplash();
          if (window.Auth && window.Auth.showLoginScreen) {
            window.Auth.showLoginScreen();
          }
          return;
        }

        window.App.state.user = session.user;

        const { data: profile, error } = await window.DB.supabase
          .from('profiles')
          .select('*')
          .eq('id', session.user.id)
          .single();

        if (error) {
          console.error('Profile fetch error:', error);
        }

        window.App.state.profile = profile;
      }

      // 4. Load knowledge states from localStorage
      window.App.state.knowledgeStates = JSON.parse(localStorage.getItem('fq_knowledge_states') || '[]');
      window.App.state.badges = JSON.parse(localStorage.getItem('fq_user_badges') || '[]');
      window.App.state.dailyStats = JSON.parse(localStorage.getItem('fq_daily_stats') || '[]');

      // 5. Set up offline handler
      window.addEventListener('online', () => {
        window.App.state.isOnline = true;
        if (window.UI && window.UI.showToast) window.UI.showToast('Vous êtes en ligne', 'success');
      });

      window.addEventListener('offline', () => {
        window.App.state.isOnline = false;
        if (window.UI && window.UI.showToast) window.UI.showToast('Vous êtes hors ligne', 'warning');
      });

      // 6. Render app shell and start
      window.App.renderAppShell();
      window.App.setupRouting();
      window.App.checkStreak();
      window.App.checkDailyChest();

      // 7. Hide splash screen
      window.App.hideSplash();

      console.log('✅ FinanceQuest ready!');
    } catch (error) {
      console.error('App initialization error:', error);
      window.App.hideSplash();
      // Show error screen instead of being stuck
      document.getElementById('app').style.display = 'block';
      document.getElementById('app-content').innerHTML = `
        <div style="padding:40px 20px;text-align:center;">
          <h2 style="color:#F0B429;">Erreur de chargement</h2>
          <p style="color:#9CA3AF;">${error.message}</p>
          <button onclick="location.reload()" style="margin-top:20px;padding:12px 24px;background:#F0B429;color:#0A0F1E;border:none;border-radius:12px;font-size:16px;cursor:pointer;">Réessayer</button>
        </div>`;
    }
  },

  /**
   * Remove splash screen
   */
  hideSplash() {
    const splash = document.getElementById('splash');
    if (splash) {
      splash.classList.add('fade-out');
      setTimeout(() => splash.remove(), 600);
    }
  },

  /**
   * Show demo login screen (when Supabase not configured)
   */
  showDemoLogin() {
    const app = document.getElementById('app');
    app.style.display = 'block';
    app.innerHTML = `
      <div style="min-height:100vh;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:24px;background:var(--bg-primary);">
        <!-- Logo SVG -->
        <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="var(--accent-gold)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="margin-bottom:24px;">
          <line x1="12" y1="2" x2="12" y2="22"></line>
          <polyline points="19 5 9 15 5 11"></polyline>
          <polyline points="19 19 9 9 5 13"></polyline>
        </svg>

        <h1 style="font-family:'DM Sans',sans-serif;font-size:2.5rem;font-weight:700;color:var(--accent-gold);margin:0 0 8px;text-align:center;">Finance<span style="color:var(--text-primary);">Quest</span></h1>
        <p style="color:var(--text-secondary);margin:0 0 32px;text-align:center;max-width:280px;font-size:0.95rem;">Devenez expert en finance, une leçon à la fois</p>

        <div style="background:var(--bg-card);border:1px solid var(--border-color);border-radius:24px;padding:32px 24px;width:100%;max-width:360px;">
          <div style="margin-bottom:20px;">
            <label style="display:block;color:var(--text-secondary);font-size:0.85rem;margin-bottom:8px;font-weight:500;">Ton prénom</label>
            <input id="demo-name" type="text" value="Auguste" placeholder="Ton prénom"
              style="width:100%;padding:14px 16px;background:var(--bg-secondary);border:2px solid var(--border-color);border-radius:16px;color:var(--text-primary);font-size:1rem;font-family:'DM Sans',sans-serif;box-sizing:border-box;outline:none;transition:border-color 0.2s;"
              onfocus="this.style.borderColor='var(--accent-gold)'" onblur="this.style.borderColor='var(--border-color)'">
          </div>

          <button onclick="window.App.startDemo()" class="btn-primary btn-full animate-popIn"
            style="font-size:1.05rem;margin-bottom:16px;">
            Commencer l'aventure
          </button>

          <p style="color:var(--text-muted);font-size:0.75rem;text-align:center;margin:0;">Mode démo — données stockées localement</p>
        </div>
      </div>`;
    // Focus on name input
    setTimeout(() => {
      const inp = document.getElementById('demo-name');
      if (inp) inp.focus();
    }, 100);
  },

  /**
   * Start demo mode with a local profile
   */
  startDemo() {
    const nameInput = document.getElementById('demo-name');
    const username = (nameInput && nameInput.value.trim()) || 'Auguste';

    const profile = {
      id: 'demo-user',
      username: username,
      avatar: '💼',
      level: 1,
      xp: 0,
      gems: 50,
      streak_current: 0,
      streak_best: 0,
      streak_last_date: null,
      streak_freeze_available: false,
      total_questions: 0,
      total_correct: 0,
      total_time_seconds: 0,
      daily_goal_minutes: 10,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    };

    localStorage.setItem('fq_demo_profile', JSON.stringify(profile));
    window.App.state.user = { id: 'demo-user', email: 'demo@financequest.app' };
    window.App.state.profile = profile;
    window.App.state.knowledgeStates = [];
    window.App.state.badges = [];
    window.App.state.dailyStats = [];

    // Render app
    window.App.renderAppShell();
    window.App.setupRouting();
    window.App.checkStreak();
    window.App.checkDailyChest();
  },

  /**
   * Show splash screen on app startup
   */
  showSplashScreen() {
    const root = document.getElementById('app');
    root.innerHTML = `
      <div id="splash-screen" class="splash-screen" style="transition: opacity 0.3s;">
        <div class="splash-content">
          <div class="splash-logo">💰</div>
          <h1>FinanceQuest</h1>
          <p>Chargement...</p>
          <div class="spinner"></div>
        </div>
      </div>
    `;
  },

  /**
   * Set up hash-based routing
   */
  setupRouting() {
    const handleRoute = () => {
      const hash = window.location.hash.slice(1) || 'home';
      const [route, ...params] = hash.split('/');

      window.App.state.currentRoute = route;

      // Route handling
      switch (route) {
        case 'home':
          window.App.renderHome();
          break;
        case 'learn':
          window.App.renderLearn();
          break;
        case 'feed':
          window.App.renderFeed();
          break;
        case 'progress':
          window.App.renderProgress();
          break;
        case 'profile':
          window.App.renderProfile();
          break;
        case 'lesson':
          if (params[0]) {
            window.App.startLesson(params[0], params[1] || 'learn');
          }
          break;
        case 'glossary':
          window.App.renderGlossary();
          break;
        default:
          window.App.navigateTo('home');
      }

      // Update bottom nav
      window.App.updateBottomNav(route);
    };

    window.addEventListener('hashchange', handleRoute);
    handleRoute();
  },

  /**
   * Navigate to a route
   * @param {string} route - Route name (home, learn, feed, progress, profile, lesson/:id)
   */
  navigateTo(route) {
    window.location.hash = route;
  },

  /**
   * Render the main app shell with header, content, and bottom nav
   */
  renderAppShell() {
    const root = document.getElementById('app');
    root.style.display = 'block';
    root.innerHTML = `
      <div class="app-container" style="display:flex;flex-direction:column;min-height:100vh;background:var(--bg-primary);">
        <header class="app-header" style="background:var(--bg-secondary);border-bottom:1px solid var(--border-color);padding:12px 16px;display:flex;align-items:center;justify-content:space-between;gap:16px;">
          <!-- Left: Logo -->
          <div style="display:flex;align-items:center;gap:8px;min-width:0;">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="var(--accent-gold)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <line x1="12" y1="2" x2="12" y2="22"></line>
              <polyline points="19 5 9 15 5 11"></polyline>
              <polyline points="19 19 9 9 5 13"></polyline>
            </svg>
            <span style="color:var(--text-primary);font-weight:700;font-size:0.9rem;">FQ</span>
          </div>

          <!-- Center: XP Bar -->
          <div style="flex:1;min-width:0;">
            <div style="display:flex;align-items:center;gap:6px;">
              <span style="color:var(--text-muted);font-size:0.7rem;">XP</span>
              <div class="progress-bar" style="flex:1;height:6px;background:var(--bg-primary);border-radius:3px;overflow:hidden;">
                <div class="progress-fill" style="height:100%;width:${((window.App.state.profile?.xp || 0) % 1000) / 10}%;background:linear-gradient(90deg,var(--accent-gold),var(--accent-green));border-radius:3px;"></div>
              </div>
              <span style="color:var(--text-muted);font-size:0.65rem;">${((window.App.state.profile?.xp || 0) % 1000)}/1000</span>
            </div>
          </div>

          <!-- Right: Streak & Gems -->
          <div style="display:flex;align-items:center;gap:12px;">
            <div class="streak-display" style="display:flex;align-items:center;gap:4px;">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="var(--accent-red)" stroke="none">
                <path d="M8.5 6c0 2-1.5 3.5-2 5.5 0 3 1 6 3.5 7.5.5-1 .5-2.5 1-3.5 1.5 1 2.5 2 2.5 4.5 3-1 5-4 5-7 0-3.5-2.5-5.5-4-6.5"/>
              </svg>
              <span style="color:var(--text-primary);font-size:0.8rem;font-weight:600;">${window.App.state.profile?.streak_current || window.App.state.profile?.streak || 0}</span>
            </div>
            <div style="display:flex;align-items:center;gap:4px;">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="var(--accent-blue)" stroke="none">
                <polygon points="12 2 15.09 10.26 24 12.52 17.77 18.77 19.16 27.88 12 24.77 4.84 27.88 6.23 18.77 0 12.52 8.91 10.26"/>
              </svg>
              <span style="color:var(--text-primary);font-size:0.8rem;font-weight:600;">${window.App.state.profile?.gems || 0}</span>
            </div>
          </div>

          <!-- Settings button -->
          <button id="btn-settings" class="btn-icon" title="Paramètres" style="background:transparent;border:none;color:var(--text-secondary);font-size:1.2rem;cursor:pointer;padding:8px;border-radius:12px;transition:all 0.2s;" onmouseover="this.style.background='var(--bg-primary)'" onmouseout="this.style.background='transparent'">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <circle cx="12" cy="12" r="3"></circle>
              <path d="M12 1v6m0 6v6M4.22 4.22l4.24 4.24m3.08 3.08l4.24 4.24M1 12h6m6 0h6m-17.78 7.78l4.24-4.24m3.08-3.08l4.24-4.24"/>
            </svg>
          </button>
        </header>

        <main class="app-content" id="content" style="flex:1;overflow-y:auto;background:var(--bg-primary);">
          <!-- Content rendered here -->
        </main>

        <nav class="bottom-nav" id="bottom-nav" style="background:var(--bg-secondary);border-top:1px solid var(--border-color);display:flex;justify-content:space-around;padding:8px 0;position:sticky;bottom:0;">
          <!-- Nav items rendered here -->
        </nav>
      </div>
    `;

    window.App.renderHeader();
    window.App.renderBottomNav();

    // Settings button
    document.getElementById('btn-settings').addEventListener('click', () => {
      window.App.navigateTo('profile');
    });
  },

  /**
   * Render the header (avatar, level, XP bar, streak, gems)
   */
  renderHeader() {
    const profile = window.App.state.profile;
    const header = document.querySelector('.app-header');

    if (header) {
      header.innerHTML = `
        <!-- Left: Logo -->
        <div style="display:flex;align-items:center;gap:8px;min-width:0;">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="var(--accent-gold)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <line x1="12" y1="2" x2="12" y2="22"></line>
            <polyline points="19 5 9 15 5 11"></polyline>
            <polyline points="19 19 9 9 5 13"></polyline>
          </svg>
          <span style="color:var(--text-primary);font-weight:700;font-size:0.9rem;">FQ</span>
        </div>

        <!-- Center: XP Bar -->
        <div style="flex:1;min-width:0;">
          <div style="display:flex;align-items:center;gap:6px;">
            <span style="color:var(--text-muted);font-size:0.7rem;">XP</span>
            <div class="progress-bar" style="flex:1;height:6px;background:var(--bg-primary);border-radius:3px;overflow:hidden;">
              <div class="progress-fill" style="height:100%;width:${((profile?.xp || 0) % 1000) / 10}%;background:linear-gradient(90deg,var(--accent-gold),var(--accent-green));border-radius:3px;"></div>
            </div>
            <span style="color:var(--text-muted);font-size:0.65rem;">${((profile?.xp || 0) % 1000)}/1000</span>
          </div>
        </div>

        <!-- Right: Streak & Gems -->
        <div style="display:flex;align-items:center;gap:12px;">
          <div class="streak-display" style="display:flex;align-items:center;gap:4px;">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="var(--accent-red)" stroke="none">
              <path d="M8.5 6c0 2-1.5 3.5-2 5.5 0 3 1 6 3.5 7.5.5-1 .5-2.5 1-3.5 1.5 1 2.5 2 2.5 4.5 3-1 5-4 5-7 0-3.5-2.5-5.5-4-6.5"/>
            </svg>
            <span style="color:var(--text-primary);font-size:0.8rem;font-weight:600;">${profile?.streak_current || profile?.streak || 0}</span>
          </div>
          <div style="display:flex;align-items:center;gap:4px;">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="var(--accent-blue)" stroke="none">
              <polygon points="12 2 15.09 10.26 24 12.52 17.77 18.77 19.16 27.88 12 24.77 4.84 27.88 6.23 18.77 0 12.52 8.91 10.26"/>
            </svg>
            <span style="color:var(--text-primary);font-size:0.8rem;font-weight:600;">${profile?.gems || 0}</span>
          </div>
        </div>

        <!-- Settings button -->
        <button id="btn-settings" class="btn-icon" title="Paramètres" style="background:transparent;border:none;color:var(--text-secondary);font-size:1.2rem;cursor:pointer;padding:8px;border-radius:12px;transition:all 0.2s;" onmouseover="this.style.background='var(--bg-primary)'" onmouseout="this.style.background='transparent'">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <circle cx="12" cy="12" r="3"></circle>
            <path d="M12 1v6m0 6v6M4.22 4.22l4.24 4.24m3.08 3.08l4.24 4.24M1 12h6m6 0h6m-17.78 7.78l4.24-4.24m3.08-3.08l4.24-4.24"/>
          </svg>
        </button>
      `;

      document.getElementById('btn-settings').addEventListener('click', () => {
        window.App.navigateTo('profile');
      });
    }
  },

  /**
   * Render bottom navigation (5 tabs)
   */
  renderBottomNav() {
    const nav = document.getElementById('bottom-nav');
    const currentRoute = window.App.state.currentRoute;

    const tabs = [
      { id: 'home', label: 'Accueil', svg: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path><polyline points="9 22 9 12 15 12 15 22"></polyline></svg>' },
      { id: 'learn', label: 'Cours', svg: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path></svg>' },
      { id: 'feed', label: 'Vidéos', svg: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="23 7 16 12 23 17 23 7"></polygon><rect x="1" y="5" width="15" height="14" rx="2" ry="2"></rect></svg>' },
      { id: 'progress', label: 'Stats', svg: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7"></rect><rect x="14" y="3" width="7" height="7"></rect><rect x="14" y="14" width="7" height="7"></rect><rect x="3" y="14" width="7" height="7"></rect></svg>' },
      { id: 'profile', label: 'Profil', svg: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>' },
    ];

    nav.innerHTML = tabs
      .map(
        tab => `
        <a
          href="#${tab.id}"
          class="nav-item ${currentRoute === tab.id ? 'active' : ''}"
          data-route="${tab.id}"
          style="display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;padding:8px 12px;color:var(--text-secondary);text-decoration:none;font-size:0.7rem;font-weight:500;flex:1;border-radius:12px;transition:all 0.2s;cursor:pointer;${currentRoute === tab.id ? `background:var(--bg-primary);color:var(--accent-gold);` : 'hover: {background: var(--bg-primary);}'}"
          onmouseover="if(!this.classList.contains('active')) this.style.background='var(--bg-primary)'"
          onmouseout="if(!this.classList.contains('active')) this.style.background='transparent'"
        >
          <span style="display:flex;align-items:center;justify-content:center;height:24px;">${tab.svg}</span>
          <span>${tab.label}</span>
        </a>
      `
      )
      .join('');
  },

  /**
   * Update bottom nav active state
   * @param {string} activeRoute
   */
  updateBottomNav(activeRoute) {
    const items = document.querySelectorAll('.nav-item');
    items.forEach(item => {
      item.classList.remove('active');
      if (item.dataset.route === activeRoute) {
        item.classList.add('active');
      }
    });
  },

  /**
   * Render HOME tab
   */
  renderHome() {
    const profile = window.App.state.profile;
    const dailyStats = window.App.state.dailyStats[0] || {};

    const hour = new Date().getHours();
    const greeting = hour < 12 ? 'Bonjour' : hour < 18 ? 'Bonsoir' : 'Bonne nuit';
    const motivations = [
      'La finance, c\'est juste une question de pratique !',
      'Chaque expert a commencé par les bases.',
      'Les petits gains composés deviennent des grandes richesses !',
      'Aujourd\'hui est un bon jour pour apprendre !'
    ];

    const content = document.getElementById('content');
    content.innerHTML = `
      <div style="padding:16px 16px 100px;background:var(--bg-primary);min-height:100vh;">

        <!-- Greeting Section -->
        <section style="margin-bottom:24px;">
          <h1 style="color:var(--text-primary);font-size:1.8rem;margin:0 0 4px;font-weight:700;">${greeting} ${profile?.username || 'Auguste'}! 👋</h1>
          <p style="color:var(--text-secondary);font-size:0.9rem;margin:0;">${motivations[Math.floor(Math.random() * motivations.length)]}</p>
        </section>

        <!-- Streak Card -->
        <div class="card" style="margin-bottom:16px;background:var(--bg-card);border:1px solid var(--border-color);border-radius:16px;padding:16px;display:flex;align-items:center;gap:16px;">
          <div style="font-size:2rem;">🔥</div>
          <div style="flex:1;">
            <div style="color:var(--text-primary);font-weight:700;font-size:1.2rem;">${profile?.streak_current || profile?.streak || 0} jours</div>
            <div style="color:var(--text-secondary);font-size:0.8rem;">Votre streak actuelle</div>
          </div>
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="var(--accent-gold)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"></polyline>
          </svg>
        </div>

        <!-- Daily Challenge Card -->
        <div class="card" style="margin-bottom:16px;background:var(--bg-card);border:1px solid var(--border-color);border-radius:16px;padding:16px;">
          <div style="display:flex;align-items:center;gap:8px;margin-bottom:12px;">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--accent-gold)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <circle cx="12" cy="12" r="10"></circle>
              <polyline points="12 6 12 12 16 14"></polyline>
            </svg>
            <span style="color:var(--text-primary);font-weight:600;font-size:0.95rem;">Défi du jour</span>
          </div>
          <p style="color:var(--text-secondary);font-size:0.85rem;margin:0 0 12px;">Répondez à 5 questions</p>
          <div class="progress-bar" style="height:8px;background:var(--bg-primary);border-radius:4px;overflow:hidden;margin-bottom:8px;">
            <div class="progress-fill" style="height:100%;width:${Math.min((dailyStats?.questions_answered || 0) / 5 * 100, 100)}%;background:linear-gradient(90deg,var(--accent-gold),var(--accent-green));border-radius:4px;"></div>
          </div>
          <p style="color:var(--text-muted);font-size:0.75rem;margin-bottom:12px;text-align:right;">${dailyStats?.questions_answered || 0}/5</p>
          <button class="btn-primary btn-full" id="btn-daily-challenge">Commencer</button>
        </div>

        <!-- Continue Learning Card -->
        <div class="card" style="margin-bottom:16px;background:var(--bg-card);border:1px solid var(--border-color);border-radius:16px;padding:16px;">
          <div style="display:flex;align-items:center;gap:8px;margin-bottom:12px;">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--accent-green)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path>
              <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path>
            </svg>
            <span style="color:var(--text-primary);font-weight:600;font-size:0.95rem;">Continuer</span>
          </div>
          <div style="background:var(--bg-primary);border-radius:12px;padding:12px;margin-bottom:12px;">
            <div style="color:var(--text-secondary);font-size:0.75rem;">Les Bases</div>
            <div style="color:var(--text-primary);font-weight:500;font-size:0.95rem;">Introduction aux marchés</div>
          </div>
          <button class="btn-secondary btn-full" id="btn-continue">Reprendre</button>
        </div>

        <!-- Quick Stats Grid -->
        <section style="display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-bottom:24px;">
          <div class="stat-box" style="background:var(--bg-card);border:1px solid var(--border-color);border-radius:16px;padding:16px;text-align:center;">
            <div class="stat-value" style="color:var(--accent-gold);font-size:1.5rem;font-weight:700;margin-bottom:4px;">${dailyStats?.questions_answered || 0}</div>
            <div class="stat-label" style="color:var(--text-secondary);font-size:0.75rem;">Questions</div>
          </div>
          <div class="stat-box" style="background:var(--bg-card);border:1px solid var(--border-color);border-radius:16px;padding:16px;text-align:center;">
            <div class="stat-value" style="color:var(--accent-green);font-size:1.5rem;font-weight:700;margin-bottom:4px;">${dailyStats?.accuracy || 0}%</div>
            <div class="stat-label" style="color:var(--text-secondary);font-size:0.75rem;">Précision</div>
          </div>
          <div class="stat-box" style="background:var(--bg-card);border:1px solid var(--border-color);border-radius:16px;padding:16px;text-align:center;">
            <div class="stat-value" style="color:var(--accent-blue);font-size:1.5rem;font-weight:700;margin-bottom:4px;">${dailyStats?.time_spent_minutes || 0}m</div>
            <div class="stat-label" style="color:var(--text-secondary);font-size:0.75rem;">Temps</div>
          </div>
          <div class="stat-box" style="background:var(--bg-card);border:1px solid var(--border-color);border-radius:16px;padding:16px;text-align:center;">
            <div class="stat-value" style="color:var(--accent-purple);font-size:1.5rem;font-weight:700;margin-bottom:4px;">+${dailyStats?.xp_gained || 0}</div>
            <div class="stat-label" style="color:var(--text-secondary);font-size:0.75rem;">XP</div>
          </div>
        </section>

      </div>
    `;

    // Event listeners
    document.getElementById('btn-daily-challenge').addEventListener('click', () => {
      window.App.navigateTo('learn');
    });

    document.getElementById('btn-continue').addEventListener('click', () => {
      window.App.startLesson('intro-markets', 'review');
    });
  },

  /**
   * Render LEARN tab - Duolingo-style skill tree
   */
  renderLearn() {
    const profile = window.App.state.profile;
    const data = window.FinanceData;
    const knowledgeStates = window.App.state.knowledgeStates || [];
    const content = document.getElementById('content');

    // Build categories from real data
    const catMeta = data.categories;
    const catKeys = Object.keys(catMeta).sort((a, b) => catMeta[a].order - catMeta[b].order);

    // Get mastery for each notion
    const getMastery = (notionId) => {
      const ks = knowledgeStates.find(k => k.notion_id === notionId);
      return ks ? ks.mastery_score || 0 : 0;
    };

    // Determine node status based on mastery and prerequisites
    const getNodeStatus = (notion) => {
      const mastery = getMastery(notion.id);
      if (mastery >= 60) return 'completed';
      if (notion.prerequisites && notion.prerequisites.length > 0) {
        const allPrereqsMet = notion.prerequisites.every(pid => getMastery(pid) >= 40);
        if (!allPrereqsMet) return 'locked';
      }
      return 'available';
    };

    content.innerHTML = `
      <div style="padding:16px 16px 100px;background:var(--bg-primary);min-height:100vh;">
        <div style="margin-bottom:24px;">
          <h2 style="color:var(--text-primary);font-size:1.6rem;margin:0 0 4px;font-weight:700;">Parcours d'apprentissage</h2>
          <p style="color:var(--text-secondary);font-size:0.85rem;margin:0;">${data.notions.length} notions dans ${catKeys.length} catégories</p>
        </div>

        <div class="skill-tree" style="display:flex;flex-direction:column;gap:20px;">
          ${catKeys.map((catKey, catIndex) => {
            const cat = catMeta[catKey];
            const notions = data.notions.filter(n => n.category === catKey).sort((a, b) => a.difficulty - b.difficulty);
            const completedCount = notions.filter(n => getNodeStatus(n) === 'completed').length;
            const pct = notions.length > 0 ? Math.round(completedCount / notions.length * 100) : 0;

            return `
            <div class="category-section" style="background:var(--bg-card);border:1px solid var(--border-color);border-radius:16px;overflow:hidden;">
              <!-- Category Header -->
              <div class="category-header" style="padding:16px;display:flex;align-items:center;gap:12px;background:${cat.color}12;border-bottom:1px solid var(--border-color);cursor:pointer;">
                <span style="font-size:1.4rem;">${cat.icon}</span>
                <div style="flex:1;">
                  <div style="color:var(--text-primary);font-weight:700;font-size:0.95rem;">${cat.name_fr}</div>
                  <div style="color:var(--text-secondary);font-size:0.75rem;">${notions.length} notions · ${pct}% maîtrisé</div>
                </div>
                <div style="width:48px;height:48px;border-radius:50%;background:conic-gradient(${cat.color} ${pct * 3.6}deg, rgba(255,255,255,0.08) 0deg);display:flex;align-items:center;justify-content:center;">
                  <div style="width:36px;height:36px;border-radius:50%;background:var(--bg-primary);display:flex;align-items:center;justify-content:center;font-size:0.75rem;font-weight:700;color:${cat.color};">${pct}%</div>
                </div>
              </div>

              <!-- Skill Path (Duolingo-style vertical path) -->
              <div class="nodes-container" style="padding:20px 16px;display:flex;flex-direction:column;gap:16px;position:relative;">
                ${notions.map((notion, idx) => {
                  const status = getNodeStatus(notion);
                  const isZigLeft = idx % 2 === 0;

                  let nodeBg, nodeBorder, nodeColor, nodeIcon;
                  if (status === 'completed') {
                    nodeBg = cat.color + '20';
                    nodeBorder = cat.color + '60';
                    nodeColor = cat.color;
                    nodeIcon = '✓';
                  } else if (status === 'available') {
                    nodeBg = 'rgba(255,255,255,0.05)';
                    nodeBorder = cat.color + '40';
                    nodeColor = cat.color;
                    nodeIcon = '◯';
                  } else {
                    nodeBg = 'rgba(255,255,255,0.02)';
                    nodeBorder = 'rgba(255,255,255,0.05)';
                    nodeColor = 'var(--text-muted)';
                    nodeIcon = '🔒';
                  }

                  return `
                  <div class="skill-node-wrapper" style="display:flex;gap:12px;${isZigLeft ? 'flex-direction:row' : 'flex-direction:row-reverse'};align-items:flex-start;margin-left:${isZigLeft ? '0' : '60px'};margin-right:${isZigLeft ? '60px' : '0'};">
                    <!-- Connector line from previous -->
                    ${idx > 0 ? `<div style="position:absolute;left:24px;top:-16px;width:2px;height:16px;background:${cat.color}40;"></div>` : ''}

                    <!-- Node Circle -->
                    <div class="skill-node ${status}" data-node-id="${notion.id}"
                      style="width:50px;height:50px;min-width:50px;border-radius:50%;background:${nodeBg};border:2px solid ${nodeBorder};display:flex;align-items:center;justify-content:center;cursor:${status === 'locked' ? 'not-allowed' : 'pointer'};position:relative;transition:all 0.2s;font-size:1.2rem;font-weight:700;color:${nodeColor};"
                      ${status === 'available' || status === 'completed' ? `onmouseenter="this.style.transform='scale(1.15)';this.style.boxShadow='0 0 20px ${cat.color}40'" onmouseleave="this.style.transform='scale(1)';this.style.boxShadow=''"` : ''}>
                      ${nodeIcon}
                    </div>

                    <!-- Node Label & Info -->
                    <div style="flex:1;padding:8px 0;">
                      <div style="color:var(--text-primary);font-weight:600;font-size:0.9rem;margin-bottom:2px;">${notion.title_fr}</div>
                      <div style="color:var(--text-secondary);font-size:0.75rem;">★${'★'.repeat(Math.min(notion.difficulty, 3))}</div>
                    </div>
                  </div>`;
                }).join('')}
              </div>
            </div>`;
          }).join('')}
        </div>
      </div>
    `;

    // Node click listeners
    content.querySelectorAll('.skill-node.available, .skill-node.completed').forEach(node => {
      node.addEventListener('click', () => {
        const nodeId = node.dataset.nodeId;
        window.App.startLesson(nodeId, 'learn');
      });
    });

    content.querySelectorAll('.skill-node.locked').forEach(node => {
      node.addEventListener('click', () => {
        if (window.UI && window.UI.showToast) {
          window.UI.showToast('Complétez les prérequis pour débloquer cette notion', 'info');
        }
      });
    });
  },

  /**
   * Render FEED tab - TikTok-style vertical scroll
   */
  renderFeed() {
    const content = document.getElementById('content');
    if (window.Feed && window.Feed.render) {
      window.Feed.render(content);
    } else {
      content.innerHTML = `
        <div style="height:100vh;background:var(--bg-primary);display:flex;align-items:center;justify-content:center;padding:16px;">
          <div style="text-align:center;">
            <div style="font-size:3rem;margin-bottom:16px;">🎬</div>
            <h2 style="color:var(--text-primary);margin:0 0 8px;">Vidéos d'apprentissage</h2>
            <p style="color:var(--text-secondary);margin:0;max-width:280px;">Apprenez la finance avec des vidéos courtes et engageantes</p>
          </div>
        </div>
      `;
    }
  },

  /**
   * Render PROGRESS tab
   */
  renderProgress() {
    const profile = window.App.state.profile;
    const content = document.getElementById('content');

    const badges = [
      { id: 'first-step', name: 'Premier pas', earned: true },
      { id: 'week-warrior', name: '7 jours d\'affilée', earned: (profile?.streak_current || profile?.streak || 0) >= 7 },
      { id: 'hundred-xp', name: '100 XP gagnés', earned: (profile?.xp || 0) >= 100 },
      { id: 'perfect-day', name: 'Jour parfait', earned: false },
      { id: 'month-master', name: 'Maître du mois', earned: false },
      { id: 'streak-30', name: '30 jours', earned: (profile?.streak_current || profile?.streak || 0) >= 30 },
    ];

    content.innerHTML = `
      <div style="padding:16px 16px 100px;background:var(--bg-primary);min-height:100vh;">

        <!-- Weekly XP Chart -->
        <div class="card" style="background:var(--bg-card);border:1px solid var(--border-color);border-radius:16px;padding:16px;margin-bottom:20px;">
          <div style="display:flex;align-items:center;gap:8px;margin-bottom:16px;">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--accent-gold)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <rect x="3" y="3" width="7" height="7"></rect>
              <rect x="14" y="3" width="7" height="7"></rect>
              <rect x="14" y="14" width="7" height="7"></rect>
              <rect x="3" y="14" width="7" height="7"></rect>
            </svg>
            <span style="color:var(--text-primary);font-weight:600;font-size:0.95rem;">XP cette semaine</span>
          </div>
          <canvas id="xp-chart" width="300" height="150" style="width:100%;"></canvas>
        </div>

        <!-- Badges Grid -->
        <div class="card" style="background:var(--bg-card);border:1px solid var(--border-color);border-radius:16px;padding:16px;margin-bottom:20px;">
          <div style="display:flex;align-items:center;gap:8px;margin-bottom:16px;">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--accent-gold)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <circle cx="12" cy="8" r="7"></circle>
              <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"></polyline>
            </svg>
            <span style="color:var(--text-primary);font-weight:600;font-size:0.95rem;">Badges (${badges.filter(b => b.earned).length}/${badges.length})</span>
          </div>
          <div style="display:grid;grid-template-columns:repeat(3, 1fr);gap:12px;">
            ${badges.map(badge => `
              <div class="badge-card" style="background:${badge.earned ? 'var(--bg-primary)' : 'rgba(255,255,255,0.02)'};border:1px solid ${badge.earned ? 'var(--accent-gold)40' : 'var(--border-color)'};border-radius:12px;padding:12px;text-align:center;opacity:${badge.earned ? '1' : '0.5'};">
                <div style="font-size:1.8rem;margin-bottom:4px;">${badge.id === 'first-step' ? '👣' : badge.id === 'week-warrior' ? '⚔️' : badge.id === 'hundred-xp' ? '💯' : badge.id === 'perfect-day' ? '⭐' : badge.id === 'month-master' ? '👑' : '🔥'}</div>
                <div style="color:var(--text-primary);font-size:0.75rem;font-weight:500;line-height:1.3;">${badge.name}</div>
              </div>
            `).join('')}
          </div>
        </div>

        <!-- Category Mastery -->
        <div class="card" style="background:var(--bg-card);border:1px solid var(--border-color);border-radius:16px;padding:16px;margin-bottom:20px;">
          <div style="display:flex;align-items:center;gap:8px;margin-bottom:16px;">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--accent-green)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path>
              <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path>
            </svg>
            <span style="color:var(--text-primary);font-weight:600;font-size:0.95rem;">Maîtrise par catégorie</span>
          </div>
          <div style="display:flex;flex-direction:column;gap:12px;">
            ${[
              { name: 'Les Bases', pct: 100, color: 'var(--accent-gold)' },
              { name: 'Actions & Marchés', pct: 60, color: 'var(--accent-blue)' },
              { name: 'Obligations', pct: 30, color: 'var(--accent-green)' },
              { name: 'Cryptomonnaies', pct: 0, color: 'var(--accent-purple)' },
            ].map(cat => `
              <div>
                <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
                  <span style="color:var(--text-primary);font-size:0.9rem;font-weight:500;">${cat.name}</span>
                  <span style="color:var(--text-muted);font-size:0.8rem;">${cat.pct}%</span>
                </div>
                <div class="progress-bar" style="height:8px;background:var(--bg-primary);border-radius:4px;overflow:hidden;">
                  <div class="progress-fill" style="height:100%;width:${cat.pct}%;background:${cat.color};border-radius:4px;transition:width 0.3s;"></div>
                </div>
              </div>
            `).join('')}
          </div>
        </div>

        <!-- Personal Stats -->
        <div class="card" style="background:var(--bg-card);border:1px solid var(--border-color);border-radius:16px;padding:16px;">
          <div style="display:flex;align-items:center;gap:8px;margin-bottom:16px;">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--accent-blue)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <polyline points="23 6 13.5 15.5 8 10 1 17"></polyline>
              <polyline points="17 6 23 6 23 12"></polyline>
            </svg>
            <span style="color:var(--text-primary);font-weight:600;font-size:0.95rem;">Records personnels</span>
          </div>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;">
            <div class="stat-box" style="background:var(--bg-primary);border-radius:12px;padding:12px;text-align:center;">
              <div style="color:var(--accent-gold);font-size:1.3rem;font-weight:700;margin-bottom:2px;">98%</div>
              <div style="color:var(--text-secondary);font-size:0.75rem;">Meilleure précision</div>
            </div>
            <div class="stat-box" style="background:var(--bg-primary);border-radius:12px;padding:12px;text-align:center;">
              <div style="color:var(--accent-green);font-size:1.3rem;font-weight:700;margin-bottom:2px;">47</div>
              <div style="color:var(--text-secondary);font-size:0.75rem;">Réponses consécutives</div>
            </div>
            <div class="stat-box" style="background:var(--bg-primary);border-radius:12px;padding:12px;text-align:center;">
              <div style="color:var(--accent-blue);font-size:1.3rem;font-weight:700;margin-bottom:2px;">12m</div>
              <div style="color:var(--text-secondary);font-size:0.75rem;">Plus long quiz</div>
            </div>
            <div class="stat-box" style="background:var(--bg-primary);border-radius:12px;padding:12px;text-align:center;">
              <div style="color:var(--accent-purple);font-size:1.3rem;font-weight:700;margin-bottom:2px;">+520</div>
              <div style="color:var(--text-secondary);font-size:0.75rem;">Meilleur jour XP</div>
            </div>
          </div>
        </div>

      </div>
    `;

    // Render XP chart
    setTimeout(() => {
      window.App.renderXPChart();
    }, 100);
  },

  /**
   * Render XP chart using simple canvas (without Chart.js for now)
   */
  renderXPChart() {
    const canvas = document.getElementById('xp-chart');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    const days = ['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim'];
    const xpData = [120, 150, 100, 200, 180, 220, 150];

    const width = canvas.width;
    const height = canvas.height;
    const padding = 40;
    const chartWidth = width - padding * 2;
    const chartHeight = height - padding * 2;
    const maxXP = Math.max(...xpData);

    // Clear canvas
    ctx.fillStyle = 'rgba(255, 255, 255, 0)';
    ctx.fillRect(0, 0, width, height);

    // Draw grid
    ctx.strokeStyle = 'rgba(200, 200, 200, 0.2)';
    ctx.lineWidth = 1;
    for (let i = 0; i <= 4; i++) {
      const y = padding + (chartHeight / 4) * i;
      ctx.beginPath();
      ctx.moveTo(padding, y);
      ctx.lineTo(width - padding, y);
      ctx.stroke();
    }

    // Draw bars
    xpData.forEach((xp, idx) => {
      const x = padding + (chartWidth / (xpData.length - 1)) * idx;
      const barHeight = (xp / maxXP) * chartHeight;
      const y = height - padding - barHeight;

      ctx.fillStyle = '#3b82f6';
      ctx.fillRect(x - 15, y, 30, barHeight);

      // Label
      ctx.fillStyle = '#000';
      ctx.font = '12px Arial';
      ctx.textAlign = 'center';
      ctx.fillText(days[idx], x, height - 15);
      ctx.fillText(xp, x, y - 5);
    });
  },

  /**
   * Render PROFILE tab
   */
  renderProfile() {
    const profile = window.App.state.profile;
    const levels = window.FinanceData?.levels || [];
    const currentLevel = levels.find(l => l.level === (profile?.level || 1));
    const levelName = currentLevel?.name_fr || 'Stagiaire';

    const content = document.getElementById('content');
    content.innerHTML = `
      <div style="padding:16px 16px 100px;background:var(--bg-primary);min-height:100vh;">

        <!-- Profile Header -->
        <div style="text-align:center;margin-bottom:24px;padding:20px;background:var(--bg-card);border:1px solid var(--border-color);border-radius:16px;">
          <div class="avatar-circle" style="width:80px;height:80px;border-radius:50%;background:linear-gradient(135deg,var(--accent-gold),var(--accent-purple));display:flex;align-items:center;justify-content:center;font-size:2.5rem;margin:0 auto 12px;">
            ${profile?.avatar || profile?.avatar_emoji || '💼'}
          </div>
          <h2 style="color:var(--text-primary);margin:0 0 4px;font-size:1.3rem;font-weight:700;">${profile?.username || 'Utilisateur'}</h2>
          <div class="level-badge" style="display:inline-block;background:var(--bg-primary);border:1px solid var(--border-color);border-radius:12px;padding:6px 12px;margin-top:8px;">
            <span style="color:var(--accent-gold);font-weight:700;font-size:0.85rem;">Niveau ${profile?.level || 1}</span>
            <span style="color:var(--text-secondary);font-size:0.8rem;margin-left:8px;">• ${levelName}</span>
          </div>
        </div>

        <!-- Statistics Grid -->
        <div class="card" style="background:var(--bg-card);border:1px solid var(--border-color);border-radius:16px;padding:16px;margin-bottom:20px;">
          <div style="display:flex;align-items:center;gap:8px;margin-bottom:16px;">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--accent-gold)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <polyline points="23 6 13.5 15.5 8 10 1 17"></polyline>
              <polyline points="17 6 23 6 23 12"></polyline>
            </svg>
            <span style="color:var(--text-primary);font-weight:600;font-size:0.95rem;">Statistiques</span>
          </div>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;">
            <div class="stat-box" style="background:var(--bg-primary);border-radius:12px;padding:12px;text-align:center;">
              <div style="color:var(--accent-gold);font-size:1.4rem;font-weight:700;margin-bottom:2px;">${profile?.total_questions || 0}</div>
              <div style="color:var(--text-secondary);font-size:0.75rem;">Questions</div>
            </div>
            <div class="stat-box" style="background:var(--bg-primary);border-radius:12px;padding:12px;text-align:center;">
              <div style="color:var(--accent-green);font-size:1.4rem;font-weight:700;margin-bottom:2px;">${profile?.overall_accuracy || 0}%</div>
              <div style="color:var(--text-secondary);font-size:0.75rem;">Précision</div>
            </div>
            <div class="stat-box" style="background:var(--bg-primary);border-radius:12px;padding:12px;text-align:center;">
              <div style="color:var(--accent-blue);font-size:1.4rem;font-weight:700;margin-bottom:2px;">${profile?.days_active || 0}</div>
              <div style="color:var(--text-secondary);font-size:0.75rem;">Jours actifs</div>
            </div>
            <div class="stat-box" style="background:var(--bg-primary);border-radius:12px;padding:12px;text-align:center;">
              <div style="color:var(--accent-purple);font-size:1.4rem;font-weight:700;margin-bottom:2px;">${profile?.xp || 0}</div>
              <div style="color:var(--text-secondary);font-size:0.75rem;">XP Total</div>
            </div>
          </div>
        </div>

        <!-- Settings Section -->
        <div class="card" style="background:var(--bg-card);border:1px solid var(--border-color);border-radius:16px;padding:16px;margin-bottom:20px;">
          <div style="display:flex;align-items:center;gap:8px;margin-bottom:16px;">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--accent-blue)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <circle cx="12" cy="12" r="3"></circle>
              <path d="M12 1v6m0 6v6M4.22 4.22l4.24 4.24m3.08 3.08l4.24 4.24M1 12h6m6 0h6m-17.78 7.78l4.24-4.24m3.08-3.08l4.24-4.24"/>
            </svg>
            <span style="color:var(--text-primary);font-weight:600;font-size:0.95rem;">Paramètres</span>
          </div>
          <div style="display:flex;flex-direction:column;gap:12px;">
            <div style="display:flex;align-items:center;justify-content:space-between;">
              <label style="color:var(--text-primary);font-size:0.9rem;">Objectif quotidien</label>
              <input type="number" id="input-daily-goal" value="${profile?.daily_minutes_goal || 10}" min="5" max="120"
                style="background:var(--bg-primary);border:1px solid var(--border-color);color:var(--text-primary);width:70px;padding:6px 8px;border-radius:8px;font-size:0.9rem;text-align:center;">
            </div>
            <div style="display:flex;align-items:center;justify-content:space-between;">
              <label style="color:var(--text-primary);font-size:0.9rem;">Notifications</label>
              <input type="checkbox" id="toggle-notifications" checked style="width:20px;height:20px;cursor:pointer;">
            </div>
          </div>
        </div>

        <!-- About Section -->
        <div class="card" style="background:var(--bg-card);border:1px solid var(--border-color);border-radius:16px;padding:16px;margin-bottom:20px;text-align:center;">
          <h3 style="color:var(--text-primary);margin:0 0 8px;font-size:1rem;">FinanceQuest</h3>
          <p style="color:var(--text-secondary);font-size:0.85rem;margin:0;line-height:1.5;">Apprenez la finance une leçon à la fois avec un système de gamification inspiré de Duolingo.</p>
        </div>

        <!-- Action Buttons -->
        <div style="display:flex;flex-direction:column;gap:12px;">
          <button class="btn-secondary btn-full" id="btn-save-settings">Enregistrer</button>
          <button class="btn-danger btn-full" id="btn-logout">Se déconnecter</button>
        </div>

      </div>
    `;

    // Event listeners
    document.getElementById('btn-save-settings').addEventListener('click', async () => {
      const dailyGoal = parseInt(document.getElementById('input-daily-goal').value);

      if (window.DB.isOfflineMode) {
        profile.daily_minutes_goal = dailyGoal;
        localStorage.setItem('fq_demo_profile', JSON.stringify(profile));
        if (window.UI && window.UI.showToast) window.UI.showToast('Paramètres enregistrés!', 'success');
      } else {
        const { error } = await window.DB.supabase
          .from('profiles')
          .update({ daily_minutes_goal: dailyGoal })
          .eq('id', profile.id);

        if (error) {
          if (window.UI && window.UI.showToast) window.UI.showToast('Erreur de mise à jour', 'error');
        } else {
          if (window.UI && window.UI.showToast) window.UI.showToast('Paramètres enregistrés!', 'success');
        }
      }
    });

    document.getElementById('btn-logout').addEventListener('click', async () => {
      if (confirm('Voulez-vous vraiment vous déconnecter?')) {
        if (window.DB.isOfflineMode) {
          localStorage.removeItem('fq_demo_profile');
          window.location.reload();
        } else {
          await window.DB.supabase.auth.signOut();
          if (window.Auth && window.Auth.showLoginScreen) window.Auth.showLoginScreen();
        }
      }
    });
  },

  /**
   * Render GLOSSARY tab (simple implementation)
   */
  renderGlossary() {
    const content = document.getElementById('content');
    const glossary = [
      { term: 'Action', definition: 'Part de propriété dans une entreprise' },
      { term: 'Obligation', definition: 'Titre de créance émis par une entreprise ou gouvernement' },
      { term: 'ROI', definition: 'Return on Investment - Retour sur investissement' },
      { term: 'Diversification', definition: 'Répartition des investissements sur plusieurs actifs' },
      { term: 'Volatilité', definition: 'Mesure de la fluctuation du prix d\'un actif' },
      { term: 'Bull Market', definition: 'Marché en hausse' },
      { term: 'Bear Market', definition: 'Marché en baisse' },
    ];

    content.innerHTML = `
      <div class="glossary-container">
        <h2>Glossaire Financier</h2>
        <div class="glossary-list">
          ${glossary
            .map(
              item => `
            <div class="glossary-item card glassmorphism">
              <div class="glossary-term">${item.term}</div>
              <div class="glossary-definition">${item.definition}</div>
            </div>
          `
            )
            .join('')}
        </div>
      </div>
    `;
  },

  /**
   * Start a lesson with 3-phase flow: theory → exercises → results
   * @param {string} notionId - Notion/lesson ID
   * @param {string} mode - 'learn', 'review', or 'practice'
   */
  async startLesson(notionId, mode = 'learn') {
    try {
      // Find notion in local data
      const notion = window.FinanceData.notions.find(n => n.id === notionId);
      if (!notion) {
        if (window.UI && window.UI.showToast) window.UI.showToast('Notion introuvable', 'error');
        return;
      }

      const catMeta = window.FinanceData.categories[notion.category] || {};
      const content = document.getElementById('content');
      const exercises = notion.exercises || [];

      // Hide bottom nav during lesson
      const nav = document.getElementById('bottom-nav');
      if (nav) nav.style.display = 'none';

      // Phase 1: Theory slide
      const showTheory = () => {
        content.innerHTML = `
          <div style="min-height:100vh;padding:20px 16px 40px;background:var(--bg-primary);">
            <!-- Header with back button -->
            <div style="display:flex;align-items:center;gap:12px;margin-bottom:24px;">
              <button id="btn-exit-lesson" style="background:var(--bg-secondary);border:1px solid var(--border-color);color:var(--text-primary);width:40px;height:40px;border-radius:12px;font-size:1.2rem;cursor:pointer;transition:all 0.2s;" onmouseover="this.style.background='var(--bg-card)'" onmouseout="this.style.background='var(--bg-secondary)'">←</button>
              <div style="flex:1;">
                <div style="color:${catMeta.color || 'var(--accent-gold)'};font-size:0.75rem;font-weight:600;text-transform:uppercase;">${catMeta.name_fr || ''} · ★${'★'.repeat(Math.min(notion.difficulty, 3))}</div>
                <div style="color:var(--text-primary);font-size:1.1rem;font-weight:700;">${notion.title_fr}</div>
              </div>
            </div>

            <!-- Theory Card -->
            <div class="card" style="background:var(--bg-card);border:1px solid var(--border-color);border-radius:16px;padding:20px;margin-bottom:20px;">
              <h3 style="color:${catMeta.color || 'var(--accent-gold)'};font-size:0.95rem;margin:0 0 12px;display:flex;align-items:center;gap:8px;">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path>
                  <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path>
                </svg>
                Apprendre
              </h3>
              <p style="color:var(--text-primary);font-size:0.95rem;line-height:1.7;margin:0;">${notion.definition_fr}</p>
            </div>

            <!-- Key Terms -->
            ${notion.key_terms && notion.key_terms.length > 0 ? `
            <div class="card" style="background:var(--bg-card);border:1px solid var(--border-color);border-radius:16px;padding:16px;margin-bottom:20px;">
              <h4 style="color:var(--accent-green);font-size:0.9rem;margin:0 0 12px;display:flex;align-items:center;gap:8px;">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M12 3v18M3 12h18"></path>
                </svg>
                Termes clés
              </h4>
              <div style="display:flex;flex-wrap:wrap;gap:8px;">
                ${notion.key_terms.map(t => `<span style="background:var(--accent-green)12;color:var(--accent-green);padding:6px 12px;border-radius:8px;font-size:0.8rem;font-weight:500;">${t.fr}</span>`).join('')}
              </div>
            </div>` : ''}

            <!-- Fun Fact -->
            ${notion.fun_fact ? `
            <div class="card" style="background:var(--accent-gold)12;border:1px solid var(--accent-gold)30;border-radius:16px;padding:16px;margin-bottom:20px;">
              <p style="color:var(--accent-gold);font-size:0.9rem;margin:0;line-height:1.6;">💡 <strong>Saviez-vous?</strong> ${notion.fun_fact}</p>
            </div>` : ''}

            <!-- Action Button -->
            <button id="btn-start-exercises" class="btn-primary btn-full" style="font-size:1.05rem;">
              Passer aux exercices (${exercises.length}) →
            </button>
          </div>`;

        document.getElementById('btn-exit-lesson').addEventListener('click', () => {
          if (nav) nav.style.display = '';
          window.App.navigateTo('learn');
        });

        document.getElementById('btn-start-exercises').addEventListener('click', () => {
          showExercise(0, 0, 0);
        });
      };

      // Phase 2: Exercises with feedback
      const showExercise = (idx, score, total) => {
        if (idx >= exercises.length) {
          showResults(score, total);
          return;
        }

        const ex = exercises[idx];
        const progressPct = ((idx + 1) / exercises.length * 100);
        const qText = ex.question || ex.question_fr || ex.front_fr || '';

        content.innerHTML = `
          <div style="min-height:100vh;padding:20px 16px 40px;background:var(--bg-primary);">
            <!-- Back & Progress Bar -->
            <div style="display:flex;align-items:center;gap:12px;margin-bottom:20px;">
              <button id="btn-exit-lesson" style="background:var(--bg-secondary);border:1px solid var(--border-color);color:var(--text-primary);width:36px;height:36px;border-radius:10px;font-size:1rem;cursor:pointer;transition:all 0.2s;" onmouseover="this.style.background='var(--bg-card)'" onmouseout="this.style.background='var(--bg-secondary)'">←</button>
              <div style="flex:1;height:6px;background:var(--bg-secondary);border-radius:3px;overflow:hidden;">
                <div style="height:100%;width:${progressPct}%;background:linear-gradient(90deg,var(--accent-gold),var(--accent-green));border-radius:3px;transition:width 0.4s;"></div>
              </div>
              <span style="color:var(--text-muted);font-size:0.8rem;min-width:40px;text-align:right;">${idx + 1}/${exercises.length}</span>
            </div>

            <!-- Question Type Badge -->
            <div style="margin-bottom:20px;">
              <span style="background:var(--accent-gold)20;color:var(--accent-gold);padding:4px 10px;border-radius:6px;font-size:0.7rem;font-weight:700;text-transform:uppercase;">${ex.type === 'vrai_faux' ? 'Vrai/Faux' : 'Choix Multiple'}</span>
            </div>

            <!-- Question Text -->
            <h3 style="color:var(--text-primary);font-size:1.1rem;font-weight:600;margin:0 0 24px;line-height:1.6;">${qText}</h3>

            <!-- Options -->
            <div id="exercise-options" style="display:flex;flex-direction:column;gap:12px;margin-bottom:24px;">
              ${ex.type === 'vrai_faux' ? `
                <button class="option-btn ex-option" data-val="true" style="padding:16px;background:var(--bg-card);border:2px solid var(--border-color);border-radius:12px;color:var(--text-primary);font-size:0.95rem;cursor:pointer;text-align:left;transition:all 0.2s;font-weight:500;display:flex;align-items:center;gap:12px;">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--accent-green)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <polyline points="20 6 9 17 4 12"></polyline>
                  </svg>
                  Vrai
                </button>
                <button class="option-btn ex-option" data-val="false" style="padding:16px;background:var(--bg-card);border:2px solid var(--border-color);border-radius:12px;color:var(--text-primary);font-size:0.95rem;cursor:pointer;text-align:left;transition:all 0.2s;font-weight:500;display:flex;align-items:center;gap:12px;">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--accent-red)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <line x1="18" y1="6" x2="6" y2="18"></line>
                    <line x1="6" y1="6" x2="18" y2="18"></line>
                  </svg>
                  Faux
                </button>
              ` : (ex.options || []).map((opt, i) => `
                <button class="option-btn ex-option" data-index="${i}" style="padding:16px;background:var(--bg-card);border:2px solid var(--border-color);border-radius:12px;color:var(--text-primary);font-size:0.95rem;cursor:pointer;text-align:left;display:flex;align-items:center;gap:12px;transition:all 0.2s;font-weight:500;">
                  <span class="option-letter" style="width:32px;height:32px;border-radius:8px;background:var(--bg-primary);display:flex;align-items:center;justify-content:center;font-size:0.85rem;font-weight:700;color:var(--accent-gold);flex-shrink:0;">${String.fromCharCode(65 + i)}</span>
                  ${opt}
                </button>
              `).join('')}
            </div>

            <!-- Feedback Area -->
            <div id="feedback-area" class="feedback-bar" style="display:none;margin-top:16px;padding:16px;border-radius:12px;"></div>
          </div>`;


        document.getElementById('btn-exit-lesson').addEventListener('click', () => {
          if (nav) nav.style.display = '';
          window.App.navigateTo('learn');
        });

        // Handle option clicks
        document.querySelectorAll('.ex-option').forEach(btn => {
          btn.addEventListener('click', () => {
            let isCorrect = false;

            if (ex.type === 'vrai_faux') {
              isCorrect = (btn.dataset.val === String(ex.answer));
            } else {
              const selectedIdx = parseInt(btn.dataset.index);
              isCorrect = selectedIdx === ex.correct;
            }

            const feedbackArea = document.getElementById('feedback-area');
            const newScore = score + (isCorrect ? 1 : 0);
            const newTotal = total + 1;

            // Disable all buttons
            document.querySelectorAll('.ex-option').forEach(b => {
              b.style.pointerEvents = 'none';
              b.style.opacity = '0.5';
            });

            if (isCorrect) {
              btn.style.background = 'var(--accent-green)20';
              btn.style.borderColor = 'var(--accent-green)';
              btn.style.opacity = '1';
              feedbackArea.style.display = 'block';
              feedbackArea.classList.add('correct');
              feedbackArea.style.background = 'var(--accent-green)15';
              feedbackArea.style.borderColor = 'var(--accent-green)40';
              feedbackArea.style.border = '1px solid var(--accent-green)40';
              feedbackArea.innerHTML = '<div class="feedback-title" style="color:var(--accent-green);font-weight:700;margin:0 0 6px;display:flex;align-items:center;gap:8px;"><svg width="20" height="20" viewBox="0 0 24 24" fill="var(--accent-green)" stroke="none"><polyline points="20 6 9 17 4 12"></polyline></svg>Correct !</div>' +
                (ex.explanation ? '<p class="feedback-text" style="color:var(--text-secondary);font-size:0.85rem;margin:0;line-height:1.5;">' + ex.explanation + '</p>' : '');
            } else {
              btn.style.background = 'var(--accent-red)20';
              btn.style.borderColor = 'var(--accent-red)';
              btn.style.opacity = '1';

              // Highlight correct answer
              if (ex.type !== 'vrai_faux' && ex.correct !== undefined) {
                const correctBtn = document.querySelector('.ex-option[data-index="' + ex.correct + '"]');
                if (correctBtn) {
                  correctBtn.style.background = 'var(--accent-green)20';
                  correctBtn.style.borderColor = 'var(--accent-green)';
                  correctBtn.style.opacity = '1';
                }
              } else if (ex.type === 'vrai_faux' && ex.answer !== undefined) {
                const correctBtn = document.querySelector(`.ex-option[data-val="${ex.answer}"]`);
                if (correctBtn) {
                  correctBtn.style.background = 'var(--accent-green)20';
                  correctBtn.style.borderColor = 'var(--accent-green)';
                  correctBtn.style.opacity = '1';
                }
              }

              feedbackArea.style.display = 'block';
              feedbackArea.classList.add('incorrect');
              feedbackArea.style.background = 'var(--accent-red)15';
              feedbackArea.style.border = '1px solid var(--accent-red)40';
              feedbackArea.innerHTML = '<div class="feedback-title" style="color:var(--accent-red);font-weight:700;margin:0 0 6px;display:flex;align-items:center;gap:8px;"><svg width="20" height="20" viewBox="0 0 24 24" fill="var(--accent-red)" stroke="none"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>Incorrect</div>' +
                (ex.explanation ? '<p class="feedback-text" style="color:var(--text-secondary);font-size:0.85rem;margin:0;line-height:1.5;">' + ex.explanation + '</p>' : '');
            }

            // Update profile stats
            const profile = window.App.state.profile;
            if (profile) {
              profile.total_questions = (profile.total_questions || 0) + 1;
              if (isCorrect) {
                profile.total_correct = (profile.total_correct || 0) + 1;
                profile.xp = (profile.xp || 0) + 10;
              }
              if (window.DB.isOfflineMode) {
                localStorage.setItem('fq_demo_profile', JSON.stringify(profile));
              }
            }

            setTimeout(() => showExercise(idx + 1, newScore, newTotal), 2000);
          });
        });
      };

      // Phase 3: Results with animated score
      const showResults = (score, total) => {
        const pct = total > 0 ? Math.round(score / total * 100) : 0;
        const xpEarned = score * 10 + 50;

        // Update profile XP
        const profile = window.App.state.profile;
        if (profile) {
          profile.xp = (profile.xp || 0) + xpEarned;
          const levels = window.FinanceData.levels;
          const newLevel = levels.find(l => profile.xp >= l.xp_min && profile.xp < l.xp_max);
          if (newLevel && newLevel.level > (profile.level || 1)) {
            profile.level = newLevel.level;
          }
          if (window.DB.isOfflineMode) {
            localStorage.setItem('fq_demo_profile', JSON.stringify(profile));
          }
        }

        const emoji = pct >= 80 ? '🎉' : pct >= 50 ? '👍' : '📚';
        const message = pct >= 80 ? 'Excellent !' : pct >= 50 ? 'Pas mal !' : 'À revoir !';

        content.innerHTML = `
          <div style="min-height:100vh;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:24px;background:var(--bg-primary);text-align:center;">
            <!-- Big Emoji -->
            <div style="font-size:5rem;margin-bottom:20px;animation:bounce 0.6s ease-in-out;">${emoji}</div>

            <!-- Message -->
            <h2 style="color:var(--text-primary);font-size:1.6rem;margin:0 0 8px;font-weight:700;">${message}</h2>
            <p style="color:var(--text-secondary);margin:0 0 28px;font-size:0.95rem;">${score}/${total} réponses correctes</p>

            <!-- Results Card -->
            <div class="card" style="background:var(--bg-card);border:1px solid var(--border-color);border-radius:16px;padding:24px;width:100%;max-width:320px;margin-bottom:28px;">
              <div style="display:grid;grid-template-columns:1fr 1fr;gap:16px;">
                <div style="text-align:center;">
                  <div style="color:var(--accent-gold);font-size:2rem;font-weight:700;margin-bottom:4px;">+${xpEarned}</div>
                  <div style="color:var(--text-secondary);font-size:0.8rem;">XP gagnés</div>
                </div>
                <div style="text-align:center;">
                  <div style="color:var(--accent-green);font-size:2rem;font-weight:700;margin-bottom:4px;">${pct}%</div>
                  <div style="color:var(--text-secondary);font-size:0.8rem;">Précision</div>
                </div>
              </div>
            </div>

            <!-- Continue Button -->
            <button id="btn-back-learn" class="btn-primary btn-full" style="max-width:320px;font-size:1rem;">
              Continuer l'apprentissage
            </button>

            <style>
              @keyframes bounce {
                0%, 100% { transform: translateY(0); }
                50% { transform: translateY(-20px); }
              }
            </style>
          </div>`;

        document.getElementById('btn-back-learn').addEventListener('click', () => {
          if (nav) nav.style.display = '';
          window.App.renderHeader();
          window.App.navigateTo('learn');
        });
      };

      // Start with theory
      showTheory();

    } catch (error) {
      console.error('Lesson start error:', error);
      if (nav) nav.style.display = '';
      if (window.UI && window.UI.showToast) window.UI.showToast('Erreur : ' + error.message, 'error');
    }
  },

  /**
   * Handle lesson completion
   * @param {string} notionId
   * @param {string} mode
   */
  async lessonComplete(notionId, mode) {
    const content = document.getElementById('content');
    content.innerHTML = `
      <div class="lesson-complete-container">
        <div class="complete-animation">🎉</div>
        <h2>Leçon terminée!</h2>
        <p>Excellent travail!</p>

        <div class="complete-stats">
          <div class="stat">
            <div class="stat-label">XP gagnés</div>
            <div class="stat-value">+50</div>
          </div>
          <div class="stat">
            <div class="stat-label">Niveau</div>
            <div class="stat-value">${window.App.state.profile?.level || 1}</div>
          </div>
        </div>

        <button class="btn-primary btn-full" id="btn-continue-learning">
          Continuer l\'apprentissage
        </button>
        <button class="btn-secondary btn-full" id="btn-home">
          Retour à l\'accueil
        </button>
      </div>
    `;

    document.getElementById('btn-continue-learning').addEventListener('click', () => {
      window.App.navigateTo('learn');
    });

    document.getElementById('btn-home').addEventListener('click', () => {
      window.App.navigateTo('home');
    });
  },

  /**
   * Update user stats after an answer
   * @param {boolean} correct
   * @param {number} timeMs
   * @param {number} xp
   */
  async updateStats(correct, timeMs, xp) {
    try {
      const profile = window.App.state.profile;
      const today = new Date().toISOString().split('T')[0];

      // Update profile XP and level
      const newXP = (profile?.xp || 0) + xp;
      const newLevel = Math.floor(newXP / 1000) + 1;

      const { error } = await window.DB.supabase
        .from('profiles')
        .update({
          xp: newXP,
          level: newLevel,
        })
        .eq('id', profile.id);

      if (error) throw error;

      profile.xp = newXP;
      profile.level = newLevel;

      // Update daily stats
      const { data: existingStats } = await window.DB.supabase
        .from('daily_stats')
        .select('*')
        .eq('profile_id', profile.id)
        .eq('date', today)
        .single();

      if (existingStats) {
        await window.DB.supabase
          .from('daily_stats')
          .update({
            questions_answered: (existingStats.questions_answered || 0) + 1,
            correct_answers: (existingStats.correct_answers || 0) + (correct ? 1 : 0),
            xp_gained: (existingStats.xp_gained || 0) + xp,
            accuracy: Math.round(
              (((existingStats.correct_answers || 0) + (correct ? 1 : 0)) /
                ((existingStats.questions_answered || 0) + 1)) *
                100
            ),
          })
          .eq('id', existingStats.id);
      } else {
        await window.DB.supabase.from('daily_stats').insert({
          profile_id: profile.id,
          date: today,
          questions_answered: 1,
          correct_answers: correct ? 1 : 0,
          xp_gained: xp,
          accuracy: correct ? 100 : 0,
        });
      }

      window.App.renderHeader();
    } catch (error) {
      console.error('Stats update error:', error);
    }
  },

  /**
   * Sync all data from Supabase
   */
  async syncData() {
    try {
      // In offline/demo mode, just load from localStorage
      if (window.DB.isOfflineMode) {
        window.App.state.knowledgeStates = JSON.parse(localStorage.getItem('fq_knowledge_states') || '[]');
        window.App.state.dailyStats = JSON.parse(localStorage.getItem('fq_daily_stats') || '[]');
        window.App.state.badges = JSON.parse(localStorage.getItem('fq_user_badges') || '[]');
        console.log('Data loaded from localStorage (demo mode)');
        return;
      }

      if (!window.App.state.isOnline) {
        console.log('Offline - skipping sync');
        return;
      }

      const userId = window.App.state.user.id;

      const { data: knowledgeStates } = await window.DB.supabase
        .from('knowledge_states')
        .select('*')
        .eq('profile_id', userId);
      window.App.state.knowledgeStates = knowledgeStates || [];

      const today = new Date().toISOString().split('T')[0];
      const { data: todayStats } = await window.DB.supabase
        .from('daily_stats')
        .select('*')
        .eq('profile_id', userId)
        .eq('date', today);
      window.App.state.dailyStats = todayStats || [];

      const { data: badges } = await window.DB.supabase
        .from('badges')
        .select('*')
        .eq('profile_id', userId);
      window.App.state.badges = badges || [];

      console.log('Data synced from Supabase');
    } catch (error) {
      console.error('Sync error:', error);
    }
  },

  /**
   * Check if user maintained their streak
   */
  async checkStreak() {
    try {
      const profile = window.App.state.profile;
      if (!profile) return;

      const today = new Date().toISOString().split('T')[0];
      const lastDate = profile.streak_last_date || profile.last_active_date;

      if (lastDate === today) return; // Already active today

      const yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0];
      const streak = profile.streak_current || profile.streak || 0;

      if (lastDate !== yesterday && streak > 0) {
        // Streak broken
        profile.streak_current = 0;
        profile.streak = 0;
        if (window.DB.isOfflineMode) {
          localStorage.setItem('fq_demo_profile', JSON.stringify(profile));
        }
        if (window.UI && window.UI.showToast) {
          window.UI.showToast('Votre streak a été réinitialisé', 'warning');
        }
      }
    } catch (error) {
      console.error('Streak check error:', error);
    }
  },

  /**
   * Check and handle daily chest reward
   */
  async checkDailyChest() {
    try {
      const profile = window.App.state.profile;
      if (!profile) return;

      const today = new Date().toISOString().split('T')[0];
      const lastChestDate = localStorage.getItem('fq_last_chest_date');

      if (lastChestDate !== today) {
        const gems = Math.floor(Math.random() * 16) + 5; // 5-20 gems
        localStorage.setItem('fq_last_chest_date', today);
        localStorage.setItem('fq_chest_gems', String(gems));
        localStorage.setItem('fq_chest_claimed', 'false');

        // Don't show toast immediately - let the home screen show the chest
        console.log(`Daily chest available: ${gems} gems`);
      }
    } catch (error) {
      console.error('Daily chest error:', error);
    }
  },

  /**
   * Export user stats as text
   */
  exportStats() {
    const profile = window.App.state.profile;
    const stats = `
FinanceQuest - Export de Statistiques
=====================================

Utilisateur: ${profile?.username || 'N/A'}
Date d'export: ${new Date().toLocaleString('fr-FR')}

Niveau: ${profile?.level || 0}
XP Total: ${profile?.xp || 0}
Streak: ${profile?.streak || 0} jours

Statistiques Globales:
- Questions répondues: ${profile?.total_questions || 0}
- Précision: ${profile?.overall_accuracy || 0}%
- Temps d'étude: ${profile?.total_time_minutes || 0} minutes
- Jours actifs: ${profile?.days_active || 0}

Badges: ${profile?.badges?.length || 0}
Gemmes: ${profile?.gems || 0}

=====================================
    `;

    const blob = new Blob([stats], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `FinanceQuest-Stats-${new Date().toISOString().split('T')[0]}.txt`;
    a.click();
    URL.revokeObjectURL(url);

    window.UI.showToast('Statistiques exportées!', 'success');
  },
};

// Initialize app when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => {
    window.App.init();
  });
} else {
  window.App.init();
}
