/*
 * ==========================================================================
 * Zi’s Glow — js/main.js
 * Vanilla JS (ES6+): bag / wishlist / quiz persistence, filters, quick-view
 * modal, search modal, scroll reveal, counters and navigation behaviour.
 * Every localStorage read/write is wrapped in try/catch.
 * ==========================================================================
 */
'use strict';

/* ===== Helpers: storage (try/catch-wrapped) + money formatting ===== */
const zisStorage = {
  get(key, fallback) {
    try {
      const raw = window.localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (err) {
      return fallback;
    }
  },
  set(key, value) {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch (err) {
      /* storage unavailable (private mode etc.) — page still works in-memory */
    }
  },
};

const zisMoney = new Intl.NumberFormat('en-NG', { style: 'currency', currency: 'NGN', maximumFractionDigits: 0 });
const zisFmt = (n) => zisMoney.format(n);
const zisReduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* Screenshot mode: ?screenshot=1 forces reveals visible for headless shots */
if (new URLSearchParams(window.location.search).get('screenshot') === '1') {
  document.documentElement.classList.add('zis-screenshot');
}

/* ===== Header: glassy state after scrolling ===== */
const zisHeader = document.getElementById('zis-header');
function zisOnScrollHeader() {
  if (zisHeader) zisHeader.classList.toggle('is-scrolled', window.scrollY > 24);
}
window.addEventListener('scroll', zisOnScrollHeader, { passive: true });
zisOnScrollHeader();

/* ===== Mobile hamburger menu (hand-built; toggles body class) ===== */
const zisBurger = document.getElementById('zis-burger');
const zisMobileMenu = document.getElementById('zis-mobile-menu');
function zisSetMenu(open) {
  document.body.classList.toggle('zis-menu-open', open);
  if (zisBurger) {
    zisBurger.setAttribute('aria-expanded', String(open));
    zisBurger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  }
  if (zisMobileMenu) zisMobileMenu.setAttribute('aria-hidden', String(!open));
}
if (zisBurger) {
  zisBurger.addEventListener('click', () => zisSetMenu(!document.body.classList.contains('zis-menu-open')));
}
document.querySelectorAll('.zis-mobile-list a').forEach((link) => {
  link.addEventListener('click', () => zisSetMenu(false));
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') zisSetMenu(false);
});

/* ===== Active nav link highlighting (IntersectionObserver on sections) ===== */
const zisNavLinks = document.querySelectorAll('.zis-nav-link');
const zisSectionObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    zisNavLinks.forEach((link) => {
      link.classList.toggle('is-active', link.getAttribute('href') === `#${entry.target.id}`);
    });
  });
}, { rootMargin: '-35% 0px -55% 0px' });
['home', 'shop', 'ingredients', 'story', 'reviews', 'contact'].forEach((id) => {
  const el = document.getElementById(id);
  if (el) zisSectionObserver.observe(el);
});

/* ===== Scroll reveal (adds .is-visible; stagger via --i in CSS) ===== */
const zisRevealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      zisRevealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
if (!zisReduceMotion) {
  document.querySelectorAll('.reveal').forEach((el) => zisRevealObserver.observe(el));
} else {
  document.querySelectorAll('.reveal').forEach((el) => el.classList.add('is-visible'));
}

/* ===== Shop: catalogue, cards for products 5–8 (first 4 are static HTML) ===== */
const zisProducts = window.ZIS_PRODUCTS || [];
const zisById = new Map(zisProducts.map((p) => [p.id, p]));
const zisFreeDelivery = 30000;

