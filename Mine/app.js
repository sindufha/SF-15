/* ─────────────────────────────────────────────────
   RoScripts Hub — app.js
   ───────────────────────────────────────────────── */

'use strict';

// ══════════════════════════════════════════════════
//  DATA STORE
// ══════════════════════════════════════════════════

const GAMES = [
  {
    id: 'blox-fruits',
    name: 'Blox Fruits',
    placeId: 2753915549,
    genre: 'Adventure',
    banner: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=800&auto=format&fit=crop',
    icon:   'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=128&auto=format&fit=crop',
    keyTypes: ['free', 'paid'],
    scripts: [
      {
        id: 'bf-autofarm',
        name: 'Auto Farm v4.2',
        desc: 'Fully automated farming with Devil Fruit detection, boss raid, sea events, and XP maximizer. Best-in-class Blox Fruits script.',
        link: 'loadstring(game:HttpGet("https://roscripts.hub/raw/bf-autofarm-v4.2"))()',
        keyType: 'paid',
        price: 4.99,
        badge: 'hot',
        features: ['Auto Fruit Hunt', 'Boss Auto Kill', 'Sea Event Completer', 'XP Farm'],
      },
      {
        id: 'bf-teleport',
        name: 'Island Teleporter',
        desc: 'Instantly teleport to any island in the game. Includes all seas and hidden locations.',
        link: 'loadstring(game:HttpGet("https://roscripts.hub/raw/bf-teleport-v2.1"))()',
        keyType: 'free',
        price: 0,
        badge: 'new',
        features: ['All Islands', 'All Seas', 'Hidden Spots'],
      },
      {
        id: 'bf-esp',
        name: 'Player & Fruit ESP',
        desc: 'See all players and devil fruits through walls. Configurable colors and distance filters.',
        link: 'loadstring(game:HttpGet("https://roscripts.hub/raw/bf-esp-v1.8"))()',
        keyType: 'free',
        price: 0,
        badge: null,
        features: ['Player ESP', 'Fruit ESP', 'Custom Colors'],
      },
    ],
  },
  {
    id: 'brookhaven',
    name: 'Brookhaven 🏡RP',
    placeId: 4924142398,
    genre: 'Roleplay',
    banner: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=800&auto=format&fit=crop',
    icon:   'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=128&auto=format&fit=crop',
    keyTypes: ['free'],
    scripts: [
      {
        id: 'bh-admin',
        name: 'Admin Commands',
        desc: 'Unlock hidden admin-level commands in Brookhaven. Speed, fly, noclip, and more with a clean GUI.',
        link: 'loadstring(game:HttpGet("https://roscripts.hub/raw/bh-admin-v3.0"))()',
        keyType: 'free',
        price: 0,
        badge: 'updated',
        features: ['Fly Mode', 'Speed Hack', 'Noclip', 'Invisible Mode'],
      },
      {
        id: 'bh-car',
        name: 'Unlimited Cars GUI',
        desc: 'Access every car in the game for free using a simple point-and-click GUI.',
        link: 'loadstring(game:HttpGet("https://roscripts.hub/raw/bh-cars-v1.5"))()',
        keyType: 'free',
        price: 0,
        badge: null,
        features: ['All Cars', 'Speed Boost', 'Custom Color'],
      },
    ],
  },
  {
    id: 'adopt-me',
    name: 'Adopt Me!',
    placeId: 920587237,
    genre: 'Simulator',
    banner: 'https://images.unsplash.com/photo-1587300003388-59208cc962cb?q=80&w=800&auto=format&fit=crop',
    icon:   'https://images.unsplash.com/photo-1587300003388-59208cc962cb?q=80&w=128&auto=format&fit=crop',
    keyTypes: ['paid'],
    scripts: [
      {
        id: 'am-petfarm',
        name: 'Pet Auto Farm',
        desc: 'Automatically age your pets, collect bucks, and complete daily tasks 24/7 without touching your keyboard.',
        link: 'loadstring(game:HttpGet("https://roscripts.hub/raw/am-petfarm-v2.0"))()',
        keyType: 'paid',
        price: 3.99,
        badge: 'hot',
        features: ['Pet Age Farm', 'Bucks Collector', 'Task Completer', 'AFK Safe'],
      },
      {
        id: 'am-duper',
        name: 'Item Dupe Tool',
        desc: 'Clone tradeable items using our advanced dupe exploit. Use responsibly.',
        link: 'loadstring(game:HttpGet("https://roscripts.hub/raw/am-duper-v1.2"))()',
        keyType: 'paid',
        price: 7.99,
        badge: 'new',
        features: ['Item Dupe', 'Pet Dupe', 'Anti-Ban Wrapper'],
      },
    ],
  },
  {
    id: 'pet-sim',
    name: 'Pet Simulator X',
    placeId: 6284583030,
    genre: 'Simulator',
    banner: 'https://images.unsplash.com/photo-1601758228041-f3b2795255f1?q=80&w=800&auto=format&fit=crop',
    icon:   'https://images.unsplash.com/photo-1601758228041-f3b2795255f1?q=80&w=128&auto=format&fit=crop',
    keyTypes: ['free', 'paid'],
    scripts: [
      {
        id: 'ps-autofarm',
        name: 'Coin & Gem Auto Farm',
        desc: 'Automatically collect coins, break chests, and maximize diamond gains per hour with smart pathfinding.',
        link: 'loadstring(game:HttpGet("https://roscripts.hub/raw/ps-autofarm-v3.1"))()',
        keyType: 'free',
        price: 0,
        badge: 'updated',
        features: ['Coin Farm', 'Gem Farm', 'Chest Breaker'],
      },
      {
        id: 'ps-hatch',
        name: 'Auto Hatch Bot',
        desc: 'Spam-hatch eggs at maximum speed. Includes chance display and stat tracker.',
        link: 'loadstring(game:HttpGet("https://roscripts.hub/raw/ps-hatch-v1.9"))()',
        keyType: 'paid',
        price: 2.99,
        badge: null,
        features: ['Speed Hatch', 'Chance Viewer', 'Stat Tracker'],
      },
    ],
  },
  {
    id: 'murder-mystery',
    name: 'Murder Mystery 2',
    placeId: 142823291,
    genre: 'Horror',
    banner: 'https://images.unsplash.com/photo-1509248961158-e54f6934749c?q=80&w=800&auto=format&fit=crop',
    icon:   'https://images.unsplash.com/photo-1509248961158-e54f6934749c?q=80&w=128&auto=format&fit=crop',
    keyTypes: ['free'],
    scripts: [
      {
        id: 'mm-esp',
        name: 'Murderer ESP',
        desc: 'Instantly see who the murderer is through walls. Includes gun holder and sheriff ESP.',
        link: 'loadstring(game:HttpGet("https://roscripts.hub/raw/mm-esp-v2.4"))()',
        keyType: 'free',
        price: 0,
        badge: null,
        features: ['Murderer Highlight', 'Sheriff ESP', 'Gun Highlight'],
      },
      {
        id: 'mm-godmode',
        name: 'God Mode',
        desc: 'Activate invincibility mode for the entire round. Undetected and smooth.',
        link: 'loadstring(game:HttpGet("https://roscripts.hub/raw/mm-godmode-v1.1"))()',
        keyType: 'free',
        price: 0,
        badge: 'hot',
        features: ['Full Invincibility', 'Speed Toggle', 'No Clip'],
      },
    ],
  },
  {
    id: 'arsenal',
    name: 'Arsenal',
    placeId: 286090429,
    genre: 'FPS',
    banner: 'https://images.unsplash.com/photo-1556438064-2d7646166914?q=80&w=800&auto=format&fit=crop',
    icon:   'https://images.unsplash.com/photo-1556438064-2d7646166914?q=80&w=128&auto=format&fit=crop',
    keyTypes: ['paid'],
    scripts: [
      {
        id: 'ars-aimbot',
        name: 'Silent Aimbot',
        desc: 'Snap-to-head aimbot with FOV control, smoothness slider, and prediction for moving targets. Undetected.',
        link: 'loadstring(game:HttpGet("https://roscripts.hub/raw/ars-aimbot-v5.0"))()',
        keyType: 'paid',
        price: 6.99,
        badge: 'hot',
        features: ['Head Snap', 'FOV Circle', 'Smoothness', 'Prediction'],
      },
      {
        id: 'ars-esp',
        name: 'Full ESP Suite',
        desc: 'Player boxes, health bars, distance, skeleton ESP and name tags in one clean package.',
        link: 'loadstring(game:HttpGet("https://roscripts.hub/raw/ars-esp-v3.2"))()',
        keyType: 'paid',
        price: 3.49,
        badge: null,
        features: ['Box ESP', 'Health Bar', 'Name Tags', 'Skeleton'],
      },
    ],
  },
];

