/**
 * FinanceQuest Spaced Repetition & Adaptive Learning Algorithm
 * Implements SM-2 algorithm with adaptive difficulty, prerequisite checking,
 * and intelligent session generation for finance education.
 */

window.Algorithm = (() => {
  // ============================================================================
  // 1. SM-2 IMPLEMENTATION
  // ============================================================================

  /**
   * Calculate new SM-2 state based on answer quality
   * @param {Object} state - Current state {easiness_factor, interval_days, repetitions, mastery_score}
   * @param {number} quality - Answer quality 0-5
   * @returns {Object} New state with updated values + next_review date
   */
  function calculateSM2(state, quality) {
    if (!state) {
      state = {
        easiness_factor: 2.5,
        interval_days: 0,
        repetitions: 0,
        mastery_score: 0
      };
    }

    quality = Math.max(0, Math.min(5, quality)); // Clamp 0-5
    const now = new Date();
    let newState = { ...state };

    if (quality < 3) {
      // Reset on failure
      newState.repetitions = 0;
      newState.interval_days = 1;
      // EF unchanged
      newState.mastery_score = Math.max(0, state.mastery_score - 10);
    } else {
      // Success
      newState.easiness_factor = state.easiness_factor +
        (0.1 - (5 - quality) * (0.08 + (5 - quality) * 0.02));
      newState.easiness_factor = Math.max(1.3, newState.easiness_factor);

      if (state.repetitions === 0) {
        newState.interval_days = 1;
      } else if (state.repetitions === 1) {
        newState.interval_days = 6;
      } else {
        newState.interval_days = Math.round(
          state.interval_days * newState.easiness_factor
        );
      }

      newState.repetitions = state.repetitions + 1;

      // Update mastery score
      if (quality >= 4) {
        newState.mastery_score = Math.min(100, state.mastery_score + 5);
      } else if (quality === 3) {
        newState.mastery_score = Math.min(100, state.mastery_score + 2);
      }
    }

    // Calculate next review date
    newState.next_review = new Date(
      now.getTime() + newState.interval_days * 24 * 60 * 60 * 1000
    );
    newState.last_reviewed = now;

    return newState;
  }

  // ============================================================================
  // 2. QUALITY CALCULATION
  // ============================================================================

  /**
   * Calculate quality score based on answer correctness and time
   * @param {boolean} correct - Was the answer correct
   * @param {number} timeMs - Time taken in milliseconds
   * @param {boolean} usedHint - Was a hint used
   * @returns {number} Quality 0-5
   */
  function calculateQuality(correct, timeMs, usedHint) {
    if (!correct) {
      return usedHint ? 0 : 1;
    }

    // Correct answer - quality based on time
    const seconds = timeMs / 1000;
    if (seconds < 5) {
      return 5;
    } else if (seconds <= 15) {
      return 4;
    } else {
      return 3;
    }
  }

  // ============================================================================
  // 3. PLACEMENT TEST
  // ============================================================================

  /**
   * Get placement test questions (20 questions across all categories)
   * @param {Array} allNotions - All available notions
   * @returns {Array} 20 selected questions for placement test
   */
  function getPlacementQuestions(allNotions) {
    if (!allNotions || allNotions.length === 0) {
      return [];
    }

    // Group by category
    const byCategory = {};
    allNotions.forEach(notion => {
      const cat = notion.category || 'uncategorized';
      if (!byCategory[cat]) byCategory[cat] = [];
      byCategory[cat].push(notion);
    });

    const selected = [];
    const categories = Object.keys(byCategory);

    // Distribute 20 questions across categories
    const questionsPerCat = Math.max(1, Math.floor(20 / categories.length));

    for (const cat of categories) {
      const notions = byCategory[cat];
      const count = Math.min(questionsPerCat, notions.length);
      for (let i = 0; i < count && selected.length < 20; i++) {
        const idx = Math.floor(Math.random() * notions.length);
        selected.push(notions[idx]);
      }
    }

    // Pad to 20 if needed
    while (selected.length < 20 && allNotions.length > 0) {
      const idx = Math.floor(Math.random() * allNotions.length);
      selected.push(allNotions[idx]);
    }

    return selected.slice(0, 20);
  }

  /**
   * Calculate starting level from placement test results
   * @param {Array} results - Array of {notion_id, correct, time_ms}
   * @param {Array} allNotions - All notions
   * @returns {Object} {starting_level, category_scores, recommended_notions}
   */
  function evaluatePlacement(results, allNotions) {
    if (!results || results.length === 0) {
      return {
        starting_level: 0,
        category_scores: {},
        recommended_notions: []
      };
    }

    const correct = results.filter(r => r.correct).length;
    const percentage = (correct / results.length) * 100;

    let startingLevel = 0;
    if (percentage > 76) {
      startingLevel = 'advanced';
    } else if (percentage > 51) {
      startingLevel = 3;
    } else if (percentage > 26) {
      startingLevel = 1;
    } else {
      startingLevel = 0;
    }

    // Calculate category scores
    const categoryScores = {};
    const notionMap = {};
    allNotions.forEach(n => {
      notionMap[n.id] = n;
    });

    results.forEach(result => {
      const notion = notionMap[result.notion_id];
      if (notion) {
        const cat = notion.category || 'uncategorized';
        if (!categoryScores[cat]) {
          categoryScores[cat] = { correct: 0, total: 0 };
        }
        categoryScores[cat].total++;
        if (result.correct) categoryScores[cat].correct++;
      }
    });

    // Find weakest categories for recommended notions
    const recommended = [];
    const weakCategories = Object.entries(categoryScores)
      .filter(([_, score]) => (score.correct / score.total) < 0.6)
      .sort((a, b) => (a[1].correct / a[1].total) - (b[1].correct / b[1].total))
      .slice(0, 3);

    for (const [cat] of weakCategories) {
      const notionsInCat = allNotions.filter(n => n.category === cat);
      notionsInCat.slice(0, 2).forEach(n => recommended.push(n.id));
    }

    return {
      starting_level: startingLevel,
      category_scores: categoryScores,
      recommended_notions: recommended
    };
  }

  // ============================================================================
  // 4. REVIEW SCHEDULER
  // ============================================================================

  /**
   * Get notions due for review today
   * @param {Array} knowledgeStates - User's knowledge states
   * @param {Array} allNotions - All notions
   * @returns {Array} Notions to review, sorted by priority
   */
  function getDueReviews(knowledgeStates, allNotions) {
    if (!knowledgeStates || !allNotions) {
      return [];
    }

    const now = new Date();
    const stateMap = {};
    knowledgeStates.forEach(state => {
      stateMap[state.notion_id] = state;
    });

    const dueNotions = allNotions.filter(notion => {
      const state = stateMap[notion.id];
      if (!state || !state.next_review) return false;
      return new Date(state.next_review) <= now;
    });

    // Sort by:
    // 1. Overdue (next_review most in past)
    // 2. Lower mastery score (need more help)
    dueNotions.sort((a, b) => {
      const stateA = stateMap[a.id];
      const stateB = stateMap[b.id];
      const daysOverdueA = (now - new Date(stateA.next_review)) / (24 * 60 * 60 * 1000);
      const daysOverdueB = (now - new Date(stateB.next_review)) / (24 * 60 * 60 * 1000);

      if (daysOverdueB !== daysOverdueA) {
        return daysOverdueB - daysOverdueA;
      }
      return stateB.mastery_score - stateA.mastery_score;
    });

    return dueNotions;
  }

  /**
   * Get next recommended notion to study (new or review)
   * @param {Array} knowledgeStates - User's knowledge states
   * @param {Array} allNotions - All notions
   * @returns {Object} {notion, isReview, reason}
   */
  function getNextRecommendation(knowledgeStates, allNotions) {
    if (!allNotions || allNotions.length === 0) {
      return { notion: null, isReview: false, reason: 'no_notions_available' };
    }

    const stateMap = {};
    knowledgeStates.forEach(state => {
      stateMap[state.notion_id] = state;
    });

    const now = new Date();

    // Get due reviews
    const dueReviews = getDueReviews(knowledgeStates, allNotions);

    // Calculate review vs new ratio
    const reviewsNeeded = dueReviews.length;
    const totalAnswersToday = knowledgeStates.reduce((sum, state) => {
      if (state.last_reviewed && state.last_reviewed.split('T')[0] === now.toISOString().split('T')[0]) {
        return sum + 1;
      }
      return sum;
    }, 0);

    const targetReviewRatio = 0.4; // 40% reviews
    const targetNewRatio = 0.6;   // 60% new

    // Decide whether to recommend review or new
    const reviewRatio = totalAnswersToday > 0
      ? reviewsNeeded / (reviewsNeeded + (allNotions.length - knowledgeStates.length))
      : 0;

    if (reviewsNeeded > 0 && reviewRatio < targetReviewRatio) {
      return {
        notion: dueReviews[0],
        isReview: true,
        reason: 'due_for_review'
      };
    }

    // Find best new notion
    const newNotions = allNotions.filter(notion => !stateMap[notion.id]);
    const learned = allNotions.filter(notion => {
      const state = stateMap[notion.id];
      return state && state.mastery_score > 85;
    });

    // Block high-mastery notions if others below 50%
    const needsHelp = allNotions.filter(notion => {
      const state = stateMap[notion.id];
      return state && state.mastery_score < 50;
    });

    if (needsHelp.length > 0 && learned.length > 0) {
      // Don't focus on high mastery if others need help
      const newOrWeakNotions = newNotions.concat(
        allNotions.filter(notion => {
          const state = stateMap[notion.id];
          return state && state.mastery_score < 50;
        })
      );

      if (newOrWeakNotions.length > 0) {
        return {
          notion: newOrWeakNotions[0],
          isReview: false,
          reason: 'weak_area_or_new'
        };
      }
    }

    if (newNotions.length > 0) {
      return {
        notion: newNotions[0],
        isReview: false,
        reason: 'new_notion'
      };
    }

    if (dueReviews.length > 0) {
      return {
        notion: dueReviews[0],
        isReview: true,
        reason: 'due_for_review'
      };
    }

    return {
      notion: null,
      isReview: false,
      reason: 'all_mastered'
    };
  }

  // ============================================================================
  // 5. DEPENDENCY CHECKER
  // ============================================================================

  /**
   * Check if a notion's prerequisites are met
   * @param {string} notionId - The notion ID to check
   * @param {Array} knowledgeStates - User's knowledge states
   * @param {Array} allNotions - All notions
   * @returns {Object} {met: boolean, missing: [notion_ids]}
   */
  function checkPrerequisites(notionId, knowledgeStates, allNotions) {
    const notion = allNotions.find(n => n.id === notionId);
    if (!notion || !notion.prerequisites || notion.prerequisites.length === 0) {
      return { met: true, missing: [] };
    }

    const stateMap = {};
    knowledgeStates.forEach(state => {
      stateMap[state.notion_id] = state;
    });

    const missing = [];
    for (const prereqId of notion.prerequisites) {
      const state = stateMap[prereqId];
      if (!state || state.mastery_score < 60) {
        missing.push(prereqId);
      }
    }

    return {
      met: missing.length === 0,
      missing: missing
    };
  }

  // ============================================================================
  // 6. DIFFICULTY ADAPTER
  // ============================================================================

  /**
   * Detect learning gaps and suggest remediation
   * @param {Array} recentResults - Last 10 answers
   * @param {Array} knowledgeStates - User's knowledge states
   * @param {Array} allNotions - All notions
   * @returns {Array} Suggested prerequisite notions to review
   */
  function detectGaps(recentResults, knowledgeStates, allNotions) {
    if (!recentResults || recentResults.length < 3) {
      return [];
    }

    // Find notions with recent low-quality answers
    const recentQuality = {};
    recentResults.slice(-10).forEach(result => {
      if (!recentQuality[result.notion_id]) {
        recentQuality[result.notion_id] = [];
      }
      recentQuality[result.notion_id].push(result.quality || 0);
    });

    const stateMap = {};
    knowledgeStates.forEach(state => {
      stateMap[state.notion_id] = state;
    });

    const suggestedFixes = [];

    for (const [notionId, qualities] of Object.entries(recentQuality)) {
      const avgQuality = qualities.reduce((a, b) => a + b, 0) / qualities.length;

      if (avgQuality < 2.5) {
        const notion = allNotions.find(n => n.id === notionId);
        if (notion && notion.prerequisites) {
          // Check if prerequisites need review
          for (const prereqId of notion.prerequisites) {
            const prereqState = stateMap[prereqId];
            if (prereqState && prereqState.mastery_score < 70) {
              const prereqNotion = allNotions.find(n => n.id === prereqId);
              if (prereqNotion && !suggestedFixes.includes(prereqId)) {
                suggestedFixes.push(prereqId);
              }
            }
          }
        }
      }
    }

    return suggestedFixes;
  }

  /**
   * Select exercise type avoiding repetition
   * @param {Array} recentTypes - Last 3 exercise types used
   * @param {Array} availableExercises - Exercises for current notion
   * @returns {Object} Selected exercise
   */
  function selectExercise(recentTypes, availableExercises) {
    if (!availableExercises || availableExercises.length === 0) {
      return null;
    }

    if (!recentTypes || recentTypes.length === 0) {
      return availableExercises[0];
    }

    // Find exercise type not in recent 3
    const availableUnused = availableExercises.filter(
      ex => !recentTypes.includes(ex.type)
    );

    if (availableUnused.length > 0) {
      return availableUnused[Math.floor(Math.random() * availableUnused.length)];
    }

    // If all types recently used, pick least recent
    const typeFreq = {};
    recentTypes.forEach(type => {
      typeFreq[type] = (typeFreq[type] || 0) + 1;
    });

    const bestType = availableExercises.reduce((best, ex) => {
      const freq = typeFreq[ex.type] || 0;
      const bestFreq = typeFreq[best.type] || 0;
      return freq < bestFreq ? ex : best;
    });

    return bestType;
  }

  // ============================================================================
  // 7. SESSION MANAGER
  // ============================================================================

  /**
   * Generate a study session (mix of reviews and new content)
   * @param {string} mode - "lesson"|"review"|"exam"|"marathon"|"daily_challenge"
   * @param {Array} knowledgeStates - User's knowledge states
   * @param {Array} allNotions - All notions
   * @param {Object} options - {category, difficulty, count}
   * @returns {Array} Ordered list of {notion, exercise, isReview}
   */
  function generateSession(mode, knowledgeStates, allNotions, options) {
    if (!allNotions || allNotions.length === 0) {
      return [];
    }

    options = options || {};
    const stateMap = {};
    knowledgeStates.forEach(state => {
      stateMap[state.notion_id] = state;
    });

    let session = [];

    if (mode === 'lesson') {
      // Theory slides + 4-7 exercises from one notion
      const notion = options.notion || allNotions[0];
      const exercises = (notion.exercises || []).slice(0, 7);

      session.push({
        type: 'theory_slides',
        notion: notion,
        isReview: false
      });

      for (const exercise of exercises) {
        session.push({
          type: 'exercise',
          notion: notion,
          exercise: exercise,
          isReview: false
        });
      }

    } else if (mode === 'review') {
      // Exercises only on SM-2 due notions
      const dueNotions = getDueReviews(knowledgeStates, allNotions);
      const count = options.count || dueNotions.length;

      for (let i = 0; i < Math.min(count, dueNotions.length); i++) {
        const notion = dueNotions[i];
        const exercise = (notion.exercises && notion.exercises.length > 0)
          ? notion.exercises[Math.floor(Math.random() * notion.exercises.length)]
          : null;

        if (exercise) {
          session.push({
            type: 'exercise',
            notion: notion,
            exercise: exercise,
            isReview: true
          });
        }
      }

    } else if (mode === 'exam') {
      // 20 timed questions across categories (15 min)
      const selectedNotions = [];
      const categoryFilter = options.category;

      const filtered = categoryFilter
        ? allNotions.filter(n => n.category === categoryFilter)
        : allNotions;

      // Spread across notions
      for (let i = 0; i < 20 && filtered.length > 0; i++) {
        const notion = filtered[Math.floor(Math.random() * filtered.length)];
        selectedNotions.push(notion);
      }

      for (const notion of selectedNotions) {
        const exercise = (notion.exercises && notion.exercises.length > 0)
          ? notion.exercises[Math.floor(Math.random() * notion.exercises.length)]
          : null;

        if (exercise) {
          session.push({
            type: 'timed_exercise',
            notion: notion,
            exercise: exercise,
            isReview: stateMap[notion.id] ? true : false,
            timeLimit: 45000 // 45 seconds per question
          });
        }
      }

    } else if (mode === 'marathon') {
      // Endless until 3 consecutive errors
      const selectedNotions = [];
      const categoryFilter = options.category;

      const filtered = categoryFilter
        ? allNotions.filter(n => n.category === categoryFilter)
        : allNotions;

      // Generate until caller stops based on 3 consecutive errors
      let count = 0;
      while (count < (options.count || 50)) {
        const notion = filtered[Math.floor(Math.random() * filtered.length)];
        const exercise = (notion.exercises && notion.exercises.length > 0)
          ? notion.exercises[Math.floor(Math.random() * notion.exercises.length)]
          : null;

        if (exercise) {
          session.push({
            type: 'exercise',
            notion: notion,
            exercise: exercise,
            isReview: stateMap[notion.id] ? true : false
          });
          count++;
        }
      }

    } else if (mode === 'daily_challenge') {
      // 5 bonus questions, varied difficulty
      const allDifficulties = ['easy', 'medium', 'hard'];
      const difficulties = options.difficulties || allDifficulties;

      for (let i = 0; i < 5 && allNotions.length > 0; i++) {
        const difficulty = difficulties[i % difficulties.length];
        const notion = allNotions[Math.floor(Math.random() * allNotions.length)];

        const exercises = (notion.exercises || []).filter(
          ex => ex.difficulty === difficulty
        );
        const exercise = exercises.length > 0
          ? exercises[Math.floor(Math.random() * exercises.length)]
          : (notion.exercises && notion.exercises.length > 0)
            ? notion.exercises[Math.floor(Math.random() * notion.exercises.length)]
            : null;

        if (exercise) {
          session.push({
            type: 'exercise',
            notion: notion,
            exercise: exercise,
            isReview: stateMap[notion.id] ? true : false,
            bonus: true
          });
        }
      }
    }

    return session;
  }

  // ============================================================================
  // PUBLIC API
  // ============================================================================

  return {
    calculateSM2,
    calculateQuality,
    getPlacementQuestions,
    evaluatePlacement,
    getDueReviews,
    getNextRecommendation,
    checkPrerequisites,
    detectGaps,
    selectExercise,
    generateSession
  };
})();