/* Build one product card (same structure as the static HTML cards). */
function zisCardHTML(p, i) {
  const tag = p.tag ? `<span class="zis-card-tag zis-tag-${p.tag.tone}">${p.tag.text}</span>` : '';
  const old = p.oldPrice ? `<span class="zis-card-oldprice">${zisFmt(p.oldPrice)}</span>` : '';
  return `
  <article class="zis-card reveal" style="--i:${i % 4}" data-id="${p.id}" data-category="${p.category}">
    <div class="zis-card-media" style="--tint:${p.tint}">
      ${tag}
      <button class="zis-wishlist-btn" type="button" data-wishlist="${p.id}" aria-pressed="false" aria-label="Add ${p.name} to wishlist"><i class="bi bi-heart" aria-hidden="true"></i></button>
      <button class="zis-card-media-btn" type="button" data-quickview="${p.id}" aria-label="Quick view ${p.name}">
        <img src="${p.image}" alt="${p.alt}" width="400" height="480" loading="lazy">
      </button>
      <div class="zis-card-ingredients" aria-hidden="true"><span>Key ingredients</span><ul>${p.ingredients.slice(0, 3).map((x) => `<li>${x}</li>`).join('')}</ul></div>
    </div>
    <div class="zis-card-body">
      <p class="zis-card-cat">${p.category}</p>
      <h3><button class="zis-card-title" type="button" data-quickview="${p.id}">${p.name}</button></h3>
      <p class="zis-card-rating" role="img" aria-label="Rated ${p.rating.toFixed(1)} out of 5 from ${p.reviews} reviews"><span aria-hidden="true">★★★★★</span> ${p.rating.toFixed(1)} (${p.reviews})</p>
      <p class="zis-card-desc">${p.description}</p>
      <p class="zis-card-price">${zisFmt(p.price)}${old}</p>
      <button class="zis-btn zis-btn-primary zis-btn-small zis-add-btn" type="button" data-add="${p.id}">Shop Now</button>
    </div>
  </article>`;
}

/* Append only the products that are not already static HTML cards. */
(function zisRenderRemainingProducts() {
  const grid = document.getElementById('zis-product-grid');
  if (!grid) return;
  const existing = new Set([...grid.querySelectorAll('[data-id]')].map((el) => el.dataset.id));
  zisProducts.forEach((p, idx) => {
    if (existing.has(p.id)) return;
    grid.insertAdjacentHTML('beforeend', zisCardHTML(p, idx));
    const card = grid.querySelector(`[data-id="${p.id}"]`);
    if (card) {
      if (zisReduceMotion) card.classList.add('is-visible');
      else zisRevealObserver.observe(card);
    }
  });
})();

/* ===== Toasts (Bootstrap; graceful timeout fallback if CDN blocked) ===== */
function zisShowToast(title, message) {
  const stack = document.getElementById('zis-toast-stack');
  if (!stack) return;
  const el = document.createElement('div');
  el.className = 'toast zis-toast-card';
  el.setAttribute('role', 'status');
  el.setAttribute('aria-live', 'polite');
  el.innerHTML = `<div class="toast-header zis-toast-card"><strong class="me-auto">${title}</strong><button type="button" class="btn-close" data-bs-dismiss="toast" aria-label="Dismiss notification"></button></div><div class="toast-body">${message}</div>`;
  stack.appendChild(el);
  if (window.bootstrap && window.bootstrap.Toast) {
    new window.bootstrap.Toast(el, { delay: 3400 }).show();
  } else {
    el.classList.add('show');
    setTimeout(() => el.remove(), 3600);
  }
}

/* ===== Bag state (localStorage: zis-glow-bag) ===== */
let zisBag = zisStorage.get('zis-glow-bag', []).filter((item) => item && zisById.has(item.id));
const zisBagCountEl = document.getElementById('zis-bag-count');

function zisBagQty() {
  return zisBag.reduce((sum, item) => sum + item.qty, 0);
}
function zisBagSubtotal() {
  return zisBag.reduce((sum, item) => sum + item.unitPrice * item.qty, 0);
}