const FAQS = [
  {
    q: 'What is a Free Key script?',
    a: 'Free Key scripts are available at no cost, but you need to complete a key system (usually a short ad or link verification) to unlock and use the script. Once you get a key, it typically lasts 24 hours.'
  },
  {
    q: 'What is a Paid Key script?',
    a: 'Paid Key scripts require a one-time purchase. After checkout you receive a permanent key that unlocks the script with no daily hassle. Add them to cart and checkout to get your key instantly.'
  },
  {
    q: 'How do I use a script?',
    a: 'Copy the script link shown on the site, open a supported Roblox exploit executor (e.g. Synapse, KRNL, Fluxus), paste the script, and hit Execute. Make sure you have the correct game open first.'
  },
  {
    q: 'Are the scripts safe?',
    a: 'Scripts are tested before publishing. However, using any exploit carries inherent risk of account bans from Roblox. Use an alt account and enable our anti-detection features where available.'
  },
  {
    q: 'How often are scripts updated?',
    a: 'We push updates within 24–48 hours of any major Roblox game patch. Paid script buyers always receive updated links automatically without repurchasing.'
  },
];

// ══════════════════════════════════════════════════
//  STATE
// ══════════════════════════════════════════════════

const state = {
  cart: JSON.parse(localStorage.getItem('rs_cart') || '[]'),
  theme: localStorage.getItem('rs_theme') || 'dark',
  activeFilter: 'all',
  searchQuery: '',
  drawerGameId: null,
  cartOpen: false,
  robloxData: {},
  robloxLoading: {},
};

