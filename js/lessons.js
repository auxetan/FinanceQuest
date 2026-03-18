/**
 * FINANCEQUEST - Lesson Engine
 * Complete lesson flow, exercise rendering, and state management
 * Supports 13 exercise types, multiple modes, and gamification
 */

/**
 * Global Lessons object - main entry point for all lesson functionality
 */
window.Lessons = {
  // ============================================================================
  // STATE MANAGEMENT
  // ============================================================================
  state: {
    currentNotion: null,
    currentExerciseIndex: 0,
    exercises: [],
    results: [],           // {exercise, answer, correct, timeMs}
    startTime: null,
    mode: 'lesson',        // lesson|review|exam|marathon|daily_challenge
    score: 0,
    totalXP: 0,
    hintsUsed: 0,          // For "Qui suis-je" exercises
    examsConfig: {
      timeLimit: 15 * 60 * 1000,   // 15 min
      questionCount: 20,
      questionsAnswered: 0,
      startTime: null
    },
    marathonConsecutiveErrors: 0,
    simulationState: null  // For trading simulations
  },

  /**
   * Initialize and start a lesson
   * @param {string} notionId - The notion to learn
   * @param {string} mode - 'lesson', 'review', 'exam', 'marathon', 'daily_challenge'
   * @param {object} notionData - Full notion object from database
   */
  startLesson(notionId, mode = 'lesson', notionData = null) {
    console.log(`Starting ${mode} for notion: ${notionId}`);

    // Fetch notion if not provided
    if (!notionData && window.NotionDB) {
      notionData = window.NotionDB.getNotion(notionId);
    }

    if (!notionData) {
      console.error('Notion not found:', notionId);
      return;
    }

    // Reset state
    this.state = {
      currentNotion: notionData,
      currentExerciseIndex: 0,
      exercises: notionData.exercises || [],
      results: [],
      startTime: Date.now(),
      mode: mode,
      score: 0,
      totalXP: notionData.xp || 50,
      hintsUsed: 0,
      examsConfig: { ...this.state.examsConfig },
      marathonConsecutiveErrors: 0,
      simulationState: null
    };

    // Mode-specific setup
    if (mode === 'exam') {
      this.state.examsConfig.startTime = Date.now();
      this.renderExamIntro();
    } else if (mode === 'marathon') {
      this.renderMarathonIntro();
    } else if (mode === 'daily_challenge') {
      this.renderDailyChallengeIntro();
    } else {
      // Standard lesson or review
      this.renderIntro(notionData);
    }
  },

  /**
   * Show the intro screen with theory overview
   * @param {object} notion - Notion data
   */
  renderIntro(notion) {
    const container = this.getContainer();
    container.innerHTML = '';

    const intro = document.createElement('div');
    intro.className = 'lesson-intro';
    intro.innerHTML = `
      <div class="intro-header">
        <h1 class="intro-title">${notion.title || 'Sans titre'}</h1>
        <div class="intro-meta">
          <span class="category-chip">${notion.category || 'Finance'}</span>
          <div class="difficulty-stars">
            ${'⭐'.repeat(notion.difficulty || 1)}
          </div>
        </div>
      </div>

      <div class="intro-content">
        <div class="intro-section">
          <h3>À apprendre</h3>
          <p>${notion.description || notion.definition?.substring(0, 200) || ''}</p>
        </div>

        <div class="intro-section">
          <h3>Récompenses</h3>
          <div class="xp-badge">
            <span class="xp-icon">⚡</span>
            <span class="xp-amount">${notion.xp || 50} XP</span>
          </div>
        </div>

        <div class="intro-section">
          <h3>Plan</h3>
          <ul class="lesson-plan">
            <li>📚 Théorie (1-3 slides)</li>
            <li>✏️ Exercices (${notion.exercises?.length || 0} questions)</li>
            <li>🏆 Résultats et feedback</li>
          </ul>
        </div>
      </div>

      <button class="btn btn-primary intro-start-btn" aria-label="Start lesson">
        Commencer
      </button>
    `;

    container.appendChild(intro);

    // Start button handler
    intro.querySelector('.intro-start-btn').addEventListener('click', () => {
      this.renderTheory(notion, 0);
    });
  },

  /**
   * Render theory slides from notion definition
   * @param {object} notion - Notion data
   * @param {number} slideIndex - Current slide number
   */
  renderTheory(notion, slideIndex = 0) {
    const container = this.getContainer();
    container.innerHTML = '';

    // Split definition into slides (roughly 300 chars each)
    const fullText = notion.definition || 'No definition available';
    const slides = this.splitIntoSlides(fullText);

    // Add examples if available
    if (notion.examples && notion.examples.length > 0) {
      slides.push(`<strong>Exemples pratiques:</strong><br>${notion.examples.join('<br>')}`);
    }

    // Add key terms
    if (notion.keyTerms && notion.keyTerms.length > 0) {
      slides.push(`<strong>Termes clés:</strong><br>${notion.keyTerms.map(t => `• ${t}`).join('<br>')}`);
    }

    const theorySlide = document.createElement('div');
    theorySlide.className = 'lesson-theory';
    theorySlide.innerHTML = `
      <div class="theory-header">
        <h2>Théorie</h2>
        <span class="theory-progress">${slideIndex + 1} / ${slides.length}</span>
      </div>

      <div class="theory-content">
        ${slides[slideIndex]}
      </div>

      <div class="theory-progress-bar">
        <div class="progress-fill" style="width: ${((slideIndex + 1) / slides.length) * 100}%"></div>
      </div>

      <div class="theory-controls">
        <button class="btn btn-secondary theory-prev-btn"
                ${slideIndex === 0 ? 'disabled' : ''}
                aria-label="Previous slide">
          ← Précédent
        </button>
        ${slideIndex === slides.length - 1
          ? `<button class="btn btn-primary theory-next-btn" aria-label="Start exercises">
               Commencer les exercices →
             </button>`
          : `<button class="btn btn-primary theory-next-btn" aria-label="Next slide">
               Suivant →
             </button>`
        }
      </div>
    `;

    container.appendChild(theorySlide);

    // Event handlers
    theorySlide.querySelector('.theory-next-btn').addEventListener('click', () => {
      if (slideIndex === slides.length - 1) {
        this.renderExercise(this.state.exercises[0], 0, this.state.exercises.length);
      } else {
        this.renderTheory(notion, slideIndex + 1);
      }
    });

    if (slideIndex > 0) {
      theorySlide.querySelector('.theory-prev-btn').addEventListener('click', () => {
        this.renderTheory(notion, slideIndex - 1);
      });
    }
  },

  /**
   * Split text into reasonable slide chunks
   * @private
   * @param {string} text - Full text to split
   * @returns {string[]} Array of text chunks for slides
   */
  splitIntoSlides(text) {
    const maxCharsPerSlide = 400;
    const slides = [];
    let current = '';

    const sentences = text.match(/[^.!?]+[.!?]+/g) || [text];

    for (const sentence of sentences) {
      if ((current + sentence).length <= maxCharsPerSlide) {
        current += sentence;
      } else {
        if (current) slides.push(current.trim());
        current = sentence;
      }
    }

    if (current) slides.push(current.trim());
    return slides.length > 0 ? slides : [text];
  },

  /**
   * Render current exercise based on type
   * @param {object} exercise - Exercise object with type and content
   * @param {number} index - Current exercise index (0-based)
   * @param {number} total - Total number of exercises
   */
  renderExercise(exercise, index, total) {
    if (!exercise) {
      this.renderResults();
      return;
    }

    const container = this.getContainer();
    container.innerHTML = '';

    const wrapper = document.createElement('div');
    wrapper.className = 'lesson-exercise';
    wrapper.innerHTML = `
      <div class="exercise-header">
        <div class="exercise-progress">
          ${this.renderProgressDots(index, total)}
        </div>
        <div class="exercise-timer-or-info">
          ${this.state.mode === 'exam' ?
            `<div class="exam-timer" id="exam-timer">15:00</div>`
            : `<span class="exercise-count">${index + 1} / ${total}</span>`
          }
        </div>
      </div>

      <div class="exercise-content" id="exercise-container"></div>

      <div class="exercise-controls">
        <button class="btn btn-secondary exercise-skip-btn" aria-label="Skip this exercise">
          Passer
        </button>
      </div>
    `;

    container.appendChild(wrapper);

    const exerciseContainer = wrapper.querySelector('#exercise-container');

    // Route to appropriate renderer
    const renderers = {
      'qcm': this.renderQCM,
      'vrai_faux': this.renderVraiFaux,
      'texte_trous': this.renderTexteTrous,
      'association': this.renderAssociation,
      'classement': this.renderClassement,
      'scenario': this.renderScenario,
      'flashcard': this.renderFlashcard,
      'calcul': this.renderCalcul,
      'timeline': this.renderTimeline,
      'qui_suis_je': this.renderQuiSuisJe,
      'debat': this.renderDebat,
      'schema': this.renderSchema,
      'simulation': this.renderSimulation
    };

    const renderer = renderers[exercise.type];
    if (renderer) {
      renderer.call(this, exercise, exerciseContainer);
    } else {
      console.warn('Unknown exercise type:', exercise.type);
      exerciseContainer.innerHTML = '<p>Type d\'exercice inconnu</p>';
    }

    // Skip button
    wrapper.querySelector('.exercise-skip-btn').addEventListener('click', () => {
      this.recordResult({
        exercise,
        answer: null,
        correct: false,
        timeMs: Date.now() - this.state.startTime
      });
      this.nextExercise();
    });

    // Start exam timer if in exam mode
    if (this.state.mode === 'exam') {
      this.updateExamTimer();
    }
  },

  /**
   * TYPE 1: QCM (Multiple Choice Question)
   * @private
   * @param {object} exercise - Exercise with question and choices array
   * @param {HTMLElement} container - Container to render into
   */
  renderQCM(exercise, container) {
    container.innerHTML = `
      <div class="qcm-question">
        <h3>${exercise.question || exercise.content}</h3>
      </div>
      <div class="qcm-choices" id="qcm-choices"></div>
    `;

    const choicesContainer = container.querySelector('#qcm-choices');
    const choices = exercise.choices || exercise.options || [];

    choices.forEach((choice, idx) => {
      const button = document.createElement('button');
      button.className = 'btn btn-qcm-choice';
      button.textContent = choice.text || choice;
      button.setAttribute('data-index', idx);
      button.setAttribute('aria-label', `Choice ${idx + 1}: ${choice.text || choice}`);

      button.addEventListener('click', () => {
        const isCorrect = choice.correct === true;
        this.submitAnswer(exercise, idx, isCorrect, button, choices);
      });

      choicesContainer.appendChild(button);
    });
  },

  /**
   * TYPE 2: Vrai/Faux
   * @private
   * @param {object} exercise - Exercise with statement and correct answer
   * @param {HTMLElement} container - Container to render into
   */
  renderVraiFaux(exercise, container) {
    container.innerHTML = `
      <div class="vraifaux-statement">
        <p>${exercise.question || exercise.statement || exercise.content}</p>
      </div>
      <div class="vraifaux-buttons">
        <button class="btn btn-large btn-vrai" data-answer="vrai" aria-label="True">
          ✓ VRAI
        </button>
        <button class="btn btn-large btn-faux" data-answer="faux" aria-label="False">
          ✗ FAUX
        </button>
      </div>
    `;

    container.querySelectorAll('.vraifaux-buttons button').forEach(btn => {
      btn.addEventListener('click', () => {
        const answer = btn.dataset.answer === 'vrai';
        const correct = answer === (exercise.correct === true || exercise.answer === 'vrai');
        this.submitAnswer(exercise, answer, correct, btn);
      });
    });
  },

  /**
   * TYPE 3: Texte à trous (Fill in the blank)
   * @private
   * @param {object} exercise - Exercise with sentence and gaps
   * @param {HTMLElement} container - Container to render into
   */
  renderTexteTrous(exercise, container) {
    const sentence = exercise.sentence || exercise.content || '';
    const gaps = exercise.gaps || [];
    const words = exercise.words || [];

    // Shuffle words
    const shuffledWords = [...words].sort(() => Math.random() - 0.5);

    container.innerHTML = `
      <div class="texte-trous-sentence">
        ${sentence}
      </div>
      <div class="texte-trous-chips" id="word-chips"></div>
      <button class="btn btn-primary texte-trous-check" aria-label="Check answer">
        Vérifier
      </button>
    `;

    const chipsContainer = container.querySelector('#word-chips');
    const selectedAnswers = {};

    shuffledWords.forEach((word, idx) => {
      const chip = document.createElement('button');
      chip.className = 'btn btn-chip';
      chip.textContent = word;
      chip.dataset.wordIndex = idx;
      chip.setAttribute('aria-label', `Word: ${word}`);

      chip.addEventListener('click', () => {
        chip.classList.toggle('selected');
      });

      chipsContainer.appendChild(chip);
    });

    container.querySelector('.texte-trous-check').addEventListener('click', () => {
      const selected = Array.from(container.querySelectorAll('.btn-chip.selected'))
        .map(chip => chip.textContent);

      const correct = JSON.stringify(selected.sort()) === JSON.stringify(gaps.sort());
      this.submitAnswer(exercise, selected, correct, null);
    });
  },

  /**
   * TYPE 4: Association (Matching)
   * @private
   * @param {object} exercise - Exercise with terms and definitions
   * @param {HTMLElement} container - Container to render into
   */
  renderAssociation(exercise, container) {
    const pairs = exercise.pairs || [];
    const definitions = pairs.map((p, i) => ({ ...p, originalIndex: i }))
      .sort(() => Math.random() - 0.5);

    container.innerHTML = `
      <div class="association-container">
        <div class="association-left">
          ${pairs.map((p, i) => `
            <div class="association-term" data-term-index="${i}">
              ${p.term}
            </div>
          `).join('')}
        </div>
        <div class="association-connections" id="association-lines"></div>
        <div class="association-right">
          ${definitions.map((d, i) => `
            <div class="association-definition" data-def-index="${i}" data-original="${d.originalIndex}">
              ${d.definition}
            </div>
          `).join('')}
        </div>
      </div>
      <button class="btn btn-primary association-check" aria-label="Check matches">
        Vérifier
      </button>
    `;

    this.initDragDrop(container, {
      leftClass: 'association-term',
      rightClass: 'association-definition',
      lineColor: '#6366f1'
    });

    container.querySelector('.association-check').addEventListener('click', () => {
      const matches = this.getMatchesFromDragDrop(container);
      const correct = matches.every((match, idx) => match.term === match.def);
      this.submitAnswer(exercise, matches, correct, null);
    });
  },

  /**
   * TYPE 5: Classement (Ranking/Sorting)
   * @private
   * @param {object} exercise - Exercise with items to sort
   * @param {HTMLElement} container - Container to render into
   */
  renderClassement(exercise, container) {
    const items = exercise.items || [];
    const correctOrder = exercise.correctOrder || items;
    const shuffled = [...items].sort(() => Math.random() - 0.5);

    container.innerHTML = `
      <div class="classement-instruction">
        ${exercise.instruction || 'Classez les éléments dans le bon ordre'}
      </div>
      <div class="classement-list" id="classement-items">
        ${shuffled.map((item, i) => `
          <div class="classement-item" draggable="true" data-original-index="${items.indexOf(item)}">
            <span class="classement-handle">≡</span>
            <span class="classement-text">${item}</span>
          </div>
        `).join('')}
      </div>
      <button class="btn btn-primary classement-check" aria-label="Check order">
        Vérifier
      </button>
    `;

    this.initDragDrop(container, {
      verticalSort: true,
      itemClass: 'classement-item'
    });

    container.querySelector('.classement-check').addEventListener('click', () => {
      const currentOrder = Array.from(container.querySelectorAll('.classement-item'))
        .map(el => parseInt(el.dataset.originalIndex));

      const correct = JSON.stringify(currentOrder) === JSON.stringify(
        correctOrder.map((item, i) => items.indexOf(item))
      );

      this.submitAnswer(exercise, currentOrder, correct, null);
    });
  },

  /**
   * TYPE 6: Scenario (Narrative choice)
   * @private
   * @param {object} exercise - Exercise with situation and choices
   * @param {HTMLElement} container - Container to render into
   */
  renderScenario(exercise, container) {
    container.innerHTML = `
      <div class="scenario-situation">
        <p>${exercise.situation || exercise.content}</p>
      </div>
      <div class="scenario-choices" id="scenario-choices"></div>
    `;

    const choicesContainer = container.querySelector('#scenario-choices');
    const choices = exercise.choices || [];

    choices.forEach((choice, idx) => {
      const button = document.createElement('button');
      button.className = 'btn btn-scenario-choice';
      button.innerHTML = `
        <span class="choice-text">${choice.text || choice}</span>
        <span class="choice-consequence">${choice.consequence || ''}</span>
      `;
      button.setAttribute('aria-label', `Decision: ${choice.text || choice}`);

      button.addEventListener('click', () => {
        const correct = choice.correct === true;
        this.submitAnswer(exercise, idx, correct, button, choices);
      });

      choicesContainer.appendChild(button);
    });
  },

  /**
   * TYPE 7: Flashcard (Flip card with confidence)
   * @private
   * @param {object} exercise - Exercise with term and definition
   * @param {HTMLElement} container - Container to render into
   */
  renderFlashcard(exercise, container) {
    let isFlipped = false;

    container.innerHTML = `
      <div class="flashcard-card" id="flashcard" aria-label="Flashcard">
        <div class="flashcard-front">
          <div class="flashcard-term">${exercise.term || exercise.front}</div>
          <div class="flashcard-lang">${exercise.termEn ? `(${exercise.termEn})` : ''}</div>
          <p class="flashcard-hint">Cliquez pour voir la réponse</p>
        </div>
        <div class="flashcard-back" style="display:none;">
          <div class="flashcard-definition">${exercise.definition || exercise.back}</div>
          ${exercise.example ? `<div class="flashcard-example"><em>${exercise.example}</em></div>` : ''}
        </div>
      </div>

      <div class="flashcard-confidence">
        <button class="btn btn-red flashcard-confidence-btn" data-confidence="0" aria-label="I didn't know">
          ✗ Je ne savais pas
        </button>
        <button class="btn btn-orange flashcard-confidence-btn" data-confidence="2" aria-label="I hesitated">
          ? Hésitant
        </button>
        <button class="btn btn-green flashcard-confidence-btn" data-confidence="5" aria-label="I knew it">
          ✓ Je savais
        </button>
      </div>
    `;

    const card = container.querySelector('#flashcard');
    const front = card.querySelector('.flashcard-front');
    const back = card.querySelector('.flashcard-back');

    card.addEventListener('click', () => {
      isFlipped = !isFlipped;
      front.style.display = isFlipped ? 'none' : 'block';
      back.style.display = isFlipped ? 'block' : 'none';
      card.classList.toggle('flipped');
    });

    container.querySelectorAll('.flashcard-confidence-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const confidence = parseInt(btn.dataset.confidence);
        this.submitAnswer(exercise, confidence, true, btn);
      });
    });
  },

  /**
   * TYPE 8: Calcul (Numeric calculation)
   * @private
   * @param {object} exercise - Exercise with problem and expected answer
   * @param {HTMLElement} container - Container to render into
   */
  renderCalcul(exercise, container) {
    container.innerHTML = `
      <div class="calcul-problem">
        ${exercise.problem || exercise.content}
      </div>
      <input
        type="number"
        class="calcul-input"
        id="calcul-answer"
        placeholder="Votre réponse"
        aria-label="Numeric answer"
      />
      <button class="btn btn-primary calcul-submit" aria-label="Submit answer">
        Vérifier
      </button>
    `;

    const input = container.querySelector('#calcul-answer');
    const expectedAnswer = exercise.answer || exercise.expected;
    const tolerance = exercise.tolerance || 0.02;

    container.querySelector('.calcul-submit').addEventListener('click', () => {
      const userAnswer = parseFloat(input.value);
      const correct = Math.abs(userAnswer - expectedAnswer) <= (expectedAnswer * tolerance);
      this.submitAnswer(exercise, userAnswer, correct, null);
    });

    input.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') {
        container.querySelector('.calcul-submit').click();
      }
    });
  },

  /**
   * TYPE 9: Timeline (Chronological ordering)
   * @private
   * @param {object} exercise - Exercise with events and timeline
   * @param {HTMLElement} container - Container to render into
   */
  renderTimeline(exercise, container) {
    const events = exercise.events || [];
    const correctOrder = exercise.correctOrder || events.map(e => e.id);
    const shuffled = [...events].sort(() => Math.random() - 0.5);

    container.innerHTML = `
      <div class="timeline-instruction">
        ${exercise.instruction || 'Placez les événements dans le bon ordre chronologique'}
      </div>
      <div class="timeline-wrapper">
        <svg class="timeline-line" width="100%" height="60"></svg>
        <div class="timeline-events" id="timeline-events">
          ${shuffled.map(event => `
            <div class="timeline-event" draggable="true" data-event-id="${event.id}">
              <div class="timeline-event-date">${event.date}</div>
              <div class="timeline-event-title">${event.title}</div>
            </div>
          `).join('')}
        </div>
      </div>
      <button class="btn btn-primary timeline-check" aria-label="Check order">
        Vérifier
      </button>
    `;

    this.initDragDrop(container, {
      horizontalSort: true,
      itemClass: 'timeline-event'
    });

    container.querySelector('.timeline-check').addEventListener('click', () => {
      const currentOrder = Array.from(container.querySelectorAll('.timeline-event'))
        .map(el => el.dataset.eventId);

      const correct = JSON.stringify(currentOrder) === JSON.stringify(correctOrder);
      this.submitAnswer(exercise, currentOrder, correct, null);
    });
  },

  /**
   * TYPE 10: Qui suis-je (Progressive hints)
   * @private
   * @param {object} exercise - Exercise with hints and answer
   * @param {HTMLElement} container - Container to render into
   */
  renderQuiSuisJe(exercise, container) {
    const hints = exercise.hints || [];
    let currentHintIndex = 0;

    container.innerHTML = `
      <div class="qui-suis-je-container">
        <div class="qui-suis-je-hint">
          <p id="current-hint">${hints[0] || 'Aucun indice'}</p>
        </div>
        <button class="btn btn-secondary qui-suis-je-next-hint" aria-label="Next hint">
          Indice suivant (${hints.length - 1} restants)
        </button>
      </div>
      <input
        type="text"
        class="qui-suis-je-answer"
        id="qui-suis-je-answer"
        placeholder="Qui suis-je ?"
        aria-label="Answer"
      />
      <button class="btn btn-primary qui-suis-je-submit" aria-label="Submit answer">
        Soumettre
      </button>
    `;

    const hintBtn = container.querySelector('.qui-suis-je-next-hint');
    const answerInput = container.querySelector('#qui-suis-je-answer');
    const hintDisplay = container.querySelector('#current-hint');

    hintBtn.addEventListener('click', () => {
      currentHintIndex++;
      if (currentHintIndex < hints.length) {
        hintDisplay.textContent = hints[currentHintIndex];
        hintBtn.textContent = `Indice suivant (${hints.length - currentHintIndex - 1} restants)`;
        if (currentHintIndex === hints.length - 1) {
          hintBtn.disabled = true;
        }
        this.state.hintsUsed++;
      }
    });

    container.querySelector('.qui-suis-je-submit').addEventListener('click', () => {
      const answer = answerInput.value.trim().toLowerCase();
      const correct = answer === (exercise.answer || '').toLowerCase();
      const score = correct ? Math.max(5 - this.state.hintsUsed, 0) : 0;
      this.submitAnswer(exercise, answer, correct, null, { score });
    });

    answerInput.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') {
        container.querySelector('.qui-suis-je-submit').click();
      }
    });
  },

  /**
   * TYPE 11: Débat (Two opposing views)
   * @private
   * @param {object} exercise - Exercise with two positions and arguments
   * @param {HTMLElement} container - Container to render into
   */
  renderDebat(exercise, container) {
    const position1 = exercise.position1 || {};
    const position2 = exercise.position2 || {};
    let selectedPosition = null;
    let selectedArgument = null;

    container.innerHTML = `
      <div class="debat-instruction">
        ${exercise.question || 'Quelle position défendez-vous ?'}
      </div>
      <div class="debat-positions">
        <div class="debat-position debat-position-1" data-position="1">
          <h4>${position1.title || 'Position 1'}</h4>
          <p>${position1.statement || ''}</p>
          <div class="debat-arguments">
            ${(position1.arguments || []).map((arg, i) => `
              <button class="btn btn-debat-arg" data-arg-index="${i}">
                ${arg}
              </button>
            `).join('')}
          </div>
        </div>
        <div class="debat-position debat-position-2" data-position="2">
          <h4>${position2.title || 'Position 2'}</h4>
          <p>${position2.statement || ''}</p>
          <div class="debat-arguments">
            ${(position2.arguments || []).map((arg, i) => `
              <button class="btn btn-debat-arg" data-arg-index="${i}">
                ${arg}
              </button>
            `).join('')}
          </div>
        </div>
      </div>
      <button class="btn btn-primary debat-submit" aria-label="Submit choice" disabled>
        Confirmer mon choix
      </button>
    `;

    container.querySelectorAll('.debat-position').forEach(posDiv => {
      posDiv.addEventListener('click', () => {
        container.querySelectorAll('.debat-position').forEach(p => p.classList.remove('selected'));
        posDiv.classList.add('selected');
        selectedPosition = posDiv.dataset.position;
      });

      posDiv.querySelectorAll('.debat-arg').forEach(argBtn => {
        argBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          posDiv.querySelectorAll('.debat-arg').forEach(b => b.classList.remove('selected'));
          argBtn.classList.add('selected');
          selectedArgument = argBtn.textContent;
          container.querySelector('.debat-submit').disabled = false;
        });
      });
    });

    container.querySelector('.debat-submit').addEventListener('click', () => {
      // No wrong answer - always correct
      this.submitAnswer(exercise, {
        position: selectedPosition,
        argument: selectedArgument
      }, true, null);
    });
  },

  /**
   * TYPE 12: Schéma à compléter (Flowchart completion)
   * @private
   * @param {object} exercise - Exercise with flowchart and blank boxes
   * @param {HTMLElement} container - Container to render into
   */
  renderSchema(exercise, container) {
    const boxes = exercise.boxes || [];
    const correctAnswers = exercise.correctAnswers || [];
    const words = exercise.words || [];
    const shuffledWords = [...words].sort(() => Math.random() - 0.5);

    container.innerHTML = `
      <div class="schema-instruction">
        ${exercise.instruction || 'Complétez le schéma'}
      </div>
      <div class="schema-diagram" id="schema-diagram">
        ${boxes.map((box, i) => `
          <div class="schema-box" data-box-index="${i}">
            <div class="schema-box-content" id="box-${i}">
              ${box.placeholder ? `<span class="schema-placeholder">[À compléter]</span>` : box.text}
            </div>
          </div>
        `).join('')}
      </div>
      <div class="schema-words" id="schema-words">
        ${shuffledWords.map((word, i) => `
          <button class="btn btn-chip schema-word" draggable="true" data-word="${word}">
            ${word}
          </button>
        `).join('')}
      </div>
      <button class="btn btn-primary schema-check" aria-label="Check schema">
        Vérifier
      </button>
    `;

    this.initDragDrop(container, {
      leftClass: 'schema-word',
      rightClass: 'schema-box',
      dropZone: '#schema-diagram'
    });

    container.querySelector('.schema-check').addEventListener('click', () => {
      const answers = Array.from(container.querySelectorAll('.schema-box-content'))
        .map(box => box.textContent.trim());

      const correct = JSON.stringify(answers.sort()) === JSON.stringify(correctAnswers.sort());
      this.submitAnswer(exercise, answers, correct, null);
    });
  },

  /**
   * TYPE 13: Mini simulation trading
   * @private
   * @param {object} exercise - Exercise with assets and trading rules
   * @param {HTMLElement} container - Container to render into
   */
  renderSimulation(exercise, container) {
    if (!this.state.simulationState) {
      this.state.simulationState = {
        cash: 10000,
        portfolio: {},
        day: 0,
        prices: {},
        history: [],
        trades: []
      };

      // Initialize prices for assets
      (exercise.assets || []).forEach(asset => {
        this.state.simulationState.prices[asset.symbol] = asset.initialPrice;
        this.state.simulationState.portfolio[asset.symbol] = 0;
      });
    }

    const state = this.state.simulationState;
    const assets = exercise.assets || [];
    const totalValue = state.cash + assets.reduce((sum, a) =>
      sum + (state.portfolio[a.symbol] * state.prices[a.symbol]), 0);
    const returnPercent = ((totalValue - 10000) / 10000 * 100).toFixed(2);

    container.innerHTML = `
      <div class="simulation-container">
        <div class="simulation-header">
          <div class="simulation-stats">
            <div class="stat">
              <span class="stat-label">Jour</span>
              <span class="stat-value">${state.day} / 5</span>
            </div>
            <div class="stat">
              <span class="stat-label">Cash</span>
              <span class="stat-value">€${state.cash.toFixed(2)}</span>
            </div>
            <div class="stat">
              <span class="stat-label">Total</span>
              <span class="stat-value">€${totalValue.toFixed(2)}</span>
            </div>
            <div class="stat">
              <span class="stat-label">Return</span>
              <span class="stat-value ${returnPercent >= 10 ? 'positive' : ''}">${returnPercent}%</span>
            </div>
          </div>
        </div>

        <div class="simulation-chart">
          ${this.renderSimulationChart(assets, state)}
        </div>

        <div class="simulation-trading">
          ${assets.map(asset => `
            <div class="simulation-asset">
              <div class="asset-header">
                <h4>${asset.name}</h4>
                <span class="asset-price">€${state.prices[asset.symbol].toFixed(2)}</span>
              </div>
              <div class="asset-controls">
                <input type="number" class="asset-qty" data-symbol="${asset.symbol}"
                       min="0" max="100" placeholder="Quantité">
                <button class="btn btn-small asset-buy" data-symbol="${asset.symbol}">
                  Acheter
                </button>
                <button class="btn btn-small asset-sell" data-symbol="${asset.symbol}">
                  Vendre
                </button>
              </div>
              <div class="asset-holding">
                Vous détenez: <strong>${state.portfolio[asset.symbol]} actions</strong>
              </div>
            </div>
          `).join('')}
        </div>

        <div class="simulation-controls">
          <button class="btn btn-secondary simulation-next-day" aria-label="Next day">
            Jour suivant
          </button>
          ${state.day >= 5 ? `
            <button class="btn btn-primary simulation-finish" aria-label="Finish simulation">
              Terminer
            </button>
          ` : ''}
        </div>
      </div>
    `;

    // Trading handlers
    assets.forEach(asset => {
      const buyBtn = container.querySelector(`[data-symbol="${asset.symbol}"].asset-buy`);
      const sellBtn = container.querySelector(`[data-symbol="${asset.symbol}"].asset-sell`);
      const qtyInput = container.querySelector(`[data-symbol="${asset.symbol}"].asset-qty`);

      if (buyBtn) {
        buyBtn.addEventListener('click', () => {
          const qty = parseInt(qtyInput.value) || 0;
          const cost = qty * state.prices[asset.symbol];
          if (cost <= state.cash) {
            state.cash -= cost;
            state.portfolio[asset.symbol] = (state.portfolio[asset.symbol] || 0) + qty;
            state.trades.push({ type: 'buy', symbol: asset.symbol, qty, price: state.prices[asset.symbol] });
            qtyInput.value = '';
            this.renderSimulation(exercise, container);
          } else {
            alert('Fonds insuffisants');
          }
        });
      }

      if (sellBtn) {
        sellBtn.addEventListener('click', () => {
          const qty = parseInt(qtyInput.value) || 0;
          if (qty <= state.portfolio[asset.symbol]) {
            const revenue = qty * state.prices[asset.symbol];
            state.cash += revenue;
            state.portfolio[asset.symbol] -= qty;
            state.trades.push({ type: 'sell', symbol: asset.symbol, qty, price: state.prices[asset.symbol] });
            qtyInput.value = '';
            this.renderSimulation(exercise, container);
          } else {
            alert('Quantité insuffisante');
          }
        });
      }
    });

    // Next day button
    const nextDayBtn = container.querySelector('.simulation-next-day');
    if (nextDayBtn) {
      nextDayBtn.addEventListener('click', () => {
        state.day++;
        // Simulate price changes (random ±5%)
        assets.forEach(asset => {
          const change = (Math.random() - 0.5) * 0.1;
          state.prices[asset.symbol] *= (1 + change);
        });
        this.renderSimulation(exercise, container);
      });
    }

    // Finish button
    const finishBtn = container.querySelector('.simulation-finish');
    if (finishBtn) {
      finishBtn.addEventListener('click', () => {
        const success = returnPercent >= 10;
        this.submitAnswer(exercise, state, success, null);
      });
    }
  },

  /**
   * Render mini price chart for simulation
   * @private
   * @param {array} assets - Assets with price history
   * @param {object} state - Simulation state
   * @returns {string} SVG chart HTML
   */
  renderSimulationChart(assets, state) {
    return `
      <svg class="simulation-chart-svg" viewBox="0 0 300 100" preserveAspectRatio="xMidYMid meet">
        <line x1="20" y1="80" x2="280" y2="80" stroke="#ccc" stroke-width="1"/>
        <text x="10" y="95" font-size="10">Day ${state.day}</text>
      </svg>
    `;
  },

  /**
   * Submit an answer and show feedback
   * @param {object} exercise - The exercise
   * @param {*} answer - User's answer
   * @param {boolean} correct - Whether answer is correct
   * @param {HTMLElement} element - Element to animate (optional)
   * @param {object} metadata - Additional metadata
   */
  submitAnswer(exercise, answer, correct, element = null, metadata = {}) {
    const timeMs = Date.now() - this.state.startTime;

    // Record result
    this.recordResult({
      exercise,
      answer,
      correct,
      timeMs,
      ...metadata
    });

    // Play sound and animate
    this.playSound(correct ? 'correct' : 'incorrect');

    if (element) {
      if (correct) {
        element.classList.add('animate-bounce');
      } else {
        element.classList.add('animate-shake');
      }
    }

    // Show feedback
    this.showFeedback(exercise, answer, correct);
  },

  /**
   * Record a result in state
   * @private
   * @param {object} result - Result object
   */
  recordResult(result) {
    this.state.results.push(result);
    if (result.correct) {
      this.state.score++;
    }
  },

  /**
   * Show feedback modal for answer
   * @param {object} exercise - The exercise
   * @param {*} answer - User's answer
   * @param {boolean} correct - Whether correct
   */
  showFeedback(exercise, answer, correct) {
    const container = this.getContainer();
    const feedbackDiv = document.createElement('div');
    feedbackDiv.className = 'exercise-feedback';
    feedbackDiv.innerHTML = `
      <div class="feedback-content">
        <div class="feedback-icon ${correct ? 'correct' : 'incorrect'}">
          ${correct ? '✓' : '✗'}
        </div>
        <h3>${correct ? 'Correct !' : 'Incorrect'}</h3>
        <p>${exercise.explanation || (correct ? 'Bonne réponse !' : 'La bonne réponse était: ' + (exercise.answer || ''))}</p>
        <button class="btn btn-primary feedback-next" aria-label="Next exercise">
          Suivant →
        </button>
      </div>
    `;

    container.appendChild(feedbackDiv);

    feedbackDiv.querySelector('.feedback-next').addEventListener('click', () => {
      feedbackDiv.remove();
      this.nextExercise();
    });

    // Auto-advance after 3 seconds if correct
    if (correct) {
      setTimeout(() => {
        if (feedbackDiv.parentElement) {
          feedbackDiv.remove();
          this.nextExercise();
        }
      }, 3000);
    }
  },

  /**
   * Move to next exercise or results
   */
  nextExercise() {
    this.state.currentExerciseIndex++;

    if (this.state.currentExerciseIndex >= this.state.exercises.length) {
      if (this.state.mode === 'exam') {
        this.state.examsConfig.questionsAnswered++;
        if (this.state.examsConfig.questionsAnswered >= this.state.examsConfig.questionCount) {
          this.renderResults();
        } else {
          this.renderExercise(
            this.state.exercises[this.state.currentExerciseIndex % this.state.exercises.length],
            this.state.examsConfig.questionsAnswered,
            this.state.examsConfig.questionCount
          );
        }
      } else if (this.state.mode === 'marathon') {
        // In marathon, keep pulling random exercises
        const randomExercise = this.state.exercises[
          Math.floor(Math.random() * this.state.exercises.length)
        ];
        this.renderExercise(randomExercise, this.state.results.length, '∞');
      } else {
        this.renderResults();
      }
    } else {
      this.renderExercise(
        this.state.exercises[this.state.currentExerciseIndex],
        this.state.currentExerciseIndex,
        this.state.exercises.length
      );
    }
  },

  /**
   * Render results screen with score, XP, and review
   */
  renderResults() {
    const container = this.getContainer();
    container.innerHTML = '';

    const scorePercent = Math.round((this.state.score / this.state.results.length) * 100) || 0;
    const earnedXP = Math.round((scorePercent / 100) * this.state.totalXP);
    const showCelebration = scorePercent >= 80;

    const results = document.createElement('div');
    results.className = 'lesson-results';
    results.innerHTML = `
      <div class="results-header">
        <h2>Résultats</h2>
        <div class="results-score-circle">
          <div class="score-percent">${scorePercent}%</div>
          <div class="score-label">${this.state.score} / ${this.state.results.length}</div>
        </div>
      </div>

      <div class="results-rewards">
        <div class="reward-item">
          <span class="reward-icon">⚡</span>
          <span class="reward-value">${earnedXP} XP</span>
        </div>
        ${scorePercent >= 80 ? `
          <div class="reward-item">
            <span class="reward-icon">🏆</span>
            <span class="reward-value">Badge!</span>
          </div>
        ` : ''}
      </div>

      <div class="results-feedback">
        ${scorePercent >= 80
          ? '<p class="results-great">Excellent ! Vous maîtrisez ce concept !</p>'
          : '<p class="results-review">Revoir les erreurs pour mieux comprendre</p>'
        }
      </div>

      ${scorePercent < 80 ? `
        <div class="results-errors">
          <h3>Erreurs</h3>
          <div id="errors-list"></div>
        </div>
      ` : ''}

      <div class="results-controls">
        <button class="btn btn-secondary results-review-btn" aria-label="Review lesson">
          Revoir
        </button>
        <button class="btn btn-primary results-next-btn" aria-label="Continue">
          Continuer
        </button>
      </div>
    `;

    container.appendChild(results);

    // Show errors if score < 80
    if (scorePercent < 80) {
      const errorsList = results.querySelector('#errors-list');
      this.state.results.forEach((result, idx) => {
        if (!result.correct) {
          const errorDiv = document.createElement('div');
          errorDiv.className = 'error-item';
          errorDiv.innerHTML = `
            <div class="error-question">
              <strong>Q${idx + 1}:</strong> ${result.exercise.question || result.exercise.content}
            </div>
            <div class="error-explanation">
              ${result.exercise.explanation || 'Bonne réponse: ' + result.exercise.answer}
            </div>
          `;
          errorsList.appendChild(errorDiv);
        }
      });
    }

    // Celebration if 80%+
    if (showCelebration) {
      setTimeout(() => this.triggerConfetti(), 300);
    }

    // Button handlers
    results.querySelector('.results-review-btn').addEventListener('click', () => {
      this.startLesson(
        this.state.currentNotion.id,
        'review',
        this.state.currentNotion
      );
    });

    results.querySelector('.results-next-btn').addEventListener('click', () => {
      this.endLesson();
    });
  },

  /**
   * Render exam intro screen
   * @private
   */
  renderExamIntro() {
    const container = this.getContainer();
    container.innerHTML = `
      <div class="exam-intro">
        <h2>Mode Examen</h2>
        <div class="exam-rules">
          <p>⏱️ Temps limite: <strong>15 minutes</strong></p>
          <p>❓ Questions: <strong>20</strong></p>
          <p>🚫 Pas de retour en arrière</p>
          <p>📊 Score minimum: 80% pour réussir</p>
        </div>
        <button class="btn btn-primary exam-start-btn" aria-label="Start exam">
          Commencer l'examen
        </button>
      </div>
    `;

    container.querySelector('.exam-start-btn').addEventListener('click', () => {
      this.state.examsConfig.startTime = Date.now();
      this.state.examsConfig.questionsAnswered = 0;
      this.renderExercise(
        this.state.exercises[0],
        0,
        this.state.examsConfig.questionCount
      );
    });
  },

  /**
   * Render marathon intro screen
   * @private
   */
  renderMarathonIntro() {
    const container = this.getContainer();
    container.innerHTML = `
      <div class="marathon-intro">
        <h2>Mode Marathon</h2>
        <div class="marathon-rules">
          <p>🏃 Continuez jusqu'à 3 erreurs consécutives</p>
          <p>📈 Plus vous répondez juste, plus vos points augmentent</p>
          <p>🎯 Objectif: Battez votre meilleur score!</p>
        </div>
        <button class="btn btn-primary marathon-start-btn" aria-label="Start marathon">
          Commencer le marathon
        </button>
      </div>
    `;

    container.querySelector('.marathon-start-btn').addEventListener('click', () => {
      this.renderExercise(
        this.state.exercises[Math.floor(Math.random() * this.state.exercises.length)],
        0,
        '∞'
      );
    });
  },

  /**
   * Render daily challenge intro
   * @private
   */
  renderDailyChallengeIntro() {
    const container = this.getContainer();
    container.innerHTML = `
      <div class="challenge-intro">
        <h2>Défi du Jour</h2>
        <div class="challenge-rules">
          <p>⚡ 5 questions bonus</p>
          <p>🎁 Bonus XP si réussi</p>
          <p>⏰ Nouveau défi chaque jour</p>
        </div>
        <button class="btn btn-primary challenge-start-btn" aria-label="Start challenge">
          Relever le défi
        </button>
      </div>
    `;

    container.querySelector('.challenge-start-btn').addEventListener('click', () => {
      this.renderExercise(
        this.state.exercises[0],
        0,
        Math.min(5, this.state.exercises.length)
      );
    });
  },

  /**
   * Update exam timer display
   * @private
   */
  updateExamTimer() {
    const timerEl = this.getContainer().querySelector('#exam-timer');
    if (!timerEl) return;

    const now = Date.now();
    const elapsed = now - this.state.examsConfig.startTime;
    const remaining = Math.max(0, this.state.examsConfig.timeLimit - elapsed);
    const minutes = Math.floor(remaining / 60000);
    const seconds = Math.floor((remaining % 60000) / 1000);

    timerEl.textContent = `${minutes}:${seconds.toString().padStart(2, '0')}`;

    if (remaining <= 0) {
      this.onExamTimeout();
    } else {
      setTimeout(() => this.updateExamTimer(), 1000);
    }
  },

  /**
   * Handle exam timeout
   * @private
   */
  onExamTimeout() {
    alert('Temps écoulé !');
    this.renderResults();
  },

  /**
   * Initialize drag and drop functionality
   * @param {HTMLElement} container - Container with draggable elements
   * @param {object} options - Configuration options
   * @private
   */
  initDragDrop(container, options = {}) {
    const {
      leftClass = '',
      rightClass = '',
      verticalSort = false,
      horizontalSort = false,
      itemClass = '',
      lineColor = '#999'
    } = options;

    let draggedElement = null;
    const connections = [];

    // Handle desktop drag and drop
    const items = container.querySelectorAll('[draggable="true"]');
    items.forEach(item => {
      item.addEventListener('dragstart', (e) => {
        draggedElement = item;
        item.classList.add('dragging');
        e.dataTransfer.effectAllowed = 'move';
      });

      item.addEventListener('dragend', (e) => {
        item.classList.remove('dragging');
      });
    });

    // Drop zones
    if (verticalSort || horizontalSort) {
      const listContainer = container.querySelector('#classement-items') ||
                           container.querySelector('#timeline-events');
      if (listContainer) {
        listContainer.addEventListener('dragover', (e) => {
          e.preventDefault();
          e.dataTransfer.dropEffect = 'move';
        });

        items.forEach(item => {
          item.addEventListener('dragover', (e) => {
            e.preventDefault();
            const allItems = Array.from(listContainer.querySelectorAll('[draggable="true"]'));
            const afterElement = this.getDragAfterElement(listContainer, e.clientY || e.clientX);

            if (afterElement == null) {
              listContainer.appendChild(draggedElement);
            } else {
              listContainer.insertBefore(draggedElement, afterElement);
            }
          });
        });
      }
    }

    // Handle mobile touch drag and drop
    items.forEach(item => {
      this.handleTouchDrag(item, (dx, dy) => {
        // Simple touch reordering for lists
        if (verticalSort) {
          const siblings = Array.from(item.parentElement.children);
          const currentIndex = siblings.indexOf(item);
          if (dy < -10 && currentIndex > 0) {
            item.parentElement.insertBefore(item, siblings[currentIndex - 1]);
          } else if (dy > 10 && currentIndex < siblings.length - 1) {
            item.parentElement.insertBefore(item, siblings[currentIndex + 2]);
          }
        }
      });
    });
  },

  /**
   * Get element after which to insert dragged element
   * @private
   * @param {HTMLElement} container - Container element
   * @param {number} y - Y coordinate
   * @returns {HTMLElement|null} Element to insert before
   */
  getDragAfterElement(container, y) {
    const draggableElements = [...container.querySelectorAll('[draggable="true"]:not(.dragging)')];

    return draggableElements.reduce((closest, child) => {
      const box = child.getBoundingClientRect();
      const offset = y - box.top - box.height / 2;

      if (offset < 0 && offset > closest.offset) {
        return { offset: offset, element: child };
      } else {
        return closest;
      }
    }, { offset: Number.NEGATIVE_INFINITY }).element;
  },

  /**
   * Handle touch drag for mobile
   * @private
   * @param {HTMLElement} element - Element to drag
   * @param {function} callback - Callback with (dx, dy) deltas
   */
  handleTouchDrag(element, callback) {
    let startX = 0;
    let startY = 0;

    element.addEventListener('touchstart', (e) => {
      startX = e.touches[0].clientX;
      startY = e.touches[0].clientY;
    });

    element.addEventListener('touchmove', (e) => {
      const dx = e.touches[0].clientX - startX;
      const dy = e.touches[0].clientY - startY;
      callback(dx, dy);
    });

    element.addEventListener('touchend', () => {
      startX = 0;
      startY = 0;
    });
  },

  /**
   * Get matches from drag and drop matching
   * @private
   * @param {HTMLElement} container - Container
   * @returns {array} Array of matches
   */
  getMatchesFromDragDrop(container) {
    const matches = [];
    container.querySelectorAll('.association-term').forEach((term, idx) => {
      const connectedDef = container.querySelector(
        `.association-definition[data-connected-to="${idx}"]`
      );
      if (connectedDef) {
        matches.push({
          term: term.textContent,
          def: connectedDef.textContent
        });
      }
    });
    return matches;
  },

  /**
   * Create progress dot visualization
   * @param {number} current - Current position (0-based)
   * @param {number} total - Total number of items
   * @returns {string} HTML for progress dots
   */
  renderProgressDots(current, total) {
    let dots = '';
    for (let i = 0; i < total; i++) {
      dots += i === current
        ? '<span class="progress-dot active" aria-label="Current"></span>'
        : i < current
        ? '<span class="progress-dot completed" aria-label="Completed"></span>'
        : '<span class="progress-dot" aria-label="Upcoming"></span>';
    }
    return `<div class="progress-dots">${dots}</div>`;
  },

  /**
   * Play sound effect using Web Audio API
   * @param {string} type - 'correct' or 'incorrect'
   */
  playSound(type) {
    try {
      const audioContext = new (window.AudioContext || window.webkitAudioContext)();

      if (type === 'correct') {
        // Boop - sine wave
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();

        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);

        oscillator.frequency.value = 800;
        oscillator.type = 'sine';

        gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.2);

        oscillator.start(audioContext.currentTime);
        oscillator.stop(audioContext.currentTime + 0.2);
      } else {
        // Buzz - sawtooth wave
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();

        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);

        oscillator.frequency.value = 300;
        oscillator.type = 'sawtooth';

        gainNode.gain.setValueAtTime(0.2, audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.1);

        oscillator.start(audioContext.currentTime);
        oscillator.stop(audioContext.currentTime + 0.1);
      }
    } catch (e) {
      console.warn('Audio context not available:', e);
    }
  },

  /**
   * Format time in milliseconds to readable string
   * @param {number} ms - Time in milliseconds
   * @returns {string} Formatted time (e.g., "2:45")
   */
  formatTime(ms) {
    const totalSeconds = Math.floor(ms / 1000);
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  },

  /**
   * Trigger confetti animation on success
   * @private
   */
  triggerConfetti() {
    // Simple CSS-based confetti alternative
    const container = this.getContainer();
    const confetti = document.createElement('div');
    confetti.className = 'confetti';

    for (let i = 0; i < 30; i++) {
      const piece = document.createElement('div');
      piece.className = 'confetti-piece';
      piece.style.left = Math.random() * 100 + '%';
      piece.style.delay = Math.random() * 0.5 + 's';
      piece.style.animation = `fall ${2 + Math.random() * 1}s linear forwards`;
      confetti.appendChild(piece);
    }

    container.appendChild(confetti);
    setTimeout(() => confetti.remove(), 3000);
  },

  /**
   * Get main content container
   * @returns {HTMLElement} Container element
   */
  getContainer() {
    let container = document.querySelector('#lesson-container');
    if (!container) {
      container = document.createElement('div');
      container.id = 'lesson-container';
      document.body.appendChild(container);
    }
    return container;
  },

  /**
   * Cleanup and return to previous screen
   */
  endLesson() {
    console.log('Lesson ended. Final score:', this.state.score, '/', this.state.results.length);
    // Trigger callback or navigation
    if (window.onLessonComplete) {
      window.onLessonComplete({
        notionId: this.state.currentNotion.id,
        score: this.state.score,
        total: this.state.results.length,
        xpEarned: this.state.totalXP,
        mode: this.state.mode
      });
    }
    this.getContainer().innerHTML = '';
  }
};

// Export for module systems
if (typeof module !== 'undefined' && module.exports) {
  module.exports = window.Lessons;
}
