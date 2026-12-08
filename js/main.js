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