// ══════════════════════════════════════════════════
//  HELPERS
// ══════════════════════════════════════════════════

// ══════════════════════════════════════════════════
//  ROBLOX API CACHING CLIENT
// ══════════════════════════════════════════════════

const ROBLOX_CACHE_KEY = 'rs_roblox_cache';
const CACHE_TTL = 24 * 60 * 60 * 1000; // 24 hours

function getRobloxCache() {
  try {
    const cached = localStorage.getItem(ROBLOX_CACHE_KEY);
    return cached ? JSON.parse(cached) : {};
  } catch (e) {
    return {};
  }
}

function saveRobloxCache(cache) {
  try {
    localStorage.setItem(ROBLOX_CACHE_KEY, JSON.stringify(cache));
  } catch (e) {}
}

async function fetchRobloxData(placeId) {
  const cache = getRobloxCache();
  const cachedEntry = cache[placeId];
  const now = Date.now();

  if (cachedEntry && (now - cachedEntry.timestamp < CACHE_TTL)) {
    return cachedEntry.data;
  }

  try {
    // 1. Convert Place ID to Universe ID
    const universeRes = await fetch(`https://apis.roproxy.com/universes/v1/places/${placeId}/universe`);
    if (!universeRes.ok) throw new Error(`Failed to fetch universe: ${universeRes.status}`);
    const universeData = await universeRes.json();
    const universeId = universeData.universeId;
    if (!universeId) throw new Error('No universeId in response');

    // 2. Fetch game name, icon, and banner in parallel
    const [detailsRes, iconRes, bannerRes] = await Promise.all([
      fetch(`https://games.roproxy.com/v1/games?universeIds=${universeId}`),
      fetch(`https://thumbnails.roproxy.com/v1/games/icons?universeIds=${universeId}&size=512x512&format=Png&isCircular=false`),
      fetch(`https://thumbnails.roproxy.com/v1/games/multiget/thumbnails?universeIds=${universeId}&size=768x432&format=Png`)
    ]);

    if (!detailsRes.ok || !iconRes.ok || !bannerRes.ok) {
      throw new Error('Failed to fetch one or more Roblox details');
    }

    const [detailsData, iconData, bannerData] = await Promise.all([
      detailsRes.json(),
      iconRes.json(),
      bannerRes.json()
    ]);

    const details = detailsData.data && detailsData.data[0];
    const iconObj = iconData.data && iconData.data[0];
    const bannerObj = bannerData.data && bannerData.data[0];

    if (!details) throw new Error('No details found for universe');

    const name = details.name;
    const icon = (iconObj && iconObj.state === 'Completed') ? iconObj.imageUrl : null;
    
    let banner = null;
    if (bannerObj && bannerObj.thumbnails && bannerObj.thumbnails[0] && bannerObj.thumbnails[0].state === 'Completed') {
      banner = bannerObj.thumbnails[0].imageUrl;
    }

    const data = { name, icon, banner, universeId };

    // Save to cache
    cache[placeId] = { timestamp: now, data };
    saveRobloxCache(cache);

    return data;
  } catch (error) {
    console.error(`Roblox API integration error for Place ${placeId}:`, error);
    return null;
  }
}