/* Render badge + offcanvas list + free-delivery progress. */
function zisRenderBag() {
  const qty = zisBagQty();
  if (zisBagCountEl) {
    zisBagCountEl.textContent = String(qty);
    zisBagCountEl.setAttribute('aria-label', `${qty} item${qty === 1 ? '' : 's'} in bag`);
  }
  const titleCount = document.getElementById('zis-bag-title-count');
  if (titleCount) titleCount.textContent = `(${qty})`;
  const empty = document.getElementById('zis-bag-empty');
  const content = document.getElementById('zis-bag-content');
  const list = document.getElementById('zis-bag-list');
  if (!empty || !content || !list) return;
  empty.hidden = zisBag.length > 0;
  content.hidden = zisBag.length === 0;
  list.innerHTML = zisBag.map((item, index) => {
    const p = zisById.get(item.id);
    return `<li class="zis-bag-item">
      <img class="zis-bag-thumb" src="${p.image}" alt="" width="64" height="72">
      <div><strong>${p.name}</strong><small>${item.size} · ${zisFmt(item.unitPrice)}</small>
        <div class="zis-bag-controls">
          <button type="button" data-bag-index="${index}" data-bag-action="dec" aria-label="Decrease quantity of ${p.name}">−</button>
          <output aria-label="Quantity">${item.qty}</output>
          <button type="button" data-bag-index="${index}" data-bag-action="inc" aria-label="Increase quantity of ${p.name}">+</button>
          <button type="button" class="zis-bag-remove" data-bag-index="${index}" data-bag-action="remove" aria-label="Remove ${p.name} from bag"><i class="bi bi-trash" aria-hidden="true"></i></button>
        </div></div>
      <span class="zis-bag-lineprice">${zisFmt(item.unitPrice * item.qty)}</span></li>`;
  }).join('');
  const subtotal = zisBagSubtotal();
  const subtotalEl = document.getElementById('zis-bag-subtotal');
  if (subtotalEl) subtotalEl.textContent = zisFmt(subtotal);
  const text = document.getElementById('zis-delivery-text');
  const bar = document.getElementById('zis-delivery-bar');
  const wrap = document.getElementById('zis-delivery-bar-wrap');
  const pct = Math.min(100, Math.round((subtotal / zisFreeDelivery) * 100));
  if (bar) bar.style.width = `${pct}%`;
  if (wrap) wrap.setAttribute('aria-valuenow', String(subtotal));
  if (text) {
    text.textContent = subtotal >= zisFreeDelivery
      ? '✦ You’ve unlocked free Lagos delivery!'
      : `You’re ${zisFmt(zisFreeDelivery - subtotal)} away from free Lagos delivery`;
  }
}

/* Add an item; optionally morph the clicked button to “Added ✓”. */
function zisAddToBag(id, qty = 1, sizeIndex = null, button = null) {
  const p = zisById.get(id);
  if (!p) return;
  const size = p.sizes[sizeIndex === null ? p.sizes.length - 1 : sizeIndex];
  const found = zisBag.find((item) => item.id === id && item.size === size.label);
  if (found) found.qty = Math.min(9, found.qty + qty);
  else zisBag.push({ id, size: size.label, qty, unitPrice: size.price });
  zisStorage.set('zis-glow-bag', zisBag);
  zisRenderBag();
  if (zisBagCountEl) {
    zisBagCountEl.classList.remove('is-bounce');
    void zisBagCountEl.offsetWidth;
    zisBagCountEl.classList.add('is-bounce');
  }
  zisShowToast('Added to bag ✦', `${p.name} (${size.label}) × ${qty} — ${zisFmt(size.price * qty)}`);
  if (button) {
    const original = button.innerHTML;
    button.classList.add('is-added');
    button.innerHTML = 'Added ✓';
    setTimeout(() => { button.classList.remove('is-added'); button.innerHTML = original; }, 1500);
  }
}

/* Bag quantity / remove controls (event delegation). */
document.getElementById('zis-bag-list')?.addEventListener('click', (event) => {
  const btn = event.target.closest('[data-bag-action]');
  if (!btn) return;
  const item = zisBag[Number(btn.dataset.bagIndex)];
  if (!item) return;
  if (btn.dataset.bagAction === 'inc') item.qty = Math.min(9, item.qty + 1);
  if (btn.dataset.bagAction === 'dec') item.qty -= 1;
  if (btn.dataset.bagAction === 'remove' || item.qty < 1) zisBag.splice(Number(btn.dataset.bagIndex), 1);
  zisStorage.set('zis-glow-bag', zisBag);
  zisRenderBag();
});
document.getElementById('zis-bag-start')?.addEventListener('click', () => {
  if (window.bootstrap) window.bootstrap.Offcanvas.getOrCreateInstance(document.getElementById('zis-bag-offcanvas')).hide();
  document.getElementById('shop')?.scrollIntoView({ behavior: zisReduceMotion ? 'auto' : 'smooth' });
});
document.getElementById('zis-bag-checkout')?.addEventListener('click', () => {
  if (!zisBag.length) { zisShowToast('Bag is empty', 'Add something lovely first.'); return; }
  const total = zisFmt(zisBagSubtotal());
  zisBag = [];
  zisStorage.set('zis-glow-bag', zisBag);
  zisRenderBag();
  if (window.bootstrap) window.bootstrap.Offcanvas.getOrCreateInstance(document.getElementById('zis-bag-offcanvas')).hide();
  zisShowToast('Order placed ✦', `Thank you! Your ${total} glow is being packed for Lagos. We’ll WhatsApp your delivery details shortly.`);
});

