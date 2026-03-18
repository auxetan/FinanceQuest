/**
 * FinanceQuest Authentication System
 * Handles login, signup, magic links, and onboarding flow
 */

window.Auth = {
  /**
   * Initialize auth UI and check if user is logged in
   */
  async init() {
    const { data: { session } } = await window.DB.supabase.auth.getSession();
    if (session) {
      window.Auth.onAuthChange('SIGNED_IN', session);
    } else {
      window.Auth.showLoginScreen();
    }
  },

  /**
   * Show the main login/signup screen with animated background
   */
  showLoginScreen() {
    const root = document.getElementById('app');
    root.innerHTML = `
      <div class="auth-container">
        <canvas id="particles-canvas"></canvas>
        <div class="auth-content">
          <div class="auth-header">
            <div class="logo">💰</div>
            <h1>FinanceQuest</h1>
            <p class="slogan">Devenez expert en finance, une leçon à la fois</p>
          </div>

          <div class="auth-options">
            <button class="btn-primary" id="btn-email-login">
              <span>📧</span> Email & Mot de passe
            </button>
            <button class="btn-secondary" id="btn-magic-link">
              <span>✨</span> Magic Link
            </button>
          </div>

          <div class="auth-footer">
            <p>Pas encore de compte? <a href="#" id="toggle-signup">S'inscrire</a></p>
          </div>
        </div>
      </div>
    `;

    // Render animated particles background
    window.Auth.renderParticlesBackground(document.getElementById('particles-canvas'));

    // Event listeners
    document.getElementById('btn-email-login').addEventListener('click', () => {
      window.Auth.showEmailForm(false);
    });

    document.getElementById('btn-magic-link').addEventListener('click', () => {
      window.Auth.showMagicLinkForm();
    });

    document.getElementById('toggle-signup').addEventListener('click', (e) => {
      e.preventDefault();
      window.Auth.showEmailForm(true);
    });
  },

  /**
   * Show email/password form for login or signup
   * @param {boolean} isSignUp - True for signup, false for login
   */
  showEmailForm(isSignUp) {
    const root = document.getElementById('app');
    root.innerHTML = `
      <div class="auth-container">
        <canvas id="particles-canvas"></canvas>
        <div class="auth-content auth-form">
          <button class="btn-back" id="btn-back">←</button>

          <div class="auth-header">
            <div class="logo">💰</div>
            <h1>${isSignUp ? 'Créer un compte' : 'Se connecter'}</h1>
          </div>

          <form id="email-form" class="form-group">
            <div class="form-field">
              <label for="email">Email</label>
              <input
                type="email"
                id="email"
                placeholder="vous@exemple.com"
                required
              />
            </div>

            <div class="form-field">
              <label for="password">Mot de passe</label>
              <input
                type="password"
                id="password"
                placeholder="••••••••"
                required
                minlength="6"
              />
            </div>

            ${isSignUp ? `
              <div class="form-field">
                <label for="password-confirm">Confirmer le mot de passe</label>
                <input
                  type="password"
                  id="password-confirm"
                  placeholder="••••••••"
                  required
                  minlength="6"
                />
              </div>
            ` : ''}

            <button type="submit" class="btn-primary btn-full">
              ${isSignUp ? 'S\'inscrire' : 'Se connecter'}
            </button>
          </form>

          <div class="auth-footer">
            ${!isSignUp ? `
              <a href="#" id="btn-forgot-password">Mot de passe oublié?</a>
            ` : ''}
          </div>
        </div>
      </div>
    `;

    window.Auth.renderParticlesBackground(document.getElementById('particles-canvas'));

    // Back button
    document.getElementById('btn-back').addEventListener('click', () => {
      window.Auth.showLoginScreen();
    });

    // Form submission
    document.getElementById('email-form').addEventListener('submit', async (e) => {
      e.preventDefault();
      const email = document.getElementById('email').value.trim();
      const password = document.getElementById('password').value;

      if (isSignUp) {
        const passwordConfirm = document.getElementById('password-confirm').value;
        if (password !== passwordConfirm) {
          window.UI.showToast('Les mots de passe ne correspondent pas', 'error');
          return;
        }
        await window.Auth.handleEmailSignUp(email, password);
      } else {
        await window.Auth.handleEmailSignIn(email, password);
      }
    });

    // Forgot password link
    if (!isSignUp) {
      const forgotBtn = document.getElementById('btn-forgot-password');
      if (forgotBtn) {
        forgotBtn.addEventListener('click', (e) => {
          e.preventDefault();
          window.Auth.showPasswordReset();
        });
      }
    }
  },

  /**
   * Show magic link form
   */
  showMagicLinkForm() {
    const root = document.getElementById('app');
    root.innerHTML = `
      <div class="auth-container">
        <canvas id="particles-canvas"></canvas>
        <div class="auth-content auth-form">
          <button class="btn-back" id="btn-back">←</button>

          <div class="auth-header">
            <div class="logo">✨</div>
            <h1>Magic Link</h1>
            <p class="description">Recevez un lien de connexion par email</p>
          </div>

          <form id="magic-link-form" class="form-group">
            <div class="form-field">
              <label for="email">Votre email</label>
              <input
                type="email"
                id="email"
                placeholder="vous@exemple.com"
                required
              />
            </div>

            <button type="submit" class="btn-primary btn-full">
              Envoyer le lien
            </button>
          </form>

          <div class="auth-message" id="magic-link-message"></div>
        </div>
      </div>
    `;

    window.Auth.renderParticlesBackground(document.getElementById('particles-canvas'));

    document.getElementById('btn-back').addEventListener('click', () => {
      window.Auth.showLoginScreen();
    });

    document.getElementById('magic-link-form').addEventListener('submit', async (e) => {
      e.preventDefault();
      const email = document.getElementById('email').value.trim();
      await window.Auth.handleMagicLink(email);
    });
  },

  /**
   * Handle email sign in
   * @param {string} email
   * @param {string} password
   */
  async handleEmailSignIn(email, password) {
    try {
      window.UI.showToast('Connexion...', 'loading');

      const { data, error } = await window.DB.supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error) throw error;

      window.UI.showToast('Bienvenue!', 'success');
      // Auth change will be handled by listener
    } catch (error) {
      console.error('Sign in error:', error);
      window.UI.showToast(error.message || 'Erreur de connexion', 'error');
    }
  },

  /**
   * Handle email sign up
   * @param {string} email
   * @param {string} password
   */
  async handleEmailSignUp(email, password) {
    try {
      window.UI.showToast('Création du compte...', 'loading');

      const { data, error } = await window.DB.supabase.auth.signUp({
        email,
        password,
        options: {
          emailRedirectTo: `${window.location.origin}`,
        },
      });

      if (error) throw error;

      window.UI.showToast('Compte créé! Vérifiez votre email.', 'success');
      setTimeout(() => {
        window.Auth.showLoginScreen();
      }, 2000);
    } catch (error) {
      console.error('Sign up error:', error);
      window.UI.showToast(error.message || 'Erreur d\'inscription', 'error');
    }
  },

  /**
   * Handle magic link
   * @param {string} email
   */
  async handleMagicLink(email) {
    try {
      window.UI.showToast('Envoi du lien...', 'loading');

      const { error } = await window.DB.supabase.auth.signInWithOtp({
        email,
        options: {
          emailRedirectTo: `${window.location.origin}`,
        },
      });

      if (error) throw error;

      const messageEl = document.getElementById('magic-link-message');
      messageEl.innerHTML = `
        <p class="success-message">
          ✓ Lien envoyé à <strong>${email}</strong><br>
          Vérifiez votre email et cliquez sur le lien.
        </p>
      `;
      window.UI.showToast('Lien envoyé!', 'success');
    } catch (error) {
      console.error('Magic link error:', error);
      window.UI.showToast(error.message || 'Erreur d\'envoi', 'error');
    }
  },

  /**
   * Show password reset flow
   */
  showPasswordReset() {
    const root = document.getElementById('app');
    root.innerHTML = `
      <div class="auth-container">
        <canvas id="particles-canvas"></canvas>
        <div class="auth-content auth-form">
          <button class="btn-back" id="btn-back">←</button>

          <div class="auth-header">
            <div class="logo">🔑</div>
            <h1>Réinitialiser le mot de passe</h1>
          </div>

          <form id="reset-form" class="form-group">
            <div class="form-field">
              <label for="email">Email</label>
              <input
                type="email"
                id="email"
                placeholder="vous@exemple.com"
                required
              />
            </div>

            <button type="submit" class="btn-primary btn-full">
              Envoyer le lien de réinitialisation
            </button>
          </form>

          <div class="auth-message" id="reset-message"></div>
        </div>
      </div>
    `;

    window.Auth.renderParticlesBackground(document.getElementById('particles-canvas'));

    document.getElementById('btn-back').addEventListener('click', () => {
      window.Auth.showEmailForm(false);
    });

    document.getElementById('reset-form').addEventListener('submit', async (e) => {
      e.preventDefault();
      const email = document.getElementById('email').value.trim();

      try {
        window.UI.showToast('Envoi du lien...', 'loading');

        const { error } = await window.DB.supabase.auth.resetPasswordForEmail(email, {
          redirectTo: `${window.location.origin}/#reset-password`,
        });

        if (error) throw error;

        const messageEl = document.getElementById('reset-message');
        messageEl.innerHTML = `
          <p class="success-message">
            ✓ Lien envoyé à <strong>${email}</strong>
          </p>
        `;
        window.UI.showToast('Lien de réinitialisation envoyé!', 'success');
      } catch (error) {
        console.error('Reset error:', error);
        window.UI.showToast(error.message || 'Erreur', 'error');
      }
    });
  },

  /**
   * Show onboarding flow for new users
   */
  showOnboarding() {
    const slides = [
      {
        type: 'welcome',
        title: 'Bienvenue dans FinanceQuest!',
        subtitle: 'Votre aventure vers la maîtrise financière commence maintenant',
        emoji: '🚀',
      },
      {
        type: 'goal',
        title: 'Quel est votre objectif?',
        subtitle: 'Cela nous aidera à personnaliser votre parcours',
        options: [
          { id: 'basics', label: 'Comprendre les bases', emoji: '📚' },
          { id: 'studies', label: 'Préparer mes études', emoji: '🎓' },
          { id: 'trader', label: 'Devenir trader', emoji: '📈' },
        ],
      },
      {
        type: 'time',
        title: 'Combien de temps par jour?',
        subtitle: 'Choisissez un objectif réaliste',
        options: [
          { id: '5', label: '5 min', emoji: '⏱️' },
          { id: '10', label: '10 min', emoji: '⏱️' },
          { id: '15', label: '15 min', emoji: '⏱️' },
          { id: '20', label: '20 min', emoji: '⏱️' },
        ],
      },
      {
        type: 'test',
        title: 'Test de positionnement rapide',
        subtitle: 'Nous évaluerons votre niveau actuel (5 questions)',
        emoji: '🧪',
      },
      {
        type: 'ready',
        title: 'C\'est parti!',
        subtitle: 'Vous êtes prêt à commencer votre aventure financière',
        emoji: '🎉',
      },
    ];

    let currentSlide = 0;
    let onboardingData = {};

    const renderSlide = () => {
      const slide = slides[currentSlide];
      const root = document.getElementById('app');

      const progressBar = `
        <div class="onboarding-progress">
          <div class="progress-bar" style="width: ${((currentSlide + 1) / slides.length) * 100}%"></div>
        </div>
      `;

      let content = '';

      if (slide.type === 'welcome') {
        content = `
          ${progressBar}
          <div class="onboarding-slide">
            <div class="slide-emoji">${slide.emoji}</div>
            <h1>${slide.title}</h1>
            <p>${slide.subtitle}</p>
            <button class="btn-primary btn-full" id="btn-next">Commencer</button>
          </div>
        `;
      } else if (slide.type === 'goal') {
        content = `
          ${progressBar}
          <div class="onboarding-slide">
            <h1>${slide.title}</h1>
            <p>${slide.subtitle}</p>
            <div class="options-grid">
              ${slide.options.map(opt => `
                <button class="option-card" data-value="${opt.id}">
                  <div class="option-emoji">${opt.emoji}</div>
                  <div class="option-label">${opt.label}</div>
                </button>
              `).join('')}
            </div>
            <div class="onboarding-nav">
              <button class="btn-secondary" id="btn-prev">← Retour</button>
              <button class="btn-primary" id="btn-next" disabled>Suivant →</button>
            </div>
          </div>
        `;
      } else if (slide.type === 'time') {
        content = `
          ${progressBar}
          <div class="onboarding-slide">
            <h1>${slide.title}</h1>
            <p>${slide.subtitle}</p>
            <div class="time-options">
              ${slide.options.map(opt => `
                <button class="time-option" data-value="${opt.id}">
                  <div class="option-emoji">${opt.emoji}</div>
                  <div class="option-label">${opt.label}</div>
                </button>
              `).join('')}
            </div>
            <div class="onboarding-nav">
              <button class="btn-secondary" id="btn-prev">← Retour</button>
              <button class="btn-primary" id="btn-next" disabled>Suivant →</button>
            </div>
          </div>
        `;
      } else if (slide.type === 'test') {
        content = `
          ${progressBar}
          <div class="onboarding-slide">
            <div class="slide-emoji">${slide.emoji}</div>
            <h1>${slide.title}</h1>
            <p>${slide.subtitle}</p>
            <div class="onboarding-nav">
              <button class="btn-secondary" id="btn-prev">← Retour</button>
              <button class="btn-primary" id="btn-next">Commencer le test →</button>
            </div>
          </div>
        `;
      } else if (slide.type === 'ready') {
        content = `
          ${progressBar}
          <div class="onboarding-slide">
            <div class="slide-emoji">${slide.emoji}</div>
            <h1>${slide.title}</h1>
            <p>${slide.subtitle}</p>
            <button class="btn-primary btn-full" id="btn-finish">Accéder à FinanceQuest</button>
          </div>
        `;
      }

      root.innerHTML = content;

      // Event listeners for current slide
      const nextBtn = document.getElementById('btn-next');
      const prevBtn = document.getElementById('btn-prev');
      const finishBtn = document.getElementById('btn-finish');

      if (slide.type === 'goal' || slide.type === 'time') {
        const options = document.querySelectorAll('.option-card, .time-option');
        options.forEach(opt => {
          opt.addEventListener('click', () => {
            options.forEach(o => o.classList.remove('selected'));
            opt.classList.add('selected');
            if (slide.type === 'goal') {
              onboardingData.goal = opt.dataset.value;
            } else {
              onboardingData.dailyMinutes = parseInt(opt.dataset.value);
            }
            nextBtn.disabled = false;
          });
        });
      }

      if (nextBtn) {
        nextBtn.addEventListener('click', () => {
          if (slide.type === 'test') {
            window.Auth.runPlacementTest(onboardingData, (results) => {
              onboardingData.placementResults = results;
              currentSlide++;
              renderSlide();
            });
          } else {
            currentSlide++;
            renderSlide();
          }
        });
      }

      if (prevBtn) {
        prevBtn.addEventListener('click', () => {
          currentSlide--;
          renderSlide();
        });
      }

      if (finishBtn) {
        finishBtn.addEventListener('click', () => {
          window.Auth.completeOnboarding(
            onboardingData.goal,
            onboardingData.dailyMinutes,
            onboardingData.placementResults
          );
        });
      }
    };

    renderSlide();
  },

  /**
   * Run placement test during onboarding
   * @param {object} onboardingData - Onboarding state
   * @param {function} callback - Called with results when test is complete
   */
  runPlacementTest(onboardingData, callback) {
    const questions = [
      {
        q: 'Qu\'est-ce qu\'une action?',
        options: [
          'Une part de propriété dans une entreprise',
          'Un type de prêt bancaire',
          'Un type d\'assurance',
        ],
        correct: 0,
      },
      {
        q: 'Que signifie ROI?',
        options: [
          'Return on Insurance',
          'Return on Investment',
          'Rate of Interest',
        ],
        correct: 1,
      },
      {
        q: 'Quel est le rôle principal d\'une banque centrale?',
        options: [
          'Vendre des actions aux particuliers',
          'Réguler la monnaie et la politique monétaire',
          'Prêter de l\'argent uniquement aux entreprises',
        ],
        correct: 1,
      },
      {
        q: 'Qu\'est-ce que la diversification?',
        options: [
          'Investir dans un seul secteur',
          'Répartir les investissements sur différents actifs',
          'Vendre toutes ses actions',
        ],
        correct: 1,
      },
      {
        q: 'Quel est un avantage de la capitalisation composée?',
        options: [
          'Aucun avantage',
          'Les intérêts gagnent des intérêts',
          'Réduction des impôts',
        ],
        correct: 1,
      },
    ];

    let currentQuestion = 0;
    let score = 0;

    const renderQuestion = () => {
      const q = questions[currentQuestion];
      const root = document.getElementById('app');

      root.innerHTML = `
        <div class="test-container">
          <div class="test-progress">Question ${currentQuestion + 1} / ${questions.length}</div>
          <div class="test-question">
            <h2>${q.q}</h2>
            <div class="test-options">
              ${q.options.map((opt, idx) => `
                <button class="test-option" data-index="${idx}">
                  ${opt}
                </button>
              `).join('')}
            </div>
          </div>
        </div>
      `;

      const options = document.querySelectorAll('.test-option');
      options.forEach(opt => {
        opt.addEventListener('click', () => {
          const idx = parseInt(opt.dataset.index);
          if (idx === q.correct) {
            score++;
            opt.classList.add('correct');
          } else {
            opt.classList.add('incorrect');
            options[q.correct].classList.add('correct');
          }

          setTimeout(() => {
            currentQuestion++;
            if (currentQuestion < questions.length) {
              renderQuestion();
            } else {
              callback({
                score,
                total: questions.length,
                percentage: Math.round((score / questions.length) * 100),
              });
            }
          }, 1000);
        });
      });
    };

    renderQuestion();
  },

  /**
   * Complete onboarding and save preferences
   * @param {string} goal - Learning goal
   * @param {number} dailyMinutes - Daily learning time
   * @param {object} placementResults - Placement test results
   */
  async completeOnboarding(goal, dailyMinutes, placementResults) {
    try {
      const { data: { user } } = await window.DB.supabase.auth.getUser();

      if (!user) throw new Error('User not found');

      const { error } = await window.DB.supabase
        .from('profiles')
        .update({
          learning_goal: goal,
          daily_minutes_goal: dailyMinutes,
          placement_test_score: placementResults.score,
          onboarding_completed: true,
        })
        .eq('id', user.id);

      if (error) throw error;

      window.UI.showToast('Profil mis à jour!', 'success');
      window.App.init();
    } catch (error) {
      console.error('Onboarding completion error:', error);
      window.UI.showToast(error.message || 'Erreur', 'error');
    }
  },

  /**
   * Check if user is authenticated
   * @returns {boolean}
   */
  async isAuthenticated() {
    const { data: { session } } = await window.DB.supabase.auth.getSession();
    return !!session;
  },

  /**
   * Handle auth state changes
   * @param {string} event - Event type (SIGNED_IN, SIGNED_OUT, etc.)
   * @param {object} session - Auth session
   */
  async onAuthChange(event, session) {
    if (event === 'SIGNED_IN' && session) {
      // Fetch user profile
      const { data: profile } = await window.DB.supabase
        .from('profiles')
        .select('*')
        .eq('id', session.user.id)
        .single();

      if (profile && !profile.onboarding_completed) {
        window.Auth.showOnboarding();
      } else {
        window.App.init();
      }
    } else if (event === 'SIGNED_OUT') {
      window.Auth.showLoginScreen();
    }
  },

  /**
   * Render animated floating particles background
   * @param {HTMLCanvasElement} canvas
   */
  renderParticlesBackground(canvas) {
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    const symbols = ['%', '$', '€', '₿', '↗'];
    const particles = [];

    // Resize canvas to window size
    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Create particles
    for (let i = 0; i < 15; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        symbol: symbols[Math.floor(Math.random() * symbols.length)],
        speedX: (Math.random() - 0.5) * 0.5,
        speedY: (Math.random() - 0.5) * 0.5,
        opacity: Math.random() * 0.3 + 0.1,
        size: Math.random() * 30 + 20,
      });
    }

    // Animation loop
    const animate = () => {
      ctx.fillStyle = 'rgba(15, 23, 42, 0.02)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      particles.forEach(particle => {
        particle.x += particle.speedX;
        particle.y += particle.speedY;

        // Wrap around edges
        if (particle.x > canvas.width) particle.x = 0;
        if (particle.x < 0) particle.x = canvas.width;
        if (particle.y > canvas.height) particle.y = 0;
        if (particle.y < 0) particle.y = canvas.height;

        ctx.fillStyle = `rgba(59, 130, 246, ${particle.opacity})`;
        ctx.font = `${particle.size}px Arial`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(particle.symbol, particle.x, particle.y);
      });

      requestAnimationFrame(animate);
    };

    animate();
  },
};

// Initialize auth when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => {
    window.Auth.init();
  });
} else {
  window.Auth.init();
}