async function loadRobloxData() {
  // Pre-initialize loading states
  GAMES.forEach(game => {
    if (game.placeId) {
      state.robloxLoading[game.id] = true;
    }
  });
  renderGamesGrid();

  const promises = GAMES.map(async (game) => {
    if (!game.placeId) return;

    const data = await fetchRobloxData(game.placeId);
    if (data) {
      state.robloxData[game.id] = data;
    }
    state.robloxLoading[game.id] = false;

    // Rerender games grid for this game
    renderGamesGrid();

    // Update featured banner title if Blox Fruits resolves
    if (game.id === 'blox-fruits' && data) {
      const featTitle = document.querySelector('.featured-title');
      if (featTitle) {
        featTitle.textContent = `${data.name} Auto Farm — v4.2 Updated`;
      }
    }

    // If the drawer is currently open for this game, refresh the drawer
    if (state.drawerGameId === game.id) {
      const activeGame = GAMES.find(g => g.id === state.drawerGameId);
      if (activeGame) updateDrawerContent(activeGame);
    }
  });

  await Promise.all(promises);
}

function fmt(price) {
  return price === 0 ? 'Free' : `$${price.toFixed(2)}`;
}

function scrollTo(id) {
  const el = document.getElementById(id);
  if (!el) return;
  const top = el.getBoundingClientRect().top + window.scrollY - 80;
  window.scrollTo({ top, behavior: 'smooth' });
}

function saveCart() {
  localStorage.setItem('rs_cart', JSON.stringify(state.cart));
}

function badgeHTML(badge) {
  if (!badge) return '';
  const map = {
    new:     'badge-new',
    hot:     'badge-hot',
    updated: 'badge-updated',
  };
  return `<span class="badge ${map[badge] || ''}">${badge}</span>`;
}

function keyBadge(type) {
  return type === 'free'
    ? '<span class="badge badge-free"><svg xmlns="http://www.w3.org/2000/svg" width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M21 2l-2 2m-7.61 7.61a5.5 5.5 0 1 1-7.778 7.778 5.5 5.5 0 0 1 7.777-7.777zm0 0L15.5 7.5m0 0 3 3L22 7l-3-3m-3.5 3.5L19 4"/></svg>Free Key</span>'
    : '<span class="badge badge-paid"><svg xmlns="http://www.w3.org/2000/svg" width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="7" width="20" height="14" rx="2" ry="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>Paid Key</span>';
}

// ══════════════════════════════════════════════════
//  TOAST
// ══════════════════════════════════════════════════

function toast(msg, type = 'info') {
  const root = document.getElementById('toast-root');
  const icons = {
    success: `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>`,
    error:   `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>`,
    info:    `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>`,
  };
  const el = document.createElement('div');
  el.className = `toast ${type}`;
  el.innerHTML = `<span class="toast-icon">${icons[type] || icons.info}</span><span>${msg}</span>`;
  root.appendChild(el);
  setTimeout(() => {
    el.classList.add('removing');
    el.addEventListener('animationend', () => el.remove());
  }, 3200);
}

// ══════════════════════════════════════════════════
//  THEME
// ══════════════════════════════════════════════════

function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  document.getElementById('icon-sun').style.display  = theme === 'dark'  ? 'block' : 'none';
  document.getElementById('icon-moon').style.display = theme === 'light' ? 'block' : 'none';
  localStorage.setItem('rs_theme', theme);
  state.theme = theme;
}

// ══════════════════════════════════════════════════
//  CART
// ══════════════════════════════════════════════════

function cartIncludes(scriptId) {
  return state.cart.some(i => i.id === scriptId);
}

function addToCart(game, script) {
  if (cartIncludes(script.id)) {
    toast('Already in cart', 'info');
    return;
  }
  const rData = state.robloxData[game.id];
  const displayName = rData ? rData.name : game.name;
  const displayIcon = rData ? rData.icon : game.icon;

  state.cart.push({ id: script.id, name: script.name, game: displayName, price: script.price, icon: displayIcon });
  saveCart();
  renderCart();
  toast(`Added "${script.name}" to cart`, 'success');
}

function removeFromCart(scriptId) {
  state.cart = state.cart.filter(i => i.id !== scriptId);
  saveCart();
  renderCart();
}

