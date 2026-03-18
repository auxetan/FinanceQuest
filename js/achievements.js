/**
 * FinanceQuest Gamification System
 * Handles XP, levels, gems, streaks, badges, and all achievement tracking
 */

window.Achievements = (() => {
  'use strict';

  // ============================================================================
  // CONSTANTS & CONFIG
  // ============================================================================

  const LEVEL_CONFIG = {
    1: { name: 'Stagiaire', minXP: 0, maxXP: 200 },
    2: { name: 'Analyste Junior', minXP: 200, maxXP: 500 },
    3: { name: 'Analyste', minXP: 500, maxXP: 1000 },
    4: { name: 'Associate', minXP: 1000, maxXP: 2000 },
    5: { name: 'VP', minXP: 2000, maxXP: 4000 },
    6: { name: 'Director', minXP: 4000, maxXP: 7000 },
    7: { name: 'MD', minXP: 7000, maxXP: 12000 },
    8: { name: 'Partner', minXP: 12000, maxXP: 20000 },
    9: { name: 'CIO', minXP: 20000, maxXP: 35000 },
    10: { name: 'Légende', minXP: 35000, maxXP: Infinity }
  };

  const XP_REWARDS = {
    correct_answer: 10,
    lesson_completed: 50,
    daily_challenge_completed: 100,
    exam_passed: 200,
    marathon: 150
  };

  const GEMS_REWARDS = {
    daily_chest_min: 5,
    daily_chest_max: 20,
    streak_7: 10,
    streak_30: 50,
    badge_unlocked: 15
  };

  const GEMS_COSTS = {
    streak_freeze: 30,
    avatar_change: 50,
    preview_locked: 20
  };

  const BADGE_CONFIG = {
    premier_pas: {
      id: 'premier_pas',
      name: 'Premier Pas',
      description: 'Complete your first lesson',
      icon: '👣',
      rarity: 'common'
    },
    enflamme: {
      id: 'enflamme',
      name: 'Enflammé',
      description: 'Achieve a 7-day learning streak',
      icon: '🔥',
      rarity: 'uncommon'
    },
    diamant: {
      id: 'diamant',
      name: 'Diamant',
      description: 'Achieve a 30-day learning streak',
      icon: '💎',
      rarity: 'rare'
    },
    centenaire: {
      id: 'centenaire',
      name: 'Centenaire',
      description: 'Achieve a 100-day learning streak',
      icon: '💯',
      rarity: 'epic'
    },
    chartiste: {
      id: 'chartiste',
      name: 'Chartiste',
      description: 'Master all Analysis (B) notions',
      icon: '📊',
      rarity: 'rare'
    },
    banquier: {
      id: 'banquier',
      name: 'Banquier',
      description: 'Master all Banking (C) notions',
      icon: '🏦',
      rarity: 'rare'
    },
    cfo: {
      id: 'cfo',
      name: 'CFO',
      description: 'Master all Finance (F) notions',
      icon: '💰',
      rarity: 'rare'
    },
    regulateur: {
      id: 'regulateur',
      name: 'Régulateur',
      description: 'Master all Regulation (E) notions',
      icon: '⚖️',
      rarity: 'rare'
    },
    shadow_banker: {
      id: 'shadow_banker',
      name: 'Shadow Banker',
      description: 'Master all Shadow Banking (I) notions',
      icon: '👤',
      rarity: 'rare'
    },
    quant: {
      id: 'quant',
      name: 'Quant',
      description: 'Master all Quantitative (H) notions',
      icon: '📈',
      rarity: 'rare'
    },
    macro_guru: {
      id: 'macro_guru',
      name: 'Macro Guru',
      description: 'Master all Macroeconomics (G) notions',
      icon: '🌍',
      rarity: 'rare'
    },
    fiscaliste: {
      id: 'fiscaliste',
      name: 'Fiscaliste',
      description: 'Master all Taxation (D) notions',
      icon: '📋',
      rarity: 'rare'
    },
    rocket: {
      id: 'rocket',
      name: 'Rocket',
      description: 'Reach VP level or higher',
      icon: '🚀',
      rarity: 'uncommon'
    },
    legende: {
      id: 'legende',
      name: 'Légende',
      description: 'Reach Légende level',
      icon: '👑',
      rarity: 'legendary'
    },
    flash: {
      id: 'flash',
      name: 'Flash',
      description: 'Answer 10 consecutive questions in under 3 seconds each',
      icon: '⚡',
      rarity: 'epic'
    },
    sniper: {
      id: 'sniper',
      name: 'Sniper',
      description: 'Get 50 consecutive correct answers',
      icon: '🎯',
      rarity: 'rare'
    },
    boulimique: {
      id: 'boulimique',
      name: 'Boulimique',
      description: 'Answer 500+ questions in total',
      icon: '🤤',
      rarity: 'uncommon'
    },
    bocconi_ready: {
      id: 'bocconi_ready',
      name: 'Bocconi Ready',
      description: 'Achieve 80%+ mastery in all categories',
      icon: '🎓',
      rarity: 'epic'
    },
    millionnaire: {
      id: 'millionnaire',
      name: 'Millionnaire',
      description: 'Earn 1000+ gems total',
      icon: '💸',
      rarity: 'uncommon'
    },
    perfectionniste: {
      id: 'perfectionniste',
      name: 'Perfectionniste',
      description: 'Score 20/20 on an exam',
      icon: '✨',
      rarity: 'epic'
    }
  };

  const MOTIVATIONAL_MESSAGES = {
    morning: [
      'Bon matin! 🌅 Prêt à apprendre?',
      'Que la force financière soit avec toi! 📈',
      'Nouvel jour, nouvelles opportunités! 🌟'
    ],
    afternoon: [
      'Continuons ton apprentissage! 💪',
      'Tu es sur une bonne lancée! 🔥',
      'Chaque question compte! 📚'
    ],
    evening: [
      'Derniers efforts avant la fin de la journée! ⏰',
      'Complète ton quota quotidien! 🎯',
      'Tu peux le faire! 💎'
    ],
    night: [
      'Les hiboux de nuit sont les meilleurs apprenants! 🦉',
      'Repose-toi bien après cet effort! 😴',
      'Excellente soirée d\'étude! ✨'
    ]
  };

  // ============================================================================
  // XP SYSTEM
  // ============================================================================

  /**
   * Calculate which level corresponds to a given XP amount
   * @param {number} xp - Total XP earned
   * @returns {number} Level (1-10)
   */
  function getLevelFromXP(xp) {
    for (let level = 10; level >= 1; level--) {
      if (xp >= LEVEL_CONFIG[level].minXP) {
        return level;
      }
    }
    return 1;
  }

  /**
   * Get comprehensive level information including progress
   * @param {number} xp - Total XP earned
   * @returns {Object} {level, name, minXP, maxXP, currentXP, progressPercent, xpToNextLevel}
   */
  function getLevelInfo(xp) {
    const level = getLevelFromXP(xp);
    const config = LEVEL_CONFIG[level];

    const minXP = config.minXP;
    const maxXP = config.maxXP;
    const currentXP = xp - minXP;
    const xpForLevel = maxXP - minXP;
    const progressPercent = level === 10
      ? 100
      : Math.min(100, Math.round((currentXP / xpForLevel) * 100));

    return {
      level,
      name: config.name,
      minXP,
      maxXP,
      currentXP,
      progressPercent,
      xpToNextLevel: level === 10 ? 0 : Math.max(0, maxXP - xp)
    };
  }

  /**
   * Add XP to profile and handle level-ups
   * @param {Object} currentProfile - User profile object
   * @param {number} amount - XP amount to add
   * @param {string} source - Source of XP (correct_answer, lesson_completed, etc.)
   * @returns {Object} {newXP, newLevel, leveledUp, gemsEarned, oldLevel}
   */
  function addXP(currentProfile, amount, source) {
    if (!currentProfile || typeof amount !== 'number' || amount <= 0) {
      return {
        newXP: currentProfile?.xp || 0,
        newLevel: 1,
        leveledUp: false,
        gemsEarned: 0,
        oldLevel: 1
      };
    }

    const oldXP = currentProfile.xp || 0;
    const oldLevel = getLevelFromXP(oldXP);
    const newXP = oldXP + amount;
    const newLevel = getLevelFromXP(newXP);
    const leveledUp = newLevel > oldLevel;

    // Gems earned on level up
    const gemsEarned = leveledUp ? newLevel * 10 : 0;

    // Update profile
    currentProfile.xp = newXP;
    currentProfile.level = newLevel;
    if (currentProfile.daily_stats) {
      currentProfile.daily_stats.xp_earned = (currentProfile.daily_stats.xp_earned || 0) + amount;
      currentProfile.daily_stats.xp_sources = currentProfile.daily_stats.xp_sources || {};
      currentProfile.daily_stats.xp_sources[source] =
        (currentProfile.daily_stats.xp_sources[source] || 0) + amount;
    }

    return {
      newXP,
      newLevel,
      leveledUp,
      gemsEarned,
      oldLevel
    };
  }

  // ============================================================================
  // GEMS SYSTEM
  // ============================================================================

  /**
   * Add gems to profile
   * @param {Object} currentProfile - User profile object
   * @param {number} amount - Gems to add
   * @param {string} source - Source (daily_chest, badge, streak_bonus, etc.)
   * @returns {number} New gem total
   */
  function addGems(currentProfile, amount, source) {
    if (!currentProfile || typeof amount !== 'number' || amount <= 0) {
      return currentProfile?.gems || 0;
    }

    currentProfile.gems = (currentProfile.gems || 0) + amount;
    currentProfile.total_gems_earned = (currentProfile.total_gems_earned || 0) + amount;

    if (currentProfile.daily_stats) {
      currentProfile.daily_stats.gems_earned =
        (currentProfile.daily_stats.gems_earned || 0) + amount;
    }

    return currentProfile.gems;
  }

  /**
   * Spend gems on an item
   * @param {Object} currentProfile - User profile object
   * @param {number} amount - Gems to spend
   * @param {string} item - Item purchased (streak_freeze, avatar_change, preview_locked)
   * @returns {Object} {success, newGems, error}
   */
  function spendGems(currentProfile, amount, item) {
    if (!currentProfile) {
      return { success: false, newGems: 0, error: 'Invalid profile' };
    }

    const currentGems = currentProfile.gems || 0;

    if (currentGems < amount) {
      return {
        success: false,
        newGems: currentGems,
        error: 'Not enough gems'
      };
    }

    currentProfile.gems = currentGems - amount;
    currentProfile.gems_spent = (currentProfile.gems_spent || 0) + amount;

    // Record purchase
    if (!currentProfile.gem_purchases) {
      currentProfile.gem_purchases = [];
    }
    currentProfile.gem_purchases.push({
      item,
      cost: amount,
      date: new Date().toISOString()
    });

    return { success: true, newGems: currentProfile.gems, error: null };
  }

  /**
   * Open daily chest and award gems
   * @param {Object} profile - User profile object
   * @returns {Object} {gems, isNew, totalGems}
   */
  function openDailyChest(profile) {
    if (!profile) {
      return { gems: 0, isNew: false, totalGems: 0 };
    }

    const today = new Date().toDateString();
    const lastChestDate = profile.last_chest_date;

    if (lastChestDate === today) {
      return {
        gems: 0,
        isNew: false,
        totalGems: profile.gems || 0,
        error: 'Chest already opened today'
      };
    }

    const gems = Math.floor(
      Math.random() * (GEMS_REWARDS.daily_chest_max - GEMS_REWARDS.daily_chest_min + 1)
      + GEMS_REWARDS.daily_chest_min
    );

    profile.last_chest_date = today;
    const newTotal = addGems(profile, gems, 'daily_chest');

    return {
      gems,
      isNew: true,
      totalGems: newTotal
    };
  }

  // ============================================================================
  // STREAK SYSTEM
  // ============================================================================

  /**
   * Check if user has met daily learning goal
   * @param {Object} todayStats - Today's statistics
   * @param {Object} profile - User profile
   * @returns {boolean} True if goal met (≥1 lesson or ≥5 questions)
   */
  function isDailyGoalMet(todayStats, profile) {
    if (!todayStats) return false;

    const lessonsCompleted = (todayStats.lessons_completed || 0) >= 1;
    const questionsAnswered = (todayStats.questions_answered || 0) >= 5;

    return lessonsCompleted || questionsAnswered;
  }

  /**
   * Update user streak based on daily activity
   * Called on app load to check streak status
   * @param {Object} profile - User profile object
   * @returns {Object} {streak, streakBroken, freezeUsed, status}
   */
  function updateStreak(profile) {
    if (!profile) {
      return { streak: 0, streakBroken: false, freezeUsed: false, status: 'error' };
    }

    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const todayTime = today.getTime();

    const lastActivityDate = profile.last_activity_date
      ? new Date(profile.last_activity_date)
      : null;

    if (lastActivityDate) {
      lastActivityDate.setHours(0, 0, 0, 0);
    }

    const lastStreakDate = profile.last_streak_date
      ? new Date(profile.last_streak_date)
      : null;

    if (lastStreakDate) {
      lastStreakDate.setHours(0, 0, 0, 0);
    }

    const oneDayInMs = 24 * 60 * 60 * 1000;
    const daysSinceLastStreak = lastStreakDate
      ? Math.floor((todayTime - lastStreakDate.getTime()) / oneDayInMs)
      : 999;

    let streak = profile.streak || 0;
    let streakBroken = false;
    let freezeUsed = false;

    // Check if streak should be broken
    if (daysSinceLastStreak > 1) {
      // Missed at least one day
      const hasFreeze = (profile.active_streak_freeze || 0) > 0;

      if (hasFreeze) {
        // Use freeze to protect streak
        profile.active_streak_freeze = 0;
        freezeUsed = true;
        // Streak continues, but freeze is consumed
      } else {
        // Streak is broken
        streak = 0;
        streakBroken = true;
        profile.streak = 0;
      }
    }

    // Increment streak if today's goal is met
    const todayStats = profile.daily_stats || {};
    if (isDailyGoalMet(todayStats, profile) && daysSinceLastStreak <= 1) {
      if (daysSinceLastStreak === 1) {
        // Consecutive day activity
        streak += 1;
        profile.streak = streak;
      } else if (daysSinceLastStreak === 0) {
        // Already counted today, no increment
      }
    }

    profile.last_streak_date = today.toISOString();

    return {
      streak,
      streakBroken,
      freezeUsed,
      status: 'updated'
    };
  }

  /**
   * Calculate when streak will expire
   * @param {Object} profile - User profile object
   * @returns {Object} {expiresIn, daysRemaining, message}
   */
  function getStreakExpiryInfo(profile) {
    if (!profile || !profile.last_streak_date) {
      return { expiresIn: 0, daysRemaining: 0, message: 'Aucune streak active' };
    }

    const lastStreakDate = new Date(profile.last_streak_date);
    const tomorrow = new Date();
    tomorrow.setHours(0, 0, 0, 0);
    tomorrow.setDate(tomorrow.getDate() + 1);

    const expiresAtMs = tomorrow.getTime();
    const nowMs = Date.now();
    const millisRemaining = expiresAtMs - nowMs;
    const hoursRemaining = Math.ceil(millisRemaining / (60 * 60 * 1000));

    const daysRemaining = Math.max(0, Math.floor(hoursRemaining / 24));

    let message = '';
    if (hoursRemaining <= 0) {
      message = 'Streak expiré! Recommence aujourd\'hui.';
    } else if (hoursRemaining < 12) {
      message = `Dépêche-toi! ${hoursRemaining}h avant expiration.`;
    } else {
      message = `Tu as ${daysRemaining} jours pour continuer.`;
    }

    return {
      expiresIn: hoursRemaining,
      daysRemaining,
      message,
      expiresAtMs
    };
  }

  // ============================================================================
  // BADGES SYSTEM
  // ============================================================================

  /**
   * Check all badge conditions and return newly earned badges
   * @param {Object} profile - User profile object
   * @param {Object} knowledgeStates - Knowledge base with notion mastery
   * @param {Object} todayStats - Today's statistics
   * @param {Array} allNotions - All notion objects
   * @returns {Array} Array of newly earned badge IDs
   */
  function checkBadges(profile, knowledgeStates, todayStats, allNotions) {
    if (!profile) {
      return [];
    }

    const earnedBadges = profile.earned_badges || [];
    const newlyEarned = [];

    // Helper: Check if badge already earned
    const isBadgeEarned = (badgeId) => earnedBadges.includes(badgeId);

    // Helper: Award badge
    const awardBadge = (badgeId) => {
      if (!isBadgeEarned(badgeId)) {
        earnedBadges.push(badgeId);
        newlyEarned.push(badgeId);
        // Award gems
        addGems(profile, GEMS_REWARDS.badge_unlocked, 'badge_unlocked');
      }
    };

    // Helper: Get category mastery
    const getCategoryMastery = (category) => {
      let totalMastery = 0;
      let count = 0;

      if (allNotions) {
        allNotions.forEach(notion => {
          if (notion.category === category && knowledgeStates[notion.id]) {
            totalMastery += knowledgeStates[notion.id].mastery || 0;
            count++;
          }
        });
      }

      return count > 0 ? (totalMastery / count) : 0;
    };

    // Helper: Check if all notions in category have 80%+ mastery
    const isCategoryMastered = (category) => {
      if (!allNotions) return false;

      const categoryNotions = allNotions.filter(n => n.category === category);
      if (categoryNotions.length === 0) return false;

      return categoryNotions.every(notion => {
        const mastery = knowledgeStates[notion.id]?.mastery || 0;
        return mastery >= 80;
      });
    };

    // 1. Premier Pas - at least 1 lesson completed
    if (!isBadgeEarned('premier_pas') && (profile.total_lessons_completed || 0) >= 1) {
      awardBadge('premier_pas');
    }

    // 2. Enflammé - 7-day streak
    if (!isBadgeEarned('enflamme') && (profile.streak || 0) >= 7) {
      awardBadge('enflamme');
    }

    // 3. Diamant - 30-day streak
    if (!isBadgeEarned('diamant') && (profile.streak || 0) >= 30) {
      awardBadge('diamant');
    }

    // 4. Centenaire - 100-day streak
    if (!isBadgeEarned('centenaire') && (profile.streak || 0) >= 100) {
      awardBadge('centenaire');
    }

    // 5. Chartiste - All B (Analysis) notions 80%+
    if (!isBadgeEarned('chartiste') && isCategoryMastered('B')) {
      awardBadge('chartiste');
    }

    // 6. Banquier - All C (Banking) notions 80%+
    if (!isBadgeEarned('banquier') && isCategoryMastered('C')) {
      awardBadge('banquier');
    }

    // 7. CFO - All F (Finance) notions 80%+
    if (!isBadgeEarned('cfo') && isCategoryMastered('F')) {
      awardBadge('cfo');
    }

    // 8. Régulateur - All E (Regulation) notions 80%+
    if (!isBadgeEarned('regulateur') && isCategoryMastered('E')) {
      awardBadge('regulateur');
    }

    // 9. Shadow Banker - All I (Shadow Banking) notions 80%+
    if (!isBadgeEarned('shadow_banker') && isCategoryMastered('I')) {
      awardBadge('shadow_banker');
    }

    // 10. Quant - All H (Quantitative) notions 80%+
    if (!isBadgeEarned('quant') && isCategoryMastered('H')) {
      awardBadge('quant');
    }

    // 11. Macro Guru - All G (Macroeconomics) notions 80%+
    if (!isBadgeEarned('macro_guru') && isCategoryMastered('G')) {
      awardBadge('macro_guru');
    }

    // 12. Fiscaliste - All D (Taxation) notions 80%+
    if (!isBadgeEarned('fiscaliste') && isCategoryMastered('D')) {
      awardBadge('fiscaliste');
    }

    // 13. Rocket - Level >= 5 (VP)
    if (!isBadgeEarned('rocket') && (profile.level || 1) >= 5) {
      awardBadge('rocket');
    }

    // 14. Légende - Level >= 10
    if (!isBadgeEarned('legende') && (profile.level || 1) >= 10) {
      awardBadge('legende');
    }

    // 15. Flash - 10 consecutive answers < 3s (session-tracked)
    if (!isBadgeEarned('flash') && (profile.flash_session_count || 0) >= 10) {
      awardBadge('flash');
      profile.flash_session_count = 0; // Reset counter
    }

    // 16. Sniper - 50 consecutive correct answers
    if (!isBadgeEarned('sniper') && (profile.consecutive_correct || 0) >= 50) {
      awardBadge('sniper');
      profile.consecutive_correct = 0; // Reset counter
    }

    // 17. Boulimique - 500+ total questions answered
    if (!isBadgeEarned('boulimique') && (profile.total_questions_answered || 0) >= 500) {
      awardBadge('boulimique');
    }

    // 18. Bocconi Ready - All categories average >= 80%
    if (!isBadgeEarned('bocconi_ready') && allNotions && knowledgeStates) {
      const categories = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I'];
      const allMastered = categories.every(cat => {
        const mastery = getCategoryMastery(cat);
        return mastery >= 80;
      });
      if (allMastered) {
        awardBadge('bocconi_ready');
      }
    }

    // 19. Millionnaire - 1000+ total gems earned
    if (!isBadgeEarned('millionnaire') && (profile.total_gems_earned || 0) >= 1000) {
      awardBadge('millionnaire');
    }

    // 20. Perfectionniste - 20/20 on exam
    if (!isBadgeEarned('perfectionniste') && (profile.perfect_exams || 0) > 0) {
      awardBadge('perfectionniste');
    }

    profile.earned_badges = earnedBadges;

    return newlyEarned;
  }

  /**
   * Get badge details with earned status
   * @param {string} badgeId - Badge ID
   * @param {Array} userBadges - Array of earned badge IDs
   * @returns {Object} Badge config with earned status
   */
  function getBadgeStatus(badgeId, userBadges) {
    const badge = BADGE_CONFIG[badgeId];
    if (!badge) {
      return null;
    }

    return {
      ...badge,
      earned: userBadges ? userBadges.includes(badgeId) : false
    };
  }

  /**
   * Get all badges with earned/locked status
   * @param {Array} userBadges - Array of earned badge IDs
   * @returns {Array} All badges with earned status
   */
  function getAllBadgesWithStatus(userBadges) {
    return Object.keys(BADGE_CONFIG).map(badgeId =>
      getBadgeStatus(badgeId, userBadges)
    );
  }

  // ============================================================================
  // DAILY CHALLENGES
  // ============================================================================

  /**
   * Calculate daily challenge availability and status
   * @param {Object} profile - User profile object
   * @returns {Object} {available, attemptedToday, completed, nextChallengeAt, challenge}
   */
  function getDailyChallengeStatus(profile) {
    if (!profile) {
      return { available: false, error: 'Invalid profile' };
    }

    const today = new Date().toDateString();
    const lastChallengeDate = profile.last_daily_challenge_date;
    const challengeCompleted = profile.daily_challenge_completed;

    const available = lastChallengeDate !== today;
    const attemptedToday = lastChallengeDate === today;
    const completed = attemptedToday && challengeCompleted;

    // Next challenge at midnight
    const nextChallenge = new Date();
    nextChallenge.setHours(24, 0, 0, 0);

    return {
      available,
      attemptedToday,
      completed,
      nextChallengeAt: nextChallenge.toISOString(),
      daysCompleted: profile.daily_challenges_completed || 0
    };
  }

  // ============================================================================
  // MOTIVATION & STATS
  // ============================================================================

  /**
   * Get motivational message based on time and stats
   * @param {Object} profile - User profile object
   * @param {Object} todayStats - Today's statistics
   * @returns {string} Motivational message
   */
  function getMotivationalMessage(profile, todayStats) {
    const hour = new Date().getHours();
    let timeOfDay = 'morning';

    if (hour >= 12 && hour < 17) {
      timeOfDay = 'afternoon';
    } else if (hour >= 17 && hour < 21) {
      timeOfDay = 'evening';
    } else if (hour >= 21) {
      timeOfDay = 'night';
    }

    const messages = MOTIVATIONAL_MESSAGES[timeOfDay] || MOTIVATIONAL_MESSAGES.morning;
    const baseMessage = messages[Math.floor(Math.random() * messages.length)];

    // Add streak bonus
    const streak = profile?.streak || 0;
    let bonus = '';
    if (streak >= 30) {
      bonus = ` Streak incroyable: ${streak} jours! 💪`;
    } else if (streak >= 7) {
      bonus = ` Excellente streak: ${streak} jours! 🔥`;
    } else if (streak > 0) {
      bonus = ` Continue ta streak de ${streak} jour(s)! 📈`;
    }

    return baseMessage + bonus;
  }

  /**
   * Get XP breakdown by source for stats display
   * @param {Object} dailyStats - Daily statistics object
   * @returns {Object} Breakdown of XP earned by source
   */
  function getXPBreakdown(dailyStats) {
    if (!dailyStats || !dailyStats.xp_sources) {
      return {
        correct_answer: 0,
        lesson_completed: 0,
        daily_challenge_completed: 0,
        streak_bonus: 0,
        exam_passed: 0,
        marathon: 0,
        total: 0
      };
    }

    const sources = dailyStats.xp_sources;
    return {
      correct_answer: sources.correct_answer || 0,
      lesson_completed: sources.lesson_completed || 0,
      daily_challenge_completed: sources.daily_challenge_completed || 0,
      streak_bonus: sources.streak_bonus || 0,
      exam_passed: sources.exam_passed || 0,
      marathon: sources.marathon || 0,
      total: dailyStats.xp_earned || 0
    };
  }

  // ============================================================================
  // STREAK BONUS XP
  // ============================================================================

  /**
   * Calculate and add streak bonus XP
   * @param {Object} currentProfile - User profile object
   * @param {number} baseXP - Base XP earned
   * @returns {number} Total XP including streak bonus
   */
  function getStreakBonusXP(currentProfile, baseXP) {
    if (!currentProfile || !baseXP) return baseXP || 0;

    const streak = currentProfile.streak || 0;
    const bonus = streak > 0 ? 5 * streak : 0;

    return baseXP + bonus;
  }

  // ============================================================================
  // PUBLIC API
  // ============================================================================

  return {
    // XP System
    addXP,
    getLevelFromXP,
    getLevelInfo,
    getStreakBonusXP,

    // Gems System
    addGems,
    spendGems,
    openDailyChest,

    // Streak System
    updateStreak,
    isDailyGoalMet,
    getStreakExpiryInfo,

    // Badges System
    checkBadges,
    getBadgeStatus,
    getAllBadgesWithStatus,

    // Daily Challenges
    getDailyChallengeStatus,

    // Motivation & Stats
    getMotivationalMessage,
    getXPBreakdown,

    // Constants (for reference)
    LEVEL_CONFIG,
    XP_REWARDS,
    GEMS_REWARDS,
    GEMS_COSTS,
    BADGE_CONFIG
  };
})();
