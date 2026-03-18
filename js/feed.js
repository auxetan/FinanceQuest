/**
 * FinanceQuest Feed Module
 * TikTok/Reels-style vertical video feed for finance education
 * Provides scroll-snap interface with interactive cards and lazy-loaded YouTube embeds
 */

window.Feed = {
  container: null,
  scrollContainer: null,
  currentLanguage: 'All',
  currentDifficulty: 'All',
  favoriteVideos: new Set(),
  learnedVideos: new Set(),
  loadedIframes: new Set(),

  /**
   * Initialize the feed
   * Load saved favorites/learned videos and render interface
   */
  init() {
    // Load persisted data
    this.loadFavoritesAndLearned();

    // Render the feed
    this.render();

    // Attach scroll handler for lazy loading
    this.attachScrollHandler();
  },

  /**
   * Render the feed container with filters
   */
  render() {
    // Clear existing feed if any
    const existing = document.getElementById('feed-container');
    if (existing) existing.remove();

    // Create main feed container
    this.container = document.createElement('div');
    this.container.id = 'feed-container';
    this.container.className = 'feed-container';

    // Create filters section
    const filterSection = this.renderFilters();

    // Create scroll container with snap
    this.scrollContainer = document.createElement('div');
    this.scrollContainer.className = 'feed-scroll-container';
    this.scrollContainer.style.cssText = `
      height: calc(100vh - 80px);
      overflow-y: scroll;
      scroll-snap-type: y mandatory;
      scroll-behavior: smooth;
    `;

    // Render video cards
    const filteredVideos = this.getFilteredVideos();
    filteredVideos.forEach((video, index) => {
      const card = this.renderVideoCard(video, index);
      this.scrollContainer.appendChild(card);
    });

    this.container.appendChild(filterSection);
    this.container.appendChild(this.scrollContainer);

    // Append to body (or specific target)
    const target = document.getElementById('app') || document.body;
    target.appendChild(this.container);
  },

  /**
   * Render filters at the top
   * @returns {HTMLElement} Filter section
   */
  renderFilters() {
    const filterSection = document.createElement('div');
    filterSection.className = 'feed-filters';
    filterSection.style.cssText = `
      padding: 16px;
      background: white;
      border-bottom: 1px solid #e0e0e0;
      display: flex;
      gap: 12px;
      position: sticky;
      top: 0;
      z-index: 10;
    `;

    // Language filter
    const langLabel = document.createElement('label');
    langLabel.style.cssText = 'font-size: 12px; display: flex; align-items: center; gap: 8px;';
    langLabel.innerHTML = '<span>Language:</span>';

    const langSelect = document.createElement('select');
    langSelect.className = 'filter-select';
    langSelect.style.cssText = 'padding: 6px 10px; border: 1px solid #ddd; border-radius: 4px;';
    langSelect.innerHTML = `
      <option value="All">All</option>
      <option value="FR">French</option>
      <option value="EN">English</option>
    `;
    langSelect.value = this.currentLanguage;
    langSelect.addEventListener('change', (e) => {
      this.currentLanguage = e.target.value;
      this.applyFilters(this.currentLanguage, this.currentDifficulty);
    });
    langLabel.appendChild(langSelect);

    // Difficulty filter
    const diffLabel = document.createElement('label');
    diffLabel.style.cssText = 'font-size: 12px; display: flex; align-items: center; gap: 8px;';
    diffLabel.innerHTML = '<span>Difficulty:</span>';

    const diffSelect = document.createElement('select');
    diffSelect.className = 'filter-select';
    diffSelect.style.cssText = 'padding: 6px 10px; border: 1px solid #ddd; border-radius: 4px;';
    diffSelect.innerHTML = `
      <option value="All">All</option>
      <option value="Débutant">Débutant</option>
      <option value="Intermédiaire">Intermédiaire</option>
      <option value="Avancé">Avancé</option>
    `;
    diffSelect.value = this.currentDifficulty;
    diffSelect.addEventListener('change', (e) => {
      this.currentDifficulty = e.target.value;
      this.applyFilters(this.currentLanguage, this.currentDifficulty);
    });
    diffLabel.appendChild(diffSelect);

    filterSection.appendChild(langLabel);
    filterSection.appendChild(diffLabel);

    return filterSection;
  },

  /**
   * Render a single video card
   * @param {Object} video - Video data object
   * @param {number} index - Card index
   * @returns {HTMLElement} Video card element
   */
  renderVideoCard(video, index) {
    const card = document.createElement('div');
    card.className = 'feed-video-card';
    card.id = `video-card-${video.id}`;
    card.style.cssText = `
      height: 100vh;
      flex-shrink: 0;
      scroll-snap-align: start;
      position: relative;
      background: #000;
      overflow: hidden;
    `;

    // YouTube iframe wrapper
    const iframeWrapper = document.createElement('div');
    iframeWrapper.className = 'video-iframe-wrapper';
    iframeWrapper.style.cssText = `
      width: 100%;
      height: 100%;
      position: relative;
    `;

    // Lazy-load placeholder
    const placeholder = document.createElement('div');
    placeholder.className = 'video-placeholder';
    placeholder.style.cssText = `
      width: 100%;
      height: 100%;
      background: #1a1a1a;
      display: flex;
      align-items: center;
      justify-content: center;
      color: #666;
      font-size: 14px;
    `;
    placeholder.textContent = 'Loading video...';
    iframeWrapper.appendChild(placeholder);

    // Store video ID for lazy loading
    card.setAttribute('data-video-id', video.id);
    card.setAttribute('data-youtube-id', video.youtubeId);
    card.setAttribute('data-index', index);

    card.appendChild(iframeWrapper);

    // Gradient overlay at bottom for text readability
    const overlay = document.createElement('div');
    overlay.className = 'feed-card-overlay';
    overlay.style.cssText = `
      position: absolute;
      bottom: 0;
      left: 0;
      right: 0;
      height: 280px;
      background: linear-gradient(180deg, rgba(0,0,0,0) 0%, rgba(0,0,0,0.3) 30%, rgba(0,0,0,0.8) 100%);
      z-index: 2;
      padding: 20px;
      padding-bottom: 80px;
      display: flex;
      flex-direction: column;
      justify-content: flex-end;
    `;

    // Title
    const title = document.createElement('h3');
    title.className = 'feed-card-title';
    title.style.cssText = 'margin: 0 0 8px 0; color: white; font-size: 16px; font-weight: 600;';
    title.textContent = video.title;
    overlay.appendChild(title);

    // Channel name
    const channel = document.createElement('p');
    channel.className = 'feed-card-channel';
    channel.style.cssText = 'margin: 0 0 12px 0; color: #ccc; font-size: 13px;';
    channel.textContent = video.channel;
    overlay.appendChild(channel);

    // Meta info (category + difficulty)
    const metaContainer = document.createElement('div');
    metaContainer.className = 'feed-card-meta';
    metaContainer.style.cssText = 'display: flex; gap: 8px; align-items: center; flex-wrap: wrap;';

    // Category chip
    const categoryChip = document.createElement('span');
    categoryChip.className = 'chip chip-category';
    categoryChip.style.cssText = `
      background: rgba(255,255,255,0.2);
      color: white;
      padding: 4px 10px;
      border-radius: 12px;
      font-size: 11px;
      font-weight: 500;
    `;
    categoryChip.textContent = video.category;
    metaContainer.appendChild(categoryChip);

    // Difficulty level stars
    const difficultySpan = document.createElement('span');
    difficultySpan.className = 'feed-difficulty-stars';
    difficultySpan.style.cssText = 'color: #ffc107; font-size: 12px;';
    const starCount = video.difficulty === 'Débutant' ? 1 : video.difficulty === 'Intermédiaire' ? 2 : 3;
    difficultySpan.textContent = '★'.repeat(starCount) + '☆'.repeat(3 - starCount);
    metaContainer.appendChild(difficultySpan);

    overlay.appendChild(metaContainer);
    card.appendChild(overlay);

    // Action buttons (right side)
    const actionsContainer = document.createElement('div');
    actionsContainer.className = 'feed-actions-container';
    actionsContainer.style.cssText = `
      position: absolute;
      right: 16px;
      bottom: 100px;
      display: flex;
      flex-direction: column;
      gap: 16px;
      z-index: 3;
    `;

    // Favorite button
    const favoriteBtn = document.createElement('button');
    favoriteBtn.className = 'feed-action-btn feed-favorite-btn';
    favoriteBtn.style.cssText = `
      background: rgba(255,255,255,0.2);
      color: white;
      border: none;
      width: 48px;
      height: 48px;
      border-radius: 50%;
      cursor: pointer;
      font-size: 20px;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: all 0.2s ease;
    `;
    favoriteBtn.innerHTML = this.favoriteVideos.has(video.id) ? '♥' : '♡';
    favoriteBtn.title = 'Favorite';
    favoriteBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      this.toggleFavorite(video.id);
      favoriteBtn.innerHTML = this.favoriteVideos.has(video.id) ? '♥' : '♡';
    });
    actionsContainer.appendChild(favoriteBtn);

    // Learned button
    const learnedBtn = document.createElement('button');
    learnedBtn.className = 'feed-action-btn feed-learned-btn';
    learnedBtn.style.cssText = `
      background: rgba(255,255,255,0.2);
      color: white;
      border: none;
      width: 48px;
      height: 48px;
      border-radius: 50%;
      cursor: pointer;
      font-size: 18px;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: all 0.2s ease;
    `;
    learnedBtn.innerHTML = this.learnedVideos.has(video.id) ? '✓' : '○';
    learnedBtn.title = 'Mark as Learned';
    learnedBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      this.markAsLearned(video.id);
      learnedBtn.innerHTML = this.learnedVideos.has(video.id) ? '✓' : '○';
    });
    actionsContainer.appendChild(learnedBtn);

    // Share button
    const shareBtn = document.createElement('button');
    shareBtn.className = 'feed-action-btn feed-share-btn';
    shareBtn.style.cssText = `
      background: rgba(255,255,255,0.2);
      color: white;
      border: none;
      width: 48px;
      height: 48px;
      border-radius: 50%;
      cursor: pointer;
      font-size: 18px;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: all 0.2s ease;
    `;
    shareBtn.innerHTML = '↗';
    shareBtn.title = 'Share';
    shareBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      this.shareVideo(video.id);
    });
    actionsContainer.appendChild(shareBtn);

    card.appendChild(actionsContainer);

    return card;
  },

  /**
   * Apply filters and re-render
   * @param {string} language - Filter language (All, FR, EN)
   * @param {string} difficulty - Filter difficulty (All, Débutant, Intermédiaire, Avancé)
   */
  applyFilters(language, difficulty) {
    this.currentLanguage = language;
    this.currentDifficulty = difficulty;

    // Re-render feed
    this.render();
  },

  /**
   * Toggle favorite status for a video
   * Saves to localStorage and Supabase
   * @param {string} videoId - Video ID
   */
  toggleFavorite(videoId) {
    if (this.favoriteVideos.has(videoId)) {
      this.favoriteVideos.delete(videoId);
    } else {
      this.favoriteVideos.add(videoId);
    }

    // Persist to localStorage
    localStorage.setItem('feed-favorites', JSON.stringify(Array.from(this.favoriteVideos)));

    // Sync with Supabase if available
    if (window.DB && window.DB.saveFavoriteVideo) {
      window.DB.saveFavoriteVideo(videoId, this.favoriteVideos.has(videoId));
    }
  },

  /**
   * Mark video as learned
   * Integrates with SM-2 spaced repetition via linked notion_ids
   * @param {string} videoId - Video ID
   */
  markAsLearned(videoId) {
    const video = window.FinanceData?.videoLibrary?.find(v => v.id === videoId);
    if (!video) return;

    if (this.learnedVideos.has(videoId)) {
      this.learnedVideos.delete(videoId);
    } else {
      this.learnedVideos.add(videoId);
    }

    // Persist to localStorage
    localStorage.setItem('feed-learned', JSON.stringify(Array.from(this.learnedVideos)));

    // Integrate with SM-2 spaced repetition
    if (window.DB && window.DB.markCardLearned && video.notion_ids) {
      video.notion_ids.forEach(notionId => {
        window.DB.markCardLearned(notionId);
      });
    }
  },

  /**
   * Share video via Web Share API or copy link
   * @param {string} videoId - Video ID
   */
  shareVideo(videoId) {
    const video = window.FinanceData?.videoLibrary?.find(v => v.id === videoId);
    if (!video) return;

    const shareUrl = `${window.location.origin}?video=${videoId}`;
    const shareText = `Check out this finance video: ${video.title}`;

    if (navigator.share) {
      navigator.share({
        title: video.title,
        text: shareText,
        url: shareUrl
      }).catch(err => console.log('Share cancelled:', err));
    } else {
      // Fallback: copy to clipboard
      navigator.clipboard.writeText(shareUrl).then(() => {
        alert('Video link copied to clipboard!');
      });
    }
  },

  /**
   * Attach scroll event handler for lazy loading iframes
   */
  attachScrollHandler() {
    if (!this.scrollContainer) return;

    this.scrollContainer.addEventListener('scroll', () => {
      this.handleScroll();
    }, { passive: true });

    // Initial load
    this.handleScroll();
  },

  /**
   * Handle scroll snap to lazy load iframes
   * Only loads visible + 1 next iframe for performance
   */
  handleScroll() {
    if (!this.scrollContainer) return;

    const cards = this.scrollContainer.querySelectorAll('.feed-video-card');
    const containerHeight = this.scrollContainer.clientHeight;
    const scrollTop = this.scrollContainer.scrollTop;

    cards.forEach((card, index) => {
      const cardTop = card.offsetTop;
      const cardBottom = cardTop + card.clientHeight;

      // Check if card is visible or next card
      const isVisible = cardBottom > scrollTop && cardTop < scrollTop + containerHeight * 2;

      if (isVisible) {
        const videoId = card.getAttribute('data-video-id');
        if (!this.loadedIframes.has(videoId)) {
          this.loadIframe(card);
          this.loadedIframes.add(videoId);
        }
      }
    });
  },

  /**
   * Load iframe for a video card
   * @param {HTMLElement} card - Video card element
   */
  loadIframe(card) {
    const youtubeId = card.getAttribute('data-youtube-id');
    const wrapper = card.querySelector('.video-iframe-wrapper');
    if (!wrapper) return;

    // Remove placeholder
    const placeholder = wrapper.querySelector('.video-placeholder');
    if (placeholder) placeholder.remove();

    // Create iframe
    const iframe = document.createElement('iframe');
    iframe.style.cssText = `
      width: 100%;
      height: 100%;
      border: none;
    `;
    iframe.src = `https://www.youtube.com/embed/${youtubeId}?rel=0&modestbranding=1&playsinline=1&controls=1`;
    iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture';
    iframe.allowFullscreen = true;

    wrapper.appendChild(iframe);
  },

  /**
   * Get filtered videos based on current filters
   * @returns {Array} Filtered video array
   */
  getFilteredVideos() {
    const videos = window.FinanceData?.videoLibrary || [];

    return videos.filter(video => {
      const languageMatch = this.currentLanguage === 'All' || video.language === this.currentLanguage;
      const difficultyMatch = this.currentDifficulty === 'All' || video.difficulty === this.currentDifficulty;

      return languageMatch && difficultyMatch;
    });
  },

  /**
   * Load saved favorites and learned videos from localStorage
   */
  loadFavoritesAndLearned() {
    const saved = localStorage.getItem('feed-favorites');
    if (saved) {
      this.favoriteVideos = new Set(JSON.parse(saved));
    }

    const learned = localStorage.getItem('feed-learned');
    if (learned) {
      this.learnedVideos = new Set(JSON.parse(learned));
    }
  }
};