function renderCart() {
  const itemsEl = document.getElementById('cart-items');
  const emptyEl = document.getElementById('cart-empty');
  const totalEl = document.getElementById('cart-total');
  const countEl = document.getElementById('cart-count');

  // Badge count
  if (state.cart.length > 0) {
    countEl.textContent = state.cart.length;
    countEl.classList.add('visible');
  } else {
    countEl.classList.remove('visible');
  }

  // Total
  const total = state.cart.reduce((s, i) => s + i.price, 0);
  totalEl.textContent = `$${total.toFixed(2)}`;

  // Clear old items (keep empty placeholder)
  itemsEl.querySelectorAll('.cart-item').forEach(el => el.remove());

  if (state.cart.length === 0) {
    emptyEl.style.display = 'flex';
    return;
  }
  emptyEl.style.display = 'none';

  state.cart.forEach(item => {
    const el = document.createElement('div');
    el.className = 'cart-item';
    el.innerHTML = `
      <div class="cart-item-icon"><img src="${item.icon}" alt="${item.game}" loading="lazy"></div>
      <div>
        <div class="cart-item-name">${item.name}</div>
        <div class="cart-item-game">${item.game}</div>
      </div>
      <div style="display:flex;flex-direction:column;align-items:flex-end;gap:6px">
        <span class="cart-item-price">$${item.price.toFixed(2)}</span>
        <span class="cart-item-remove" data-id="${item.id}" title="Remove">
          <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/></svg>
        </span>
      </div>
    `;
    itemsEl.appendChild(el);
  });

  // Remove handlers
  itemsEl.querySelectorAll('.cart-item-remove').forEach(btn => {
    btn.addEventListener('click', () => {
      removeFromCart(btn.dataset.id);
      toast('Item removed from cart', 'info');
    });
  });

  // Re-render drawer action buttons if drawer is open
  if (state.drawerGameId) {
    renderDrawerButtons();
  }
}

function openCart() {
  state.cartOpen = true;
  document.getElementById('cart-panel').classList.add('open');
  document.getElementById('cart-overlay').classList.add('open');
}
function closeCart() {
  state.cartOpen = false;
  document.getElementById('cart-panel').classList.remove('open');
  document.getElementById('cart-overlay').classList.remove('open');
}

// ══════════════════════════════════════════════════
//  GAMES GRID
// ══════════════════════════════════════════════════

function filteredGames() {
  return GAMES.filter(g => {
    const matchSearch =
      g.name.toLowerCase().includes(state.searchQuery) ||
      g.scripts.some(s => s.name.toLowerCase().includes(state.searchQuery) || s.desc.toLowerCase().includes(state.searchQuery));

    const matchFilter = (() => {
      if (state.activeFilter === 'all')  return true;
      if (state.activeFilter === 'free') return g.keyTypes.includes('free');
      if (state.activeFilter === 'paid') return g.keyTypes.includes('paid');
      if (state.activeFilter === 'both') return g.keyTypes.includes('free') && g.keyTypes.includes('paid');
      return true;
    })();

    return matchSearch && matchFilter;
  });
}

function renderGamesGrid() {
  const grid = document.getElementById('games-grid');
  const games = filteredGames();

  if (games.length === 0) {
    grid.innerHTML = `
      <div class="no-results">
        <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
        <h3>No games found</h3>
        <p>Try adjusting your search or filter.</p>
      </div>`;
    return;
  }

  grid.innerHTML = games.map((g, i) => {
    const keyBadges = g.keyTypes.map(k =>
      k === 'free'
        ? '<span class="badge badge-free">Free Key</span>'
        : '<span class="badge badge-paid">Paid Key</span>'
    ).join('');

    const hotScript = g.scripts.find(s => s.badge === 'hot');
    
    const rData = state.robloxData[g.id];
    const isLoading = state.robloxLoading[g.id];

    if (isLoading) {
      return `
      <div class="game-card loading" data-game-id="${g.id}" role="button" tabindex="0"
           aria-label="Loading ${g.name}..."
           style="animation-delay:${i * 60}ms">
        <div class="game-card-banner skeleton">
          <div class="game-card-banner-overlay"></div>
          <div class="game-card-icon skeleton"></div>
        </div>
        <div class="game-card-body">
          <div class="game-card-top" style="margin-bottom: 12px;">
            <div class="skeleton" style="height: 20px; width: 60%; border-radius: 4px;"></div>
          </div>
          <div class="skeleton" style="height: 14px; width: 40%; border-radius: 4px; margin-bottom: 16px;"></div>
          <div class="game-key-badges">
            <div class="skeleton" style="height: 22px; width: 70px; border-radius: 50px;"></div>
          </div>
          <div class="game-card-footer">
            <div class="skeleton" style="height: 14px; width: 80px; border-radius: 4px;"></div>
            <div class="skeleton" style="height: 32px; width: 90px; border-radius: 8px;"></div>
          </div>
        </div>
      </div>`;
    }

    const displayName = rData ? rData.name : g.name;
    const displayBanner = rData ? rData.banner : g.banner;
    const displayIcon = rData ? rData.icon : g.icon;

    return `
    <div class="game-card" data-game-id="${g.id}" role="button" tabindex="0"
         aria-label="View scripts for ${displayName}"
         style="animation-delay:${i * 60}ms">
      <div class="game-card-banner">
        <img src="${displayBanner}" alt="${displayName}" loading="lazy" style="transition: opacity 0.3s ease;">
        <div class="game-card-banner-overlay"></div>
        <div class="game-card-icon">
          <img src="${displayIcon}" alt="${displayName} icon" loading="lazy" style="transition: opacity 0.3s ease;">
        </div>
      </div>
      <div class="game-card-body">
        <div class="game-card-top">
          <div class="game-name">${displayName}</div>
          ${hotScript ? badgeHTML('hot') : ''}
        </div>
        <div class="game-meta">${g.genre} · ${g.scripts.length} script${g.scripts.length !== 1 ? 's' : ''}</div>
        <div class="game-key-badges">${keyBadges}</div>
        <div class="game-card-footer">
          <span style="font-size:0.82rem;color:var(--text-3)">
            ${g.scripts.filter(s => s.keyType === 'free').length} free · ${g.scripts.filter(s => s.keyType === 'paid').length} paid
          </span>
          <button class="btn btn-outline btn-sm">View Scripts</button>
        </div>
      </div>
    </div>`;
  }).join('');

  // Attach click handlers
  grid.querySelectorAll('.game-card').forEach(card => {
    const open = () => openDrawer(card.dataset.gameId);
    card.addEventListener('click', open);
    card.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') open(); });
  });
}