/* ===== Wishlist (localStorage: zis-glow-wishlist) ===== */
let zisWishlist = new Set(zisStorage.get('zis-glow-wishlist', []));
function zisRenderWishlist() {
  document.querySelectorAll('[data-wishlist]').forEach((btn) => {
    const active = zisWishlist.has(btn.dataset.wishlist);
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-pressed', String(active));
    const p = zisById.get(btn.dataset.wishlist);
    if (p) btn.setAttribute('aria-label', `${active ? 'Remove' : 'Add'} ${p.name} ${active ? 'from' : 'to'} wishlist`);
  });
  const badge = document.getElementById('zis-wishlist-count');
  if (badge) {
    badge.textContent = String(zisWishlist.size);
    badge.setAttribute('aria-label', `${zisWishlist.size} item${zisWishlist.size === 1 ? '' : 's'} in wishlist`);
  }
}
function zisToggleWishlist(id, btn) {
  const p = zisById.get(id);
  if (!p) return;
  if (zisWishlist.has(id)) { zisWishlist.delete(id); zisShowToast('Removed from wishlist', `${p.name} removed.`); }
  else { zisWishlist.add(id); zisShowToast('Saved to wishlist ♥', `${p.name} is waiting for you.`); }
  zisStorage.set('zis-glow-wishlist', [...zisWishlist]);
  zisRenderWishlist();
  if (btn) { btn.classList.remove('is-bounce'); void btn.offsetWidth; }
}
document.getElementById('zis-wishlist-btn')?.addEventListener('click', () => {
  if (!zisWishlist.size) { zisShowToast('Wishlist is empty', 'Tap a heart on any product to save it here.'); return; }
  const names = [...zisWishlist].map((id) => zisById.get(id)?.name).filter(Boolean).join(', ');
  zisShowToast('Your wishlist ♥', names);
});

/* ===== Product grid delegation: Shop Now / wishlist / quick view ===== */
document.getElementById('zis-product-grid')?.addEventListener('click', (event) => {
  const add = event.target.closest('[data-add]');
  if (add) { zisAddToBag(add.dataset.add, 1, null, add); return; }
  const wish = event.target.closest('[data-wishlist]');
  if (wish) { zisToggleWishlist(wish.dataset.wishlist, wish); return; }
  const quick = event.target.closest('[data-quickview]');
  if (quick) zisOpenQuickView(quick.dataset.quickview);
});

/* ===== Filter tabs (animate + aria-selected + live status) ===== */
let zisCurrentFilter = 'All';
document.querySelectorAll('.zis-filter-tab').forEach((tab) => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.zis-filter-tab').forEach((t) => {
      const on = t === tab;
      t.classList.toggle('is-active', on);
      t.setAttribute('aria-selected', String(on));
    });
    const filter = tab.dataset.filter;
    zisCurrentFilter = filter;
    let visible = 0;
    document.querySelectorAll('#zis-product-grid .zis-card').forEach((card, index) => {
      const match = filter === 'All' || card.dataset.category === filter;
      card.style.setProperty('--i', String(index % 4));
      if (match) {
        visible += 1;
        card.classList.remove('is-filtered-out');
        requestAnimationFrame(() => card.classList.remove('is-leaving'));
      } else if (zisReduceMotion) {
        card.classList.add('is-filtered-out');
      } else {
        card.classList.add('is-leaving');
        /* Guard against a fast second filter click: only hide if still filtered out. */
        setTimeout(() => {
          if (zisCurrentFilter !== 'All' && card.dataset.category !== zisCurrentFilter) card.classList.add('is-filtered-out');
        }, 220);
      }
    });
    const status = document.getElementById('zis-filter-status');
    if (status) status.textContent = `Showing ${visible} product${visible === 1 ? '' : 's'}${filter === 'All' ? '' : ` in ${filter}`}.`;
  });
});

