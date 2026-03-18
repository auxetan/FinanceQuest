/**
 * FinanceQuest UI Module
 * Handles all animations, transitions, micro-interactions, and visual feedback
 */

/**
 * Global UI object exposing all animation and transition functions
 * @namespace UI
 */
window.UI = {
  // Audio context for sound effects
  audioContext: null,
  currentTheme: 'light',
  activeNavTab: null,
  animationFrameIds: new Set(),
  particles: new Map(), // Track active particle systems

  /**
   * Initialize the UI module
   * @function init
   * @returns {void}
   */
  init() {
    this.initAudio();
    this.setupTheme();
    this.setupScrollAnimations('[data-animate]');
    this.setupLazyLoading('img[data-lazy]');
    console.log('UI module initialized');
  },

  // ============ SPLASH SCREEN ============

  /**
   * Show splash screen with animated logo and gold particles
   * Auto-dismisses after 2.5 seconds
   * @function showSplash
   * @returns {Promise<void>} Resolves when splash is hidden
   */
  showSplash() {
    return new Promise((resolve) => {
      const splash = document.createElement('div');
      splash.id = 'splash-screen';
      splash.innerHTML = `
        <div class="splash-content">
          <canvas id="splash-particles" width="400" height="400"></canvas>
          <div class="splash-logo">💰</div>
          <h1>FinanceQuest</h1>
        </div>
      `;
      splash.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 9999;
        animation: fadeIn 0.3s ease-out;
      `;

      document.body.appendChild(splash);

      const canvas = splash.querySelector('#splash-particles');
      this.createParticles(canvas, '#FFD700', 50);

      setTimeout(() => {
        splash.style.animation = 'fadeOut 0.5s ease-out forwards';
        setTimeout(() => {
          splash.remove();
          resolve();
        }, 500);
      }, 2500);
    });
  },

  /**
   * Create particle effect on canvas
   * @function createParticles
   * @param {HTMLCanvasElement} canvas - Target canvas element
   * @param {string} color - Particle color (hex or named color)
   * @param {number} count - Number of particles to create
   * @returns {void}
   */
  createParticles(canvas, color, count) {
    const ctx = canvas.getContext('2d');
    const particles = [];

    // Initialize particles
    for (let i = 0; i < count; i++) {
      particles.push({
        x: canvas.width / 2,
        y: canvas.height / 2,
        vx: (Math.random() - 0.5) * 8,
        vy: (Math.random() - 0.5) * 8 - 2,
        size: Math.random() * 3 + 2,
        opacity: 1,
        life: Math.random() * 0.5 + 0.5,
      });
    }

    let startTime = Date.now();
    const duration = 2000;

    const animate = () => {
      const elapsed = Date.now() - startTime;
      const progress = elapsed / duration;

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.1; // gravity
        p.opacity = Math.max(0, 1 - progress / p.life);

        ctx.fillStyle = this.hexToRgba(color, p.opacity);
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      });

      if (progress < 1) {
        const id = requestAnimationFrame(animate);
        this.animationFrameIds.add(id);
      }
    };

    animate();
  },

  // ============ CONFETTI EFFECT ============

  /**
   * Launch confetti celebration effect
   * Gold and green particles, 3 second duration
   * @function launchConfetti
   * @returns {void}
   */
  launchConfetti() {
    const canvas = document.createElement('canvas');
    canvas.id = 'confetti-canvas';
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    canvas.style.cssText = `
      position: fixed;
      top: 0;
      left: 0;
      pointer-events: none;
      z-index: 5000;
    `;

    document.body.appendChild(canvas);

    const ctx = canvas.getContext('2d');
    const particles = [];

    // Create confetti particles
    for (let i = 0; i < 100; i++) {
      const color = Math.random() > 0.5 ? '#FFD700' : '#4CAF50';
      particles.push({
        x: Math.random() * canvas.width,
        y: -10,
        vx: (Math.random() - 0.5) * 8,
        vy: Math.random() * 5 + 2,
        size: Math.random() * 6 + 3,
        opacity: 1,
        color,
        rotation: Math.random() * Math.PI * 2,
        spin: (Math.random() - 0.5) * 0.2,
      });
    }

    let startTime = Date.now();
    const duration = 3000;

    const animate = () => {
      const elapsed = Date.now() - startTime;
      const progress = elapsed / duration;

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.15; // gravity
        p.opacity = Math.max(0, 1 - progress);
        p.rotation += p.spin;

        ctx.save();
        ctx.globalAlpha = p.opacity;
        ctx.fillStyle = p.color;
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);
        ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size);
        ctx.restore();
      });

      if (progress < 1) {
        const id = requestAnimationFrame(animate);
        this.animationFrameIds.add(id);
      } else {
        canvas.remove();
      }
    };

    animate();
    this.playLevelUp();
  },

  // ============ XP BAR ANIMATION ============

  /**
   * Animate XP bar filling with smooth transition
   * @function animateXPBar
   * @param {number} fromPercent - Starting percentage (0-100)
   * @param {number} toPercent - Ending percentage (0-100)
   * @param {HTMLElement} container - Container element with progress bar
   * @returns {void}
   */
  animateXPBar(fromPercent, toPercent, container) {
    const progressBar = container.querySelector('.xp-progress');
    if (!progressBar) return;

    const start = Date.now();
    const duration = 800;

    const animate = () => {
      const elapsed = Date.now() - start;
      const progress = Math.min(elapsed / duration, 1);
      const easeProgress = this.easeOutCubic(progress);

      const currentPercent = fromPercent + (toPercent - fromPercent) * easeProgress;
      progressBar.style.width = currentPercent + '%';

      // Particle burst at end
      if (progress === 1 && toPercent > fromPercent) {
        const rect = progressBar.getBoundingClientRect();
        this.createParticleBurst(rect.right, rect.top + rect.height / 2, '#FFD700', 10);
      }

      if (progress < 1) {
        const id = requestAnimationFrame(animate);
        this.animationFrameIds.add(id);
      }
    };

    animate();
  },

  /**
   * Create particle burst effect at specified coordinates
   * @function createParticleBurst
   * @param {number} x - X coordinate
   * @param {number} y - Y coordinate
   * @param {string} color - Particle color
   * @param {number} count - Number of particles
   * @returns {void}
   */
  createParticleBurst(x, y, color, count) {
    const canvas = document.createElement('canvas');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    canvas.style.cssText = `
      position: fixed;
      top: 0;
      left: 0;
      pointer-events: none;
      z-index: 2000;
    `;

    document.body.appendChild(canvas);

    const ctx = canvas.getContext('2d');
    const particles = [];

    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count;
      particles.push({
        x,
        y,
        vx: Math.cos(angle) * 5,
        vy: Math.sin(angle) * 5,
        size: Math.random() * 4 + 2,
        opacity: 1,
      });
    }

    let startTime = Date.now();
    const duration = 1000;

    const animate = () => {
      const elapsed = Date.now() - startTime;
      const progress = elapsed / duration;

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.2;
        p.opacity = Math.max(0, 1 - progress);

        ctx.fillStyle = this.hexToRgba(color, p.opacity);
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      });

      if (progress < 1) {
        const id = requestAnimationFrame(animate);
        this.animationFrameIds.add(id);
      } else {
        canvas.remove();
      }
    };

    animate();
  },

  // ============ TOAST NOTIFICATIONS ============

  /**
   * Show toast notification that slides up from bottom
   * Auto-dismisses after specified duration
   * @function showToast
   * @param {string} message - Toast message text
   * @param {string} type - Type: 'success', 'error', 'info', 'xp', 'badge'
   * @param {number} [duration=3000] - Duration in milliseconds
   * @returns {void}
   */
  showToast(message, type = 'info', duration = 3000) {
    const typeConfig = {
      success: { bg: '#4CAF50', icon: '✓' },
      error: { bg: '#F44336', icon: '✕' },
      info: { bg: '#2196F3', icon: 'ℹ' },
      xp: { bg: '#FFD700', icon: '⭐' },
      badge: { bg: '#9C27B0', icon: '🏆' },
    };

    const config = typeConfig[type] || typeConfig.info;

    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `
      <span class="toast-icon">${config.icon}</span>
      <span class="toast-message">${message}</span>
    `;
    toast.style.cssText = `
      position: fixed;
      bottom: 20px;
      left: 50%;
      transform: translateX(-50%) translateY(120px);
      background: ${config.bg};
      color: white;
      padding: 12px 20px;
      border-radius: 8px;
      font-weight: 500;
      display: flex;
      align-items: center;
      gap: 10px;
      z-index: 3000;
      animation: slideUpIn 0.4s ease-out forwards;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
    `;

    document.body.appendChild(toast);

    setTimeout(() => {
      toast.style.animation = 'slideDownOut 0.4s ease-out forwards';
      setTimeout(() => toast.remove(), 400);
    }, duration);

    this.playTap();
  },

  // ============ ACHIEVEMENT POPUP ============

  /**
   * Show achievement unlocked modal with scale animation and glow
   * @function showAchievement
   * @param {Object} badge - Badge object with icon, name_fr, condition_fr
   * @returns {Promise<void>} Resolves when modal is closed
   */
  showAchievement(badge) {
    return new Promise((resolve) => {
      const modal = document.createElement('div');
      modal.className = 'achievement-modal';
      modal.innerHTML = `
        <div class="achievement-modal-content">
          <div class="achievement-badge">${badge.icon}</div>
          <h2 class="achievement-title">${badge.name_fr}</h2>
          <p class="achievement-condition">${badge.condition_fr}</p>
          <button class="btn-achievement-close">Continuer</button>
        </div>
      `;
      modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.5);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 4000;
        animation: fadeIn 0.3s ease-out;
      `;

      document.body.appendChild(modal);

      const content = modal.querySelector('.achievement-modal-content');
      const badge_el = modal.querySelector('.achievement-badge');

      content.style.cssText = `
        background: white;
        border-radius: 16px;
        padding: 30px;
        text-align: center;
        max-width: 300px;
        animation: scaleIn 0.5s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
        box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
      `;

      badge_el.style.cssText = `
        font-size: 80px;
        margin-bottom: 20px;
        display: inline-block;
        animation: pulse 0.6s ease-out;
        text-shadow: 0 0 20px rgba(255, 215, 0, 0.8);
      `;

      const closeBtn = modal.querySelector('.btn-achievement-close');
      closeBtn.style.cssText = `
        margin-top: 20px;
        padding: 10px 30px;
        background: #667eea;
        color: white;
        border: none;
        border-radius: 8px;
        font-weight: 600;
        cursor: pointer;
      `;

      closeBtn.addEventListener('click', () => {
        modal.style.animation = 'fadeOut 0.3s ease-out forwards';
        setTimeout(() => {
          modal.remove();
          resolve();
        }, 300);
      });

      this.launchConfetti();
    });
  },

  // ============ PAGE TRANSITIONS ============

  /**
   * Transition between pages with specified direction
   * @function transitionTo
   * @param {string} newPage - New page ID or selector
   * @param {string} [direction='fade'] - Direction: 'left', 'right', 'up', 'fade'
   * @returns {Promise<void>} Resolves when transition completes
   */
  transitionTo(newPage, direction = 'fade') {
    return new Promise((resolve) => {
      const currentPage = this.getCurrentPage();
      const nextPageEl = document.querySelector(newPage);

      if (!nextPageEl) {
        console.warn(`Page not found: ${newPage}`);
        resolve();
        return;
      }

      // Cancel all ongoing animations
      this.animationFrameIds.forEach(id => cancelAnimationFrame(id));
      this.animationFrameIds.clear();

      const animationMap = {
        left: 'slideOutLeft 0.4s ease-in-out',
        right: 'slideOutRight 0.4s ease-in-out',
        up: 'slideOutUp 0.4s ease-in-out',
        fade: 'fadeOut 0.3s ease-out',
      };

      if (currentPage) {
        currentPage.style.animation = animationMap[direction] || animationMap.fade;
      }

      setTimeout(() => {
        if (currentPage) currentPage.classList.remove('active');
        if (currentPage) currentPage.style.animation = 'none';

        nextPageEl.classList.add('active');

        const slideInMap = {
          left: 'slideInRight 0.4s ease-in-out',
          right: 'slideInLeft 0.4s ease-in-out',
          up: 'slideInDown 0.4s ease-in-out',
          fade: 'fadeIn 0.3s ease-out',
        };

        nextPageEl.style.animation = slideInMap[direction] || slideInMap.fade;

        setTimeout(() => {
          nextPageEl.style.animation = 'none';
          resolve();
        }, 400);
      }, 200);
    });
  },

  /**
   * Get currently active page element
   * @function getCurrentPage
   * @returns {HTMLElement|null} Current page element or null
   */
  getCurrentPage() {
    return document.querySelector('main .page.active') || document.querySelector('main > div:not(.hidden)');
  },

  // ============ SKELETON LOADING ============

  /**
   * Show skeleton loading state
   * @function showSkeleton
   * @param {HTMLElement} container - Container to show skeleton in
   * @param {string} [type='card'] - Skeleton type: 'card', 'list', 'profile', 'lesson'
   * @returns {void}
   */
  showSkeleton(container, type = 'card') {
    const skeletons = {
      card: `
        <div class="skeleton-card">
          <div class="skeleton-image"></div>
          <div class="skeleton-text"></div>
          <div class="skeleton-text" style="width: 80%;"></div>
        </div>
      `,
      list: `
        <div class="skeleton-list">
          <div class="skeleton-item"></div>
          <div class="skeleton-item"></div>
          <div class="skeleton-item"></div>
        </div>
      `,
      profile: `
        <div class="skeleton-profile">
          <div class="skeleton-avatar"></div>
          <div class="skeleton-text" style="width: 60%; margin: 15px 0;"></div>
          <div class="skeleton-text" style="width: 40%;"></div>
        </div>
      `,
      lesson: `
        <div class="skeleton-lesson">
          <div class="skeleton-banner"></div>
          <div class="skeleton-text" style="width: 70%; margin: 20px 0;"></div>
          <div class="skeleton-text" style="width: 100%; height: 100px;"></div>
        </div>
      `,
    };

    container.innerHTML = skeletons[type] || skeletons.card;
    container.classList.add('loading');

    if (!document.getElementById('skeleton-styles')) {
      const style = document.createElement('style');
      style.id = 'skeleton-styles';
      style.textContent = `
        .skeleton-item, .skeleton-text, .skeleton-image, .skeleton-avatar, .skeleton-banner {
          background: linear-gradient(90deg, #e0e0e0 25%, #f0f0f0 50%, #e0e0e0 75%);
          background-size: 200% 100%;
          animation: skeleton-loading 1.5s infinite;
          border-radius: 4px;
        }
        .skeleton-item { height: 60px; margin-bottom: 12px; }
        .skeleton-text { height: 16px; margin-bottom: 10px; }
        .skeleton-image { height: 150px; margin-bottom: 15px; }
        .skeleton-avatar { width: 80px; height: 80px; border-radius: 50%; margin: 0 auto 15px; }
        .skeleton-banner { height: 200px; margin-bottom: 20px; }
        @keyframes skeleton-loading {
          0% { background-position: 200% 0; }
          100% { background-position: -200% 0; }
        }
      `;
      document.head.appendChild(style);
    }
  },

  /**
   * Remove skeleton loading state
   * @function hideSkeleton
   * @param {HTMLElement} container - Container to hide skeleton from
   * @returns {void}
   */
  hideSkeleton(container) {
    container.classList.remove('loading');
    container.innerHTML = '';
  },

  // ============ LEVEL UP ANIMATION ============

  /**
   * Show level up celebration with full screen overlay
   * @function showLevelUp
   * @param {number} oldLevel - Previous level
   * @param {number} newLevel - New level
   * @returns {Promise<void>} Resolves when animation completes
   */
  showLevelUp(oldLevel, newLevel) {
    return new Promise((resolve) => {
      const overlay = document.createElement('div');
      overlay.className = 'level-up-overlay';
      overlay.innerHTML = `
        <div class="level-up-content">
          <p class="level-up-label">LEVEL UP!</p>
          <div class="level-up-numbers">
            <div class="level-old">${oldLevel}</div>
            <div class="level-arrow">→</div>
            <div class="level-new">${newLevel}</div>
          </div>
          <p class="level-up-congrats">Félicitations!</p>
        </div>
      `;
      overlay.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: radial-gradient(circle, rgba(255, 215, 0, 0.4) 0%, rgba(102, 126, 234, 0.6) 100%);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 5500;
        animation: fadeIn 0.3s ease-out;
      `;

      document.body.appendChild(overlay);

      const content = overlay.querySelector('.level-up-content');
      content.style.cssText = `
        text-align: center;
        animation: levelUpScale 0.6s cubic-bezier(0.34, 1.56, 0.64, 1);
      `;

      const label = overlay.querySelector('.level-up-label');
      label.style.cssText = `
        font-size: 24px;
        font-weight: bold;
        color: #FFD700;
        text-shadow: 0 2px 10px rgba(0, 0, 0, 0.3);
        margin-bottom: 10px;
      `;

      const numbers = overlay.querySelector('.level-up-numbers');
      numbers.style.cssText = `
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 20px;
        margin: 20px 0;
      `;

      overlay.querySelectorAll('.level-old, .level-new').forEach((el) => {
        el.style.cssText = `
          font-size: 72px;
          font-weight: bold;
          color: white;
          text-shadow: 0 4px 12px rgba(0, 0, 0, 0.4);
        `;
      });

      overlay.querySelector('.level-arrow').style.cssText = `
        font-size: 40px;
        color: #FFD700;
      `;

      this.launchConfetti();
      this.playLevelUp();

      setTimeout(() => {
        overlay.style.animation = 'fadeOut 0.4s ease-out forwards';
        setTimeout(() => {
          overlay.remove();
          resolve();
        }, 400);
      }, 2500);
    });
  },

  // ============ STREAK ANIMATION ============

  /**
   * Animate streak counter with count up and flame effect
   * @function animateStreak
   * @param {number} count - Target streak count
   * @returns {void}
   */
  animateStreak(count) {
    const streakEl = document.querySelector('.streak-counter');
    if (!streakEl) return;

    const currentCount = parseInt(streakEl.textContent) || 0;
    const start = Date.now();
    const duration = 800;

    const animate = () => {
      const elapsed = Date.now() - start;
      const progress = Math.min(elapsed / duration, 1);
      const easeProgress = this.easeOutCubic(progress);

      const displayCount = Math.round(currentCount + (count - currentCount) * easeProgress);
      streakEl.textContent = displayCount;
      streakEl.style.transform = `scale(${1 + easeProgress * 0.2})`;

      if (progress < 1) {
        const id = requestAnimationFrame(animate);
        this.animationFrameIds.add(id);
      } else {
        streakEl.style.transform = 'scale(1)';
      }
    };

    streakEl.style.color = '#FF6B6B';
    streakEl.textContent = '🔥 ' + count;
    animate();
  },

  // ============ SOUND EFFECTS ============

  /**
   * Initialize Web Audio API context
   * @function initAudio
   * @returns {void}
   */
  initAudio() {
    try {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      this.audioContext = new AudioContext();
    } catch (e) {
      console.warn('Web Audio API not supported');
    }
  },

  /**
   * Play correct answer sound (pleasant ding)
   * Sine wave at C5 note (523.25 Hz), 0.15s duration
   * @function playCorrect
   * @returns {void}
   */
  playCorrect() {
    if (!this.audioContext) return;

    const ctx = this.audioContext;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.type = 'sine';
    osc.frequency.setValueAtTime(523.25, now); // C5
    osc.frequency.exponentialRampToValueAtTime(784, now + 0.15); // G5

    gain.gain.setValueAtTime(0.3, now);
    gain.gain.exponentialRampToValueAtTime(0.01, now + 0.15);

    osc.start(now);
    osc.stop(now + 0.15);
  },

  /**
   * Play incorrect answer sound (soft buzz)
   * Sawtooth wave, low frequency, 0.2s duration
   * @function playIncorrect
   * @returns {void}
   */
  playIncorrect() {
    if (!this.audioContext) return;

    const ctx = this.audioContext;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(200, now);
    osc.frequency.exponentialRampToValueAtTime(100, now + 0.2);

    gain.gain.setValueAtTime(0.2, now);
    gain.gain.exponentialRampToValueAtTime(0.01, now + 0.2);

    osc.start(now);
    osc.stop(now + 0.2);
  },

  /**
   * Play level up fanfare
   * Ascending sequence of notes
   * @function playLevelUp
   * @returns {void}
   */
  playLevelUp() {
    if (!this.audioContext) return;

    const ctx = this.audioContext;
    const now = ctx.currentTime;
    const notes = [523.25, 659.25, 783.99, 1046.5]; // C5, E5, G5, C6

    notes.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.connect(gain);
      gain.connect(ctx.destination);

      const startTime = now + i * 0.1;
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, startTime);

      gain.gain.setValueAtTime(0.2, startTime);
      gain.gain.exponentialRampToValueAtTime(0.01, startTime + 0.15);

      osc.start(startTime);
      osc.stop(startTime + 0.15);
    });
  },

  /**
   * Play XP gain sound
   * Ascending sweep
   * @function playXPGain
   * @returns {void}
   */
  playXPGain() {
    if (!this.audioContext) return;

    const ctx = this.audioContext;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.type = 'sine';
    osc.frequency.setValueAtTime(400, now);
    osc.frequency.exponentialRampToValueAtTime(800, now + 0.3);

    gain.gain.setValueAtTime(0.15, now);
    gain.gain.exponentialRampToValueAtTime(0.01, now + 0.3);

    osc.start(now);
    osc.stop(now + 0.3);
  },

  /**
   * Play click/tap sound
   * Short sine wave beep
   * @function playTap
   * @returns {void}
   */
  playTap() {
    if (!this.audioContext) return;

    const ctx = this.audioContext;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.type = 'sine';
    osc.frequency.setValueAtTime(800, now);

    gain.gain.setValueAtTime(0.1, now);
    gain.gain.exponentialRampToValueAtTime(0.01, now + 0.1);

    osc.start(now);
    osc.stop(now + 0.1);
  },

  // ============ INTERSECTION OBSERVER ============

  /**
   * Set up lazy loading for elements with data-lazy attribute
   * @function setupLazyLoading
   * @param {string} selector - CSS selector for lazy loadable elements
   * @returns {void}
   */
  setupLazyLoading(selector) {
    const images = document.querySelectorAll(selector);

    if (!('IntersectionObserver' in window)) {
      images.forEach(img => {
        if (img.dataset.src) img.src = img.dataset.src;
      });
      return;
    }

    const imageObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const img = entry.target;
          if (img.dataset.src) {
            img.src = img.dataset.src;
            img.classList.add('loaded');
            imageObserver.unobserve(img);
          }
        }
      });
    });

    images.forEach(img => imageObserver.observe(img));
  },

  /**
   * Set up scroll animations for elements with data-animate attribute
   * @function setupScrollAnimations
   * @param {string} selector - CSS selector for animatable elements
   * @returns {void}
   */
  setupScrollAnimations(selector) {
    const elements = document.querySelectorAll(selector);

    if (!('IntersectionObserver' in window)) return;

    const animationObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animated');
          animationObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });

    elements.forEach(el => animationObserver.observe(el));
  },

  // ============ BOTTOM NAV ============

  /**
   * Update bottom navigation active state with animated indicator
   * @function setActiveNav
   * @param {string} tabId - Tab ID to set as active
   * @returns {void}
   */
  setActiveNav(tabId) {
    const tabs = document.querySelectorAll('[data-nav-tab]');
    const indicator = document.querySelector('.nav-indicator');

    tabs.forEach(tab => {
      if (tab.getAttribute('data-nav-tab') === tabId) {
        if (this.activeNavTab) {
          this.animateNavIndicator(this.activeNavTab, tabId);
        }

        tab.classList.add('active');
        this.activeNavTab = tabId;
      } else {
        tab.classList.remove('active');
      }
    });
  },

  /**
   * Animate nav indicator pill sliding between tabs
   * @function animateNavIndicator
   * @param {string} fromTab - From tab ID
   * @param {string} toTab - To tab ID
   * @returns {void}
   */
  animateNavIndicator(fromTab, toTab) {
    const fromEl = document.querySelector(`[data-nav-tab="${fromTab}"]`);
    const toEl = document.querySelector(`[data-nav-tab="${toTab}"]`);
    const indicator = document.querySelector('.nav-indicator');

    if (!fromEl || !toEl || !indicator) return;

    const fromRect = fromEl.getBoundingClientRect();
    const toRect = toEl.getBoundingClientRect();

    const start = Date.now();
    const duration = 300;

    const animate = () => {
      const elapsed = Date.now() - start;
      const progress = Math.min(elapsed / duration, 1);
      const easeProgress = this.easeInOutCubic(progress);

      const left = fromRect.left + (toRect.left - fromRect.left) * easeProgress;
      const width = fromRect.width + (toRect.width - fromRect.width) * easeProgress;

      indicator.style.transform = `translateX(${left}px)`;
      indicator.style.width = width + 'px';

      if (progress < 1) {
        const id = requestAnimationFrame(animate);
        this.animationFrameIds.add(id);
      }
    };

    animate();
  },

  // ============ SKILL TREE ============

  /**
   * Render interactive skill tree SVG
   * @function renderSkillTree
   * @param {HTMLElement} container - Container element
   * @param {Array} notions - Array of notion objects with id, name_fr, prerequisites
   * @param {Object} knowledgeStates - Map of notion_id to knowledge state
   * @returns {void}
   */
  renderSkillTree(container, notions, knowledgeStates) {
    const svg = this.createSVG('svg', {
      viewBox: '0 0 800 600',
      class: 'skill-tree-svg',
      preserveAspectRatio: 'xMidYMid meet',
    });

    // Calculate node positions (simple vertical layout)
    const nodeRadius = 40;
    const nodes = notions.map((notion, i) => {
      const row = Math.floor(i / 4);
      const col = i % 4;
      return {
        ...notion,
        x: 120 + col * 160,
        y: 60 + row * 140,
      };
    });

    // Draw connections
    this.drawConnections(svg, nodes, notions);

    // Draw nodes
    nodes.forEach((node) => {
      const state = knowledgeStates[node.id] || 'locked';
      const isUnlocked = state !== 'locked';

      const g = this.createSVG('g', { class: `skill-node ${state}` });

      // Circle
      const circle = this.createSVG('circle', {
        cx: node.x,
        cy: node.y,
        r: nodeRadius,
        class: `skill-circle ${state}`,
        fill: state === 'locked' ? '#ccc' : state === 'completed' ? '#4CAF50' : '#FFD700',
      });
      g.appendChild(circle);

      // Text
      const text = this.createSVG('text', {
        x: node.x,
        y: node.y,
        'text-anchor': 'middle',
        'dominant-baseline': 'middle',
        class: 'skill-label',
        fill: state === 'locked' ? '#999' : '#fff',
      });
      text.textContent = node.name_fr.substring(0, 3);
      g.appendChild(text);

      // Title on hover
      const title = this.createSVG('title', {});
      title.textContent = node.name_fr;
      g.appendChild(title);

      g.addEventListener('click', () => {
        if (isUnlocked) {
          this.animateNodeUnlock(g);
        }
      });

      svg.appendChild(g);
    });

    container.appendChild(svg);
  },

  /**
   * Draw connection lines between skill nodes
   * @function drawConnections
   * @param {SVGElement} svg - SVG element
   * @param {Array} nodes - Array of node objects with x, y coordinates
   * @param {Array} notions - Array of notion objects with prerequisites
   * @returns {void}
   */
  drawConnections(svg, nodes, notions) {
    const notionMap = new Map(notions.map((n, i) => [n.id, nodes[i]]));

    notions.forEach((notion, i) => {
      const fromNode = nodes[i];
      if (!fromNode) return;

      (notion.prerequisites || []).forEach((prereqId) => {
        const toNode = notionMap.get(prereqId);
        if (!toNode) return;

        const line = this.createSVG('line', {
          x1: fromNode.x,
          y1: fromNode.y,
          x2: toNode.x,
          y2: toNode.y,
          class: 'skill-connection',
          stroke: '#ddd',
          'stroke-width': 2,
          'pointer-events': 'none',
        });

        svg.insertBefore(line, svg.firstChild);
      });
    });
  },

  /**
   * Animate node unlock with pulse effect
   * @function animateNodeUnlock
   * @param {SVGElement} nodeElement - SVG group element of the node
   * @returns {void}
   */
  animateNodeUnlock(nodeElement) {
    const circle = nodeElement.querySelector('.skill-circle');
    if (!circle) return;

    const start = Date.now();
    const duration = 600;

    const animate = () => {
      const elapsed = Date.now() - start;
      const progress = elapsed / duration;

      if (progress < 1) {
        const scale = 1 + Math.sin(progress * Math.PI) * 0.3;
        circle.setAttribute('r', 40 * scale);

        const id = requestAnimationFrame(animate);
        this.animationFrameIds.add(id);
      } else {
        circle.setAttribute('r', 40);
      }
    };

    animate();
  },

  // ============ HEATMAP ============

  /**
   * Render GitHub-style activity heatmap
   * @function renderHeatmap
   * @param {HTMLElement} container - Container element
   * @param {Object} dailyStats - Map of date (YYYY-MM-DD) to count
   * @returns {void}
   */
  renderHeatmap(container, dailyStats) {
    const cellSize = 12;
    const cellPadding = 2;
    const svg = this.createSVG('svg', {
      class: 'activity-heatmap',
      viewBox: `0 0 800 120`,
    });

    const weeks = 52;
    const days = 7;

    let dayIndex = 0;
    const today = new Date();

    for (let week = 0; week < weeks; week++) {
      for (let day = 0; day < days; day++) {
        const x = week * (cellSize + cellPadding);
        const y = day * (cellSize + cellPadding);

        const date = new Date(today);
        date.setDate(date.getDate() - (weeks - week) * 7 - (days - day));
        const dateStr = date.toISOString().split('T')[0];

        const count = dailyStats[dateStr] || 0;
        const intensity = Math.min(count / 5, 1);
        const color = `rgba(76, 175, 80, ${intensity * 0.8 + 0.2})`;

        const rect = this.createSVG('rect', {
          x,
          y,
          width: cellSize,
          height: cellSize,
          rx: 2,
          fill: color,
          stroke: '#eee',
          'stroke-width': 0.5,
        });

        const title = this.createSVG('title', {});
        title.textContent = `${dateStr}: ${count} XP`;
        rect.appendChild(title);

        svg.appendChild(rect);
      }
    }

    container.appendChild(svg);
  },

  // ============ CHARTS ============

  /**
   * Render weekly XP chart using Chart.js
   * @function renderWeeklyChart
   * @param {HTMLElement} container - Container element
   * @param {Array} dailyStats - Array of {day, xp} objects
   * @returns {void}
   */
  renderWeeklyChart(container, dailyStats) {
    const canvas = document.createElement('canvas');
    canvas.id = 'weekly-chart';
    container.appendChild(canvas);

    // Check if Chart.js is available
    if (typeof Chart === 'undefined') {
      console.warn('Chart.js not loaded');
      return;
    }

    const labels = dailyStats.map(d => d.day);
    const data = dailyStats.map(d => d.xp || 0);

    new Chart(canvas, {
      type: 'line',
      data: {
        labels,
        datasets: [
          {
            label: 'XP Gagné',
            data,
            borderColor: '#FFD700',
            backgroundColor: 'rgba(255, 215, 0, 0.1)',
            borderWidth: 2,
            fill: true,
            tension: 0.4,
            pointBackgroundColor: '#FFD700',
            pointRadius: 5,
            pointHoverRadius: 7,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: true,
        plugins: {
          legend: { display: false },
        },
        scales: {
          y: {
            beginAtZero: true,
            grid: { color: 'rgba(0, 0, 0, 0.05)' },
          },
          x: {
            grid: { display: false },
          },
        },
      },
    });
  },

  /**
   * Render category mastery chart
   * @function renderMasteryChart
   * @param {HTMLElement} container - Container element
   * @param {Object} knowledgeStates - Map of notion_id to {mastery_percent}
   * @returns {void}
   */
  renderMasteryChart(container, knowledgeStates) {
    const canvas = document.createElement('canvas');
    canvas.id = 'mastery-chart';
    container.appendChild(canvas);

    if (typeof Chart === 'undefined') {
      console.warn('Chart.js not loaded');
      return;
    }

    const categories = Object.entries(knowledgeStates).map(([id, state]) => ({
      label: id.substring(0, 15),
      mastery: state.mastery_percent || 0,
    }));

    new Chart(canvas, {
      type: 'radar',
      data: {
        labels: categories.map(c => c.label),
        datasets: [
          {
            label: 'Maîtrise',
            data: categories.map(c => c.mastery),
            borderColor: '#667eea',
            backgroundColor: 'rgba(102, 126, 234, 0.2)',
            borderWidth: 2,
            pointBackgroundColor: '#667eea',
            pointRadius: 4,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: true,
        plugins: {
          legend: { display: true },
        },
        scales: {
          r: {
            beginAtZero: true,
            max: 100,
          },
        },
      },
    });
  },

  // ============ HAPTIC FEEDBACK ============

  /**
   * Trigger haptic feedback if available
   * @function haptic
   * @param {string} [type='light'] - Type: 'light', 'medium', 'heavy'
   * @returns {void}
   */
  haptic(type = 'light') {
    if (!navigator.vibrate) return;

    const patterns = {
      light: 10,
      medium: 30,
      heavy: 50,
    };

    navigator.vibrate(patterns[type] || patterns.light);
  },

  // ============ THEME ============

  /**
   * Setup theme (load from localStorage)
   * @function setupTheme
   * @returns {void}
   */
  setupTheme() {
    const saved = localStorage.getItem('theme') || 'light';
    this.setTheme(saved);
  },

  /**
   * Toggle between dark and light theme
   * @function toggleTheme
   * @returns {string} New theme name
   */
  toggleTheme() {
    const newTheme = this.currentTheme === 'light' ? 'dark' : 'light';
    this.setTheme(newTheme);
    return newTheme;
  },

  /**
   * Set theme
   * @function setTheme
   * @param {string} theme - Theme name: 'light' or 'dark'
   * @returns {void}
   */
  setTheme(theme) {
    this.currentTheme = theme;
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);

    if (theme === 'dark') {
      document.documentElement.style.colorScheme = 'dark';
    } else {
      document.documentElement.style.colorScheme = 'light';
    }
  },

  /**
   * Get current theme
   * @function getTheme
   * @returns {string} Current theme name
   */
  getTheme() {
    return this.currentTheme;
  },

  // ============ HELPERS ============

  /**
   * Create SVG element with attributes
   * @function createSVG
   * @param {string} tag - SVG tag name
   * @param {Object} attrs - Attributes object
   * @returns {SVGElement} SVG element
   */
  createSVG(tag, attrs = {}) {
    const el = document.createElementNS('http://www.w3.org/2000/svg', tag);
    Object.entries(attrs).forEach(([key, value]) => {
      el.setAttribute(key, value);
    });
    return el;
  },

  /**
   * Animate number counting up
   * @function animateNumber
   * @param {HTMLElement} element - Target element
   * @param {number} from - Starting number
   * @param {number} to - Ending number
   * @param {number} [duration=800] - Duration in milliseconds
   * @returns {void}
   */
  animateNumber(element, from, to, duration = 800) {
    const start = Date.now();

    const animate = () => {
      const elapsed = Date.now() - start;
      const progress = Math.min(elapsed / duration, 1);
      const easeProgress = this.easeOutCubic(progress);

      const current = from + (to - from) * easeProgress;
      element.textContent = Math.round(current).toLocaleString('fr-FR');

      if (progress < 1) {
        const id = requestAnimationFrame(animate);
        this.animationFrameIds.add(id);
      }
    };

    animate();
  },

  /**
   * Debounce function
   * @function debounce
   * @param {Function} fn - Function to debounce
   * @param {number} ms - Delay in milliseconds
   * @returns {Function} Debounced function
   */
  debounce(fn, ms) {
    let timeout;
    return function (...args) {
      clearTimeout(timeout);
      timeout = setTimeout(() => fn.apply(this, args), ms);
    };
  },

  /**
   * Format large numbers with K, M notation
   * @function formatNumber
   * @param {number} n - Number to format
   * @returns {string} Formatted number string
   */
  formatNumber(n) {
    if (n >= 1000000) return (n / 1000000).toFixed(1) + 'M';
    if (n >= 1000) return (n / 1000).toFixed(1) + 'k';
    return n.toString();
  },

  /**
   * Get relative time string in French
   * @function relativeTime
   * @param {Date} date - Date to format
   * @returns {string} Relative time string (e.g., "il y a 2h")
   */
  relativeTime(date) {
    const now = new Date();
    const seconds = Math.floor((now - date) / 1000);

    if (seconds < 60) return 'à l\'instant';
    if (seconds < 3600) return `il y a ${Math.floor(seconds / 60)}m`;
    if (seconds < 86400) return `il y a ${Math.floor(seconds / 3600)}h`;
    if (seconds < 604800) return `il y a ${Math.floor(seconds / 86400)}j`;
    return `il y a ${Math.floor(seconds / 604800)}w`;
  },

  /**
   * Create DOM element with classes and attributes
   * @function el
   * @param {string} tag - HTML tag name
   * @param {string} [classes=''] - Space-separated class names
   * @param {Object} [attrs={}] - Attributes object
   * @param {string|Array} [children=''] - Children (string or array of elements)
   * @returns {HTMLElement} Created element
   */
  el(tag, classes = '', attrs = {}, children = '') {
    const element = document.createElement(tag);

    if (classes) {
      element.className = classes;
    }

    Object.entries(attrs).forEach(([key, value]) => {
      if (key === 'data') {
        Object.entries(value).forEach(([dataKey, dataValue]) => {
          element.dataset[dataKey] = dataValue;
        });
      } else {
        element.setAttribute(key, value);
      }
    });

    if (typeof children === 'string') {
      element.innerHTML = children;
    } else if (Array.isArray(children)) {
      children.forEach(child => {
        if (child) element.appendChild(child);
      });
    }

    return element;
  },

  // ============ EASING FUNCTIONS ============

  /**
   * Ease out cubic easing function
   * @function easeOutCubic
   * @param {number} t - Progress (0-1)
   * @returns {number} Eased progress
   */
  easeOutCubic(t) {
    return 1 - Math.pow(1 - t, 3);
  },

  /**
   * Ease in out cubic easing function
   * @function easeInOutCubic
   * @param {number} t - Progress (0-1)
   * @returns {number} Eased progress
   */
  easeInOutCubic(t) {
    return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  },

  /**
   * Convert hex color to rgba string
   * @function hexToRgba
   * @param {string} hex - Hex color code
   * @param {number} alpha - Alpha value (0-1)
   * @returns {string} RGBA color string
   */
  hexToRgba(hex, alpha = 1) {
    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);
    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
  },
};

// Add CSS animations if not already present
if (!document.getElementById('ui-animations')) {
  const style = document.createElement('style');
  style.id = 'ui-animations';
  style.textContent = `
    @keyframes fadeIn {
      from { opacity: 0; }
      to { opacity: 1; }
    }
    @keyframes fadeOut {
      from { opacity: 1; }
      to { opacity: 0; }
    }
    @keyframes slideInLeft {
      from { transform: translateX(-100%); opacity: 0; }
      to { transform: translateX(0); opacity: 1; }
    }
    @keyframes slideInRight {
      from { transform: translateX(100%); opacity: 0; }
      to { transform: translateX(0); opacity: 1; }
    }
    @keyframes slideInDown {
      from { transform: translateY(-100%); opacity: 0; }
      to { transform: translateY(0); opacity: 1; }
    }
    @keyframes slideOutLeft {
      from { transform: translateX(0); opacity: 1; }
      to { transform: translateX(-100%); opacity: 0; }
    }
    @keyframes slideOutRight {
      from { transform: translateX(0); opacity: 1; }
      to { transform: translateX(100%); opacity: 0; }
    }
    @keyframes slideOutUp {
      from { transform: translateY(0); opacity: 1; }
      to { transform: translateY(-100%); opacity: 0; }
    }
    @keyframes slideUpIn {
      from { transform: translateY(120px); opacity: 0; }
      to { transform: translateY(0); opacity: 1; }
    }
    @keyframes slideDownOut {
      from { transform: translateY(0); opacity: 1; }
      to { transform: translateY(120px); opacity: 0; }
    }
    @keyframes scaleIn {
      from { transform: scale(0); opacity: 0; }
      to { transform: scale(1); opacity: 1; }
    }
    @keyframes pulse {
      0%, 100% { transform: scale(1); }
      50% { transform: scale(1.1); }
    }
    @keyframes levelUpScale {
      from { transform: scale(0.5); opacity: 0; }
      to { transform: scale(1); opacity: 1; }
    }
  `;
  document.head.appendChild(style);
}

// Initialize on DOM ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => {
    window.UI.init();
  });
} else {
  window.UI.init();
}
