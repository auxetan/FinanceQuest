/**
 * FinanceQuest Glossary Module
 * Searchable bilingual finance dictionary with flashcard-style expansion
 * Integrates with SM-2 spaced repetition system for term learning
 */

window.Glossary = {
  container: null,
  termList: [],
  displayedTerms: [],
  allTerms: [],
  currentLanguage: 'FR→EN',
  currentCategory: 'All',
  searchDebounceTimer: null,
  expandedTermId: null,

  /**
   * Initialize glossary
   * Build term list and render interface
   */
  init() {
    this.buildTermList();
    this.render();
  },

  /**
   * Render the glossary page
   */
  render() {
    // Clear existing glossary if any
    const existing = document.getElementById('glossary-container');
    if (existing) existing.remove();

    // Create main container
    this.container = document.createElement('div');
    this.container.id = 'glossary-container';
    this.container.className = 'glossary-container';
    this.container.style.cssText = `
      display: flex;
      height: 100vh;
      background: white;
    `;

    // Left sidebar (alphabetical index)
    const sidebar = this.renderAlphabetSidebar();
    this.container.appendChild(sidebar);

    // Main content area
    const mainContent = document.createElement('div');
    mainContent.className = 'glossary-main';
    mainContent.style.cssText = `
      flex: 1;
      display: flex;
      flex-direction: column;
      overflow: hidden;
    `;

    // Search and filters header
    const header = this.renderSearchBar();
    mainContent.appendChild(header);

    // Term list container (scrollable)
    const listContainer = document.createElement('div');
    listContainer.className = 'glossary-list-container';
    listContainer.style.cssText = `
      flex: 1;
      overflow-y: auto;
      padding: 16px;
    `;
    this.renderTermList(this.displayedTerms);
    this.displayedTerms.forEach(term => {
      const card = this.renderTermCard(term);
      listContainer.appendChild(card);
    });

    mainContent.appendChild(listContainer);
    this.container.appendChild(mainContent);

    // Append to DOM
    const target = document.getElementById('app') || document.body;
    target.appendChild(this.container);
  },

  /**
   * Build term list from all notions
   * Aggregates terms across all notions and deduplicates
   */
  buildTermList() {
    const allNotionCards = [];
    const termMap = new Map(); // For deduplication

    // Collect all cards from all notions
    if (window.FinanceData?.notions) {
      window.FinanceData.notions.forEach(notion => {
        if (notion.cards && Array.isArray(notion.cards)) {
          notion.cards.forEach(card => {
            if (card.termFR || card.termEN) {
              const key = `${card.termFR || ''}-${card.termEN || ''}`;
              if (!termMap.has(key)) {
                termMap.set(key, {
                  id: `term-${Math.random().toString(36).substr(2, 9)}`,
                  termFR: card.termFR || '',
                  termEN: card.termEN || '',
                  definitionFR: card.definitionFR || card.definition || '',
                  definitionEN: card.definitionEN || card.definition || '',
                  category: card.category || notion.category || 'General',
                  difficulty: card.difficulty || 'Débutant',
                  notion_id: card.id || notion.id,
                  learned: false
                });
              }
            }
          });
        }
      });
    }

    this.allTerms = Array.from(termMap.values());
    this.displayedTerms = [...this.allTerms];
    this.termList = this.allTerms;
  },

  /**
   * Render search bar + filters
   * @returns {HTMLElement} Header element
   */
  renderSearchBar() {
    const header = document.createElement('div');
    header.className = 'glossary-header';
    header.style.cssText = `
      padding: 16px;
      border-bottom: 1px solid #e0e0e0;
      background: white;
      position: sticky;
      top: 0;
      z-index: 10;
    `;

    // Search input
    const searchContainer = document.createElement('div');
    searchContainer.style.cssText = 'margin-bottom: 12px;';

    const searchInput = document.createElement('input');
    searchInput.type = 'text';
    searchInput.className = 'glossary-search-input';
    searchInput.placeholder = 'Search terms...';
    searchInput.style.cssText = `
      width: 100%;
      padding: 10px 12px;
      border: 1px solid #ddd;
      border-radius: 6px;
      font-size: 14px;
      font-family: inherit;
    `;
    searchInput.addEventListener('input', (e) => {
      clearTimeout(this.searchDebounceTimer);
      this.searchDebounceTimer = setTimeout(() => {
        this.searchTerms(e.target.value);
      }, 200);
    });
    searchContainer.appendChild(searchInput);
    header.appendChild(searchContainer);

    // Filters row
    const filterRow = document.createElement('div');
    filterRow.style.cssText = 'display: flex; gap: 12px; flex-wrap: wrap;';

    // Language toggle
    const langLabel = document.createElement('label');
    langLabel.style.cssText = 'font-size: 12px; display: flex; align-items: center; gap: 6px;';
    langLabel.innerHTML = '<span>Display:</span>';

    const langSelect = document.createElement('select');
    langSelect.className = 'glossary-language-select';
    langSelect.style.cssText = 'padding: 6px 10px; border: 1px solid #ddd; border-radius: 4px; font-size: 12px;';
    langSelect.innerHTML = `
      <option value="FR→EN">FR → EN</option>
      <option value="EN→FR">EN → FR</option>
    `;
    langSelect.value = this.currentLanguage;
    langSelect.addEventListener('change', (e) => {
      this.currentLanguage = e.target.value;
      this.toggleLanguage();
    });
    langLabel.appendChild(langSelect);
    filterRow.appendChild(langLabel);

    // Category filter
    const catLabel = document.createElement('label');
    catLabel.style.cssText = 'font-size: 12px; display: flex; align-items: center; gap: 6px;';
    catLabel.innerHTML = '<span>Category:</span>';

    const catSelect = document.createElement('select');
    catSelect.className = 'glossary-category-select';
    catSelect.style.cssText = 'padding: 6px 10px; border: 1px solid #ddd; border-radius: 4px; font-size: 12px;';

    // Build category options
    const categories = new Set(['All']);
    this.allTerms.forEach(term => categories.add(term.category));

    catSelect.innerHTML = Array.from(categories)
      .map(cat => `<option value="${cat}">${cat}</option>`)
      .join('');

    catSelect.value = this.currentCategory;
    catSelect.addEventListener('change', (e) => {
      this.filterByCategory(e.target.value);
    });
    catLabel.appendChild(catSelect);
    filterRow.appendChild(catLabel);

    header.appendChild(filterRow);

    return header;
  },

  /**
   * Render alphabetical sidebar for quick navigation
   * @returns {HTMLElement} Sidebar element
   */
  renderAlphabetSidebar() {
    const sidebar = document.createElement('div');
    sidebar.className = 'glossary-sidebar';
    sidebar.style.cssText = `
      width: 50px;
      background: #f5f5f5;
      border-right: 1px solid #e0e0e0;
      display: flex;
      flex-direction: column;
      align-items: center;
      padding: 8px 0;
      overflow-y: auto;
    `;

    const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');
    alphabet.forEach(letter => {
      const btn = document.createElement('button');
      btn.className = 'glossary-alphabet-btn';
      btn.textContent = letter;
      btn.style.cssText = `
        background: transparent;
        border: none;
        color: #666;
        font-size: 11px;
        padding: 4px;
        cursor: pointer;
        font-weight: 500;
        transition: color 0.2s;
      `;
      btn.addEventListener('click', () => {
        this.scrollToLetter(letter);
      });
      btn.addEventListener('mouseenter', () => {
        btn.style.color = '#2196F3';
      });
      btn.addEventListener('mouseleave', () => {
        btn.style.color = '#666';
      });
      sidebar.appendChild(btn);
    });

    return sidebar;
  },

  /**
   * Render term list
   * @param {Array} terms - Array of term objects
   */
  renderTermList(terms) {
    // Terms are rendered in renderTermCard which is called per term
  },

  /**
   * Render single term card
   * @param {Object} term - Term object
   * @returns {HTMLElement} Term card element
   */
  renderTermCard(term) {
    const card = document.createElement('div');
    card.className = 'glossary-term-card';
    card.id = `term-${term.id}`;
    card.style.cssText = `
      background: white;
      border: 1px solid #e0e0e0;
      border-radius: 8px;
      padding: 16px;
      margin-bottom: 12px;
      cursor: pointer;
      transition: all 0.3s ease;
    `;
    card.addEventListener('mouseenter', () => {
      card.style.boxShadow = '0 2px 8px rgba(0,0,0,0.1)';
    });
    card.addEventListener('mouseleave', () => {
      card.style.boxShadow = 'none';
    });

    // Front side (collapsed view)
    const frontSide = document.createElement('div');
    frontSide.className = 'glossary-card-front';
    frontSide.style.cssText = 'display: flex; justify-content: space-between; align-items: flex-start; gap: 12px;';

    const termTexts = document.createElement('div');
    termTexts.style.cssText = 'flex: 1;';

    const primaryTerm = document.createElement('h3');
    primaryTerm.style.cssText = 'margin: 0 0 4px 0; font-size: 16px; font-weight: 600;';

    if (this.currentLanguage === 'FR→EN') {
      primaryTerm.textContent = term.termFR;
      const secondaryTerm = document.createElement('p');
      secondaryTerm.style.cssText = 'margin: 0 0 8px 0; color: #999; font-size: 13px;';
      secondaryTerm.textContent = term.termEN;
      termTexts.appendChild(primaryTerm);
      termTexts.appendChild(secondaryTerm);
    } else {
      primaryTerm.textContent = term.termEN;
      const secondaryTerm = document.createElement('p');
      secondaryTerm.style.cssText = 'margin: 0 0 8px 0; color: #999; font-size: 13px;';
      secondaryTerm.textContent = term.termFR;
      termTexts.appendChild(primaryTerm);
      termTexts.appendChild(secondaryTerm);
    }

    // Meta info (category + difficulty)
    const metaContainer = document.createElement('div');
    metaContainer.style.cssText = 'display: flex; gap: 6px; flex-wrap: wrap; margin-top: 4px;';

    const categoryChip = document.createElement('span');
    categoryChip.className = 'chip chip-category';
    categoryChip.style.cssText = `
      background: #e3f2fd;
      color: #1976d2;
      padding: 3px 8px;
      border-radius: 10px;
      font-size: 10px;
      font-weight: 500;
    `;
    categoryChip.textContent = term.category;
    metaContainer.appendChild(categoryChip);

    const difficultySpan = document.createElement('span');
    difficultySpan.style.cssText = 'color: #ff9800; font-size: 11px;';
    const starCount = term.difficulty === 'Débutant' ? 1 : term.difficulty === 'Intermédiaire' ? 2 : 3;
    difficultySpan.textContent = '★'.repeat(starCount) + '☆'.repeat(3 - starCount);
    metaContainer.appendChild(difficultySpan);

    termTexts.appendChild(metaContainer);
    frontSide.appendChild(termTexts);

    // Expand button icon
    const expandIcon = document.createElement('span');
    expandIcon.style.cssText = `
      color: #2196F3;
      font-size: 18px;
      font-weight: bold;
      flex-shrink: 0;
    `;
    expandIcon.textContent = '▼';
    frontSide.appendChild(expandIcon);

    card.appendChild(frontSide);

    // Back side (expanded view, hidden initially)
    const backSide = document.createElement('div');
    backSide.className = 'glossary-card-back';
    backSide.style.cssText = `
      display: none;
      margin-top: 16px;
      padding-top: 16px;
      border-top: 1px solid #f0f0f0;
    `;

    const definition = document.createElement('p');
    definition.style.cssText = 'margin: 0 0 12px 0; color: #333; line-height: 1.5; font-size: 14px;';

    if (this.currentLanguage === 'FR→EN') {
      definition.textContent = term.definitionFR;
    } else {
      definition.textContent = term.definitionEN;
    }
    backSide.appendChild(definition);

    // Mark as learned button
    const learnedBtn = document.createElement('button');
    learnedBtn.className = 'glossary-learned-btn';
    learnedBtn.style.cssText = `
      background: #4CAF50;
      color: white;
      border: none;
      padding: 8px 16px;
      border-radius: 4px;
      cursor: pointer;
      font-size: 12px;
      font-weight: 500;
      transition: background 0.2s;
    `;
    learnedBtn.textContent = term.learned ? '✓ Learned' : 'Mark as Learned';
    learnedBtn.addEventListener('mouseenter', () => {
      learnedBtn.style.background = term.learned ? '#45a049' : '#45a049';
    });
    learnedBtn.addEventListener('mouseleave', () => {
      learnedBtn.style.background = term.learned ? '#4CAF50' : '#4CAF50';
    });
    learnedBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      this.markTermLearned(term.notion_id);
      term.learned = !term.learned;
      learnedBtn.textContent = term.learned ? '✓ Learned' : 'Mark as Learned';
    });
    backSide.appendChild(learnedBtn);

    card.appendChild(backSide);

    // Click to expand/collapse
    card.addEventListener('click', () => {
      this.expandTerm(term.id);
    });

    return card;
  },

  /**
   * Expand term to show full definition (flashcard flip)
   * @param {string} termId - Term ID
   */
  expandTerm(termId) {
    // Close previously expanded term if different
    if (this.expandedTermId && this.expandedTermId !== termId) {
      const prevCard = document.querySelector(`#term-${this.expandedTermId}`);
      if (prevCard) {
        const prevBack = prevCard.querySelector('.glossary-card-back');
        const prevFront = prevCard.querySelector('.glossary-card-front');
        const prevIcon = prevCard.querySelector('.glossary-card-front span:last-child');
        if (prevBack && prevFront) {
          prevBack.style.display = 'none';
          prevIcon.textContent = '▼';
        }
      }
    }

    // Toggle current term
    const currentCard = document.querySelector(`#term-${termId}`);
    if (currentCard) {
      const backSide = currentCard.querySelector('.glossary-card-back');
      const icon = currentCard.querySelector('.glossary-card-front span:last-child');

      if (backSide.style.display === 'none') {
        backSide.style.display = 'block';
        icon.textContent = '▲';
        this.expandedTermId = termId;
      } else {
        backSide.style.display = 'none';
        icon.textContent = '▼';
        this.expandedTermId = null;
      }
    }
  },

  /**
   * Search/filter terms
   * @param {string} query - Search query
   */
  searchTerms(query) {
    const lowerQuery = query.toLowerCase();

    this.displayedTerms = this.allTerms.filter(term => {
      const matchesFR = term.termFR.toLowerCase().includes(lowerQuery);
      const matchesEN = term.termEN.toLowerCase().includes(lowerQuery);
      const matchesCat = this.currentCategory === 'All' || term.category === this.currentCategory;

      return (matchesFR || matchesEN) && matchesCat;
    });

    this.reRenderTermList();
  },

  /**
   * Filter by category
   * @param {string} category - Category name
   */
  filterByCategory(category) {
    this.currentCategory = category;

    if (category === 'All') {
      this.displayedTerms = [...this.allTerms];
    } else {
      this.displayedTerms = this.allTerms.filter(term => term.category === category);
    }

    this.reRenderTermList();
  },

  /**
   * Toggle display language
   */
  toggleLanguage() {
    this.reRenderTermList();
  },

  /**
   * Handle "mark as learned"
   * Integrates with SM-2 spaced repetition system
   * @param {string} notionId - Notion card ID
   */
  markTermLearned(notionId) {
    // Persist to localStorage
    const learned = localStorage.getItem('glossary-learned') || '[]';
    const learnedIds = JSON.parse(learned);

    if (!learnedIds.includes(notionId)) {
      learnedIds.push(notionId);
      localStorage.setItem('glossary-learned', JSON.stringify(learnedIds));
    }

    // Integrate with SM-2 spaced repetition
    if (window.DB && window.DB.markCardLearned) {
      window.DB.markCardLearned(notionId);
    }
  },

  /**
   * Scroll to terms starting with letter
   * @param {string} letter - Letter to scroll to
   */
  scrollToLetter(letter) {
    const listContainer = document.querySelector('.glossary-list-container');
    if (!listContainer) return;

    const cards = listContainer.querySelectorAll('.glossary-term-card');
    let targetCard = null;

    cards.forEach(card => {
      const term = card.textContent;
      if (term && term.toUpperCase().charAt(0) === letter) {
        targetCard = card;
      }
    });

    if (targetCard) {
      targetCard.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  },

  /**
   * Re-render term list after search/filter
   */
  reRenderTermList() {
    const listContainer = document.querySelector('.glossary-list-container');
    if (!listContainer) return;

    // Clear existing cards
    listContainer.innerHTML = '';

    // Render filtered terms
    this.displayedTerms.forEach(term => {
      const card = this.renderTermCard(term);
      listContainer.appendChild(card);
    });
  }
};