/* ===== Quick-view modal ===== */
let zisQvProduct = null;
let zisQvSize = 1;
let zisQvQty = 1;
function zisQvUpdatePrice() {
  if (!zisQvProduct) return;
  document.getElementById('zis-qv-price').textContent = zisFmt(zisQvProduct.sizes[zisQvSize].price * zisQvQty);
  document.getElementById('zis-qv-qty').textContent = String(zisQvQty);
}
function zisOpenQuickView(id) {
  const p = zisById.get(id);
  if (!p) return;
  zisQvProduct = p;
  zisQvSize = p.sizes.length - 1;
  zisQvQty = 1;
  document.getElementById('zis-qv-cat').textContent = p.category;
  document.getElementById('zis-qv-title').textContent = p.name;
  document.getElementById('zis-qv-desc').textContent = p.longDescription;
  document.getElementById('zis-qv-howto').textContent = p.howTo;
  document.getElementById('zis-qv-rating').innerHTML = `<span aria-hidden="true">★★★★★</span> ${p.rating.toFixed(1)} (${p.reviews} reviews)`;
  document.getElementById('zis-qv-ingredients').innerHTML = p.ingredients.map((x) => `<li>${x}</li>`).join('');
  const img = document.getElementById('zis-qv-img');
  img.src = p.image; img.alt = p.alt;
  document.getElementById('zis-qv-media').style.background = p.tint;
  document.getElementById('zis-qv-sizes').innerHTML = p.sizes.map((s, i) => `
    <span><input type="radio" id="zis-size-${i}" name="zis-qv-size" value="${i}" ${i === zisQvSize ? 'checked' : ''}><label for="zis-size-${i}">${s.label} · ${zisFmt(s.price)}</label></span>`).join('');
  zisQvUpdatePrice();
  const modalEl = document.getElementById('zis-quickview-modal');
  if (window.bootstrap && modalEl) window.bootstrap.Modal.getOrCreateInstance(modalEl).show();
}
document.getElementById('zis-qv-sizes')?.addEventListener('change', (event) => {
  if (event.target.name === 'zis-qv-size') { zisQvSize = Number(event.target.value); zisQvUpdatePrice(); }
});
document.getElementById('zis-qv-minus')?.addEventListener('click', () => { zisQvQty = Math.max(1, zisQvQty - 1); zisQvUpdatePrice(); });
document.getElementById('zis-qv-plus')?.addEventListener('click', () => { zisQvQty = Math.min(9, zisQvQty + 1); zisQvUpdatePrice(); });
document.getElementById('zis-qv-add')?.addEventListener('click', () => {
  if (!zisQvProduct) return;
  zisAddToBag(zisQvProduct.id, zisQvQty, zisQvSize);
  const modalEl = document.getElementById('zis-quickview-modal');
  if (window.bootstrap && modalEl) window.bootstrap.Modal.getOrCreateInstance(modalEl).hide();
});

/* ===== Search modal: live filtering ===== */
function zisRenderSearch(query = '') {
  const box = document.getElementById('zis-search-results');
  if (!box) return;
  const q = query.trim().toLowerCase();
  const hits = zisProducts.filter((p) => !q || [p.name, p.category, p.description, ...p.ingredients].join(' ').toLowerCase().includes(q));
  box.innerHTML = hits.length
    ? hits.map((p) => `<button type="button" class="zis-search-item" role="listitem" data-search-product="${p.id}"><img src="${p.image}" alt="" width="44" height="52"><span><strong>${p.name}</strong><small>${p.category} · ★ ${p.rating.toFixed(1)}</small></span><span class="zis-search-price">${zisFmt(p.price)}</span></button>`).join('')
    : '<p>No matches yet — try “shea”, “turmeric” or “lip”.</p>';
}
document.getElementById('zis-search-input')?.addEventListener('input', (event) => zisRenderSearch(event.target.value));
document.getElementById('zis-search-results')?.addEventListener('click', (event) => {
  const btn = event.target.closest('[data-search-product]');
  if (!btn) return;
  const searchEl = document.getElementById('zis-search-modal');
  if (window.bootstrap && searchEl) window.bootstrap.Modal.getOrCreateInstance(searchEl).hide();
  setTimeout(() => zisOpenQuickView(btn.dataset.searchProduct), 280);
});
document.getElementById('zis-search-modal')?.addEventListener('shown.bs.modal', () => {
  zisRenderSearch(document.getElementById('zis-search-input')?.value || '');
  document.getElementById('zis-search-input')?.focus();
});

/* Initial shop state */
zisRenderBag();
zisRenderWishlist();