// ══════════════════════════════════════════════════
//  SCRIPT DRAWER
// ══════════════════════════════════════════════════

function openDrawer(gameId) {
  const game = GAMES.find(g => g.id === gameId);
  if (!game) return;
  state.drawerGameId = gameId;

  updateDrawerContent(game);
  renderDrawerScripts(game);

  document.getElementById('script-overlay').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function updateDrawerContent(game) {
  const rData = state.robloxData[game.id];
  const isLoading = state.robloxLoading[game.id];

  const displayName = rData ? rData.name : game.name;
  const displayBanner = rData ? rData.banner : game.banner;
  const displayIcon = rData ? rData.icon : game.icon;

  const bannerImg = document.getElementById('drawer-banner-img');
  const iconImg = document.getElementById('drawer-icon-img');
  const bannerContainer = document.querySelector('.drawer-banner');
  const iconContainer = document.querySelector('.drawer-game-icon');
  const titleEl = document.getElementById('drawer-title');

  if (isLoading) {
    bannerContainer.classList.add('skeleton');
    bannerImg.style.opacity = '0';
    iconContainer.classList.add('skeleton');
    iconImg.style.opacity = '0';
    titleEl.innerHTML = `<span class="skeleton" style="display:inline-block; height: 1.8rem; width: 220px; border-radius: 6px;"></span>`;
  } else {
    bannerContainer.classList.remove('skeleton');
    bannerImg.src = displayBanner;
    bannerImg.alt = displayName;
    bannerImg.style.opacity = '1';
    
    iconContainer.classList.remove('skeleton');
    iconImg.src = displayIcon;
    iconImg.alt = displayName;
    iconImg.style.opacity = '1';
    
    titleEl.textContent = displayName;
  }

  document.getElementById('drawer-subtitle').textContent = `${game.scripts.length} script${game.scripts.length !== 1 ? 's' : ''} available`;
}

function renderDrawerScripts(game) {
  const list = document.getElementById('drawer-scripts-list');
  list.innerHTML = game.scripts.map(s => {
    const isFree = s.keyType === 'free';
    const inCart = cartIncludes(s.id);

    const actionBtn = isFree
      ? `<button class="btn btn-cyan btn-sm script-action-btn" data-action="key" data-script-id="${s.id}" data-game-id="${game.id}">
           <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M21 2l-2 2m-7.61 7.61a5.5 5.5 0 1 1-7.778 7.778 5.5 5.5 0 0 1 7.777-7.777zm0 0L15.5 7.5m0 0 3 3L22 7l-3-3m-3.5 3.5L19 4"/></svg>
           Get Free Key
         </button>`
      : inCart
        ? `<button class="btn btn-outline btn-sm" disabled style="opacity:0.5;cursor:default">In Cart</button>`
        : `<button class="btn btn-amber btn-sm script-action-btn" data-action="cart" data-script-id="${s.id}" data-game-id="${game.id}">
             <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/></svg>
             Add to Cart — ${fmt(s.price)}
           </button>`;

    const featuresHTML = s.features
      ? `<div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:6px">
          ${s.features.map(f => `<span style="font-size:0.72rem;padding:2px 8px;border-radius:4px;background:var(--surface-3);color:var(--text-2);">${f}</span>`).join('')}
        </div>`
      : '';

    const keyInfoBox = isFree
      ? `<div class="key-info-box free">
           <div class="key-info-title">Free Key System</div>
           <div class="key-info-desc">Click "Get Free Key" to be redirected to our key verification page. Complete the steps and receive a 24-hour key instantly.</div>
         </div>`
      : `<div class="key-info-box paid">
           <div class="key-info-title">Paid Key — ${fmt(s.price)}</div>
           <div class="key-info-desc">One-time purchase. Add to cart and checkout. Your permanent key will be delivered immediately after payment.</div>
         </div>`;

    return `
    <div class="script-row">
      <div class="script-info">
        <div style="display:flex;align-items:center;gap:8px;margin-bottom:4px">
          <div class="script-name">${s.name}</div>
          ${badgeHTML(s.badge)}
          ${keyBadge(s.keyType)}
        </div>
        <div class="script-desc">${s.desc}</div>
        ${featuresHTML}
        <div class="script-meta-row" style="margin-top:10px">
          <code class="script-link-code" title="${s.link}">${s.link}</code>
        </div>
        ${keyInfoBox}
      </div>
      <div class="script-actions">
        <div class="script-price ${isFree ? 'free' : ''}">${isFree ? 'Free' : `$${s.price.toFixed(2)}`}</div>
        ${actionBtn}
      </div>
    </div>`;
  }).join('');

  // Action handlers
  list.querySelectorAll('.script-action-btn').forEach(btn => {
    btn.addEventListener('click', e => {
      e.stopPropagation();
      const { action, scriptId, gameId } = btn.dataset;
      const g = GAMES.find(x => x.id === gameId);
      const s = g.scripts.find(x => x.id === scriptId);
      if (action === 'key') {
        // Redirect to dummy key system
        toast(`Redirecting to key system for "${s.name}"…`, 'info');
        setTimeout(() => {
          window.open(`https://linkvertise.com/dummy-key?script=${scriptId}`, '_blank');
        }, 800);
      } else if (action === 'cart') {
        addToCart(g, s);
        // Re-render buttons so "Add to Cart" becomes "In Cart"
        renderDrawerScripts(g);
      }
    });
  });
}

function renderDrawerButtons() {
  const game = GAMES.find(g => g.id === state.drawerGameId);
  if (game) renderDrawerScripts(game);
}

function closeDrawer() {
  document.getElementById('script-overlay').classList.remove('open');
  document.body.style.overflow = '';
  state.drawerGameId = null;
}

// ══════════════════════════════════════════════════
//  FAQ
// ══════════════════════════════════════════════════

function renderFAQ() {
  const list = document.getElementById('faq-list');
  list.innerHTML = FAQS.map((item, i) => `
    <div style="background:var(--surface-1);border:1px solid var(--border);border-radius:var(--r-md);overflow:hidden;">
      <button class="faq-q" data-index="${i}"
        style="width:100%;display:flex;align-items:center;justify-content:space-between;gap:12px;
               padding:16px 18px;font-size:0.95rem;font-weight:600;text-align:left;
               color:var(--text-1);cursor:pointer;background:none;border:none;transition:all 0.15s;">
        <span>${item.q}</span>
        <svg class="faq-chevron" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24"
          fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"
          style="flex-shrink:0;transition:transform 0.25s;">
          <polyline points="6 9 12 15 18 9"/>
        </svg>
      </button>
      <div class="faq-a" data-index="${i}"
        style="max-height:0;overflow:hidden;transition:max-height 0.3s ease, padding 0.3s;">
        <div style="padding:0 18px 16px;font-size:0.88rem;color:var(--text-2);line-height:1.7;">${item.a}</div>
      </div>
    </div>
  `).join('');

  list.querySelectorAll('.faq-q').forEach(btn => {
    btn.addEventListener('click', () => {
      const idx   = btn.dataset.index;
      const panel = list.querySelector(`.faq-a[data-index="${idx}"]`);
      const chev  = btn.querySelector('.faq-chevron');
      const isOpen = panel.style.maxHeight && panel.style.maxHeight !== '0px';

      // Close all
      list.querySelectorAll('.faq-a').forEach(p => { p.style.maxHeight = '0'; p.style.paddingBottom = '0'; });
      list.querySelectorAll('.faq-chevron').forEach(c => { c.style.transform = 'rotate(0)'; });

      if (!isOpen) {
        panel.style.maxHeight = panel.scrollHeight + 'px';
        chev.style.transform = 'rotate(180deg)';
      }
    });
  });
}

// ══════════════════════════════════════════════════
//  FEATURE CARDS — hover effect
// ══════════════════════════════════════════════════

function initFeatureCards() {
  document.querySelectorAll('.feat-card').forEach(card => {
    card.addEventListener('mouseenter', () => {
      card.style.borderColor = 'var(--border-accent)';
      card.style.transform = 'translateY(-4px)';
      card.style.boxShadow = 'var(--shadow-glow)';
    });
    card.addEventListener('mouseleave', () => {
      card.style.borderColor = '';
      card.style.transform = '';
      card.style.boxShadow = '';
    });
  });
}

// ══════════════════════════════════════════════════
//  SCROLL ACTIVE NAV
// ══════════════════════════════════════════════════

function initScrollSpy() {
  const sections = ['hero', 'scripts', 'features', 'faq'];
  const observer = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        const id = e.target.id;
        document.querySelectorAll('.nav-link, .mobile-nav-link').forEach(l => {
          l.classList.toggle('active', l.dataset.scroll === id);
        });
      }
    });
  }, { rootMargin: '-30% 0px -60% 0px' });

  sections.forEach(id => {
    const el = document.getElementById(id);
    if (el) observer.observe(el);
  });
}

