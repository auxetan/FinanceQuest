const CACHE_NAME = 'financequest-v1';
const STATIC_ASSETS = [
  './',
  './index.html',
  './css/main.css',
  './css/animations.css',
  './css/components.css',
  './js/config.js',
  './js/data.js',
  './js/data-b.js',
  './js/data-c.js',
  './js/data-d.js',
  './js/data-ef.js',
  './js/data-ghi.js',
  './js/supabase.js',
  './js/algorithm.js',
  './js/achievements.js',
  './js/ui.js',
  './js/lessons.js',
  './js/feed.js',
  './js/glossary.js',
  './js/auth.js',
  './js/app.js',
  './manifest.json'
];

// Install event: cache all static assets
self.addEventListener('install', (event) => {
  console.log('Service Worker installing...');
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      console.log('Caching static assets');
      return cache.addAll(STATIC_ASSETS).catch((err) => {
        console.warn('Some assets failed to cache:', err);
        // Continue even if some assets fail to cache
        return Promise.resolve();
      });
    })
  );
  // Skip waiting for immediate activation
  self.skipWaiting();
});

// Activate event: clean old caches
self.addEventListener('activate', (event) => {
  console.log('Service Worker activating...');
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cacheName) => {
          if (cacheName !== CACHE_NAME) {
            console.log('Deleting old cache:', cacheName);
            return caches.delete(cacheName);
          }
        })
      );
    })
  );
  // Claim all clients immediately
  self.clients.claim();
});

// Fetch event: implement different strategies
self.addEventListener('fetch', (event) => {
  const { request } = event;
  const url = new URL(request.url);

  // Skip non-GET requests
  if (request.method !== 'GET') {
    return;
  }

  // Network First for Supabase API calls
  if (url.hostname.includes('supabase.co')) {
    event.respondWith(networkFirstStrategy(request));
    return;
  }

  // Cache First for static assets (CSS, JS, fonts, SVGs)
  if (
    request.destination === 'style' ||
    request.destination === 'script' ||
    request.destination === 'font' ||
    url.pathname.endsWith('.svg') ||
    url.pathname.endsWith('.woff2') ||
    url.pathname.endsWith('.woff')
  ) {
    event.respondWith(cacheFirstStrategy(request));
    return;
  }

  // Cache First with network fallback for everything else
  event.respondWith(cacheFirstWithFallback(request));
});

// Cache First strategy
async function cacheFirstStrategy(request) {
  const cache = await caches.open(CACHE_NAME);
  const cached = await cache.match(request);

  if (cached) {
    return cached;
  }

  try {
    const response = await fetch(request);
    if (response.ok) {
      cache.put(request, response.clone());
    }
    return response;
  } catch (error) {
    console.error('Fetch failed for:', request.url, error);
    throw error;
  }
}

// Network First strategy
async function networkFirstStrategy(request) {
  try {
    const response = await fetch(request);
    if (response.ok) {
      const cache = await caches.open(CACHE_NAME);
      cache.put(request, response.clone());
    }
    return response;
  } catch (error) {
    console.log('Network failed, trying cache:', request.url);
    const cached = await caches.match(request);
    if (cached) {
      return cached;
    }
    throw error;
  }
}

// Cache First with network fallback
async function cacheFirstWithFallback(request) {
  const cache = await caches.open(CACHE_NAME);
  const cached = await cache.match(request);

  if (cached) {
    return cached;
  }

  try {
    const response = await fetch(request);
    if (response.ok) {
      cache.put(request, response.clone());
    }
    return response;
  } catch (error) {
    console.log('Offline: using fallback for:', request.url);
    // For navigation requests, serve cached index.html
    if (request.mode === 'navigate') {
      return cache.match('./index.html');
    }
    throw error;
  }
}