// ══════════════════════════════════════════════════
//  INIT
// ══════════════════════════════════════════════════

document.addEventListener('DOMContentLoaded', () => {

  // Apply saved theme
  applyTheme(state.theme);

  // Theme toggle
  document.getElementById('theme-toggle').addEventListener('click', () => {
    applyTheme(state.theme === 'dark' ? 'light' : 'dark');
  });

  // Sticky header
  window.addEventListener('scroll', () => {
    document.getElementById('site-header').classList.toggle('scrolled', window.scrollY > 10);
  }, { passive: true });

  // Scroll nav links (desktop + mobile + footer)
  document.querySelectorAll('[data-scroll]').forEach(el => {
    el.addEventListener('click', () => {
      scrollTo(el.dataset.scroll);
      // Close mobile nav if open
      document.getElementById('mobile-nav').classList.remove('open');
    });
  });

  // Hamburger
  const hamburger  = document.getElementById('hamburger');
  const mobileNav  = document.getElementById('mobile-nav');
  hamburger.addEventListener('click', () => {
    mobileNav.classList.toggle('open');
  });
  mobileNav.addEventListener('click', e => {
    if (e.target === mobileNav) mobileNav.classList.remove('open');
  });

  // Cart
  document.getElementById('cart-toggle').addEventListener('click', openCart);
  document.getElementById('cart-close').addEventListener('click', closeCart);
  document.getElementById('cart-overlay').addEventListener('click', closeCart);
  document.getElementById('checkout-btn').addEventListener('click', () => {
    if (state.cart.length === 0) {
      toast('Your cart is empty!', 'error');
      return;
    }
    toast('Redirecting to checkout… (demo)', 'info');
  });

  // Drawer
  document.getElementById('drawer-close').addEventListener('click', closeDrawer);
  document.getElementById('script-overlay').addEventListener('click', e => {
    if (e.target === document.getElementById('script-overlay')) closeDrawer();
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      closeDrawer();
      closeCart();
      document.getElementById('mobile-nav').classList.remove('open');
    }
  });

  // Hero browse button
  document.getElementById('hero-browse-btn').addEventListener('click', () => scrollTo('scripts'));

  // Featured strip button → open Blox Fruits drawer
  document.getElementById('featured-get-btn').addEventListener('click', () => openDrawer('blox-fruits'));

  // Search
  document.getElementById('game-search').addEventListener('input', e => {
    state.searchQuery = e.target.value.trim().toLowerCase();
    renderGamesGrid();
  });

  // Filter chips
  document.querySelectorAll('.chip').forEach(chip => {
    chip.addEventListener('click', () => {
      document.querySelectorAll('.chip').forEach(c => c.classList.remove('active'));
      chip.classList.add('active');
      state.activeFilter = chip.dataset.filter;
      renderGamesGrid();
    });
  });

  // Render everything
  renderGamesGrid();
  renderCart();
  renderFAQ();
  initFeatureCards();
  initScrollSpy();

  // Load Roblox Data
  loadRobloxData();
});
