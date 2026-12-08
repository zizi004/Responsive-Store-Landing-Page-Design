<!--
  ============================================================================
  Zi’s Glow — README.md
  Responsive landing page / online store for a Nigerian natural skincare brand.
  ============================================================================
-->
# Zi’s Glow — Glow like you mean it

Zi’s Glow is a responsive landing page and online store for a Nigerian natural skincare brand making small-batch products from West African botanicals (shea butter, ose dudu black soap, baobab oil, moringa, hibiscus/zobo, turmeric, cocoa butter and kola nut). The hand-built HTML/CSS layout showcases editorial type, organic shapes and illustrated SVG packaging, while Bootstrap powers the interactive shopping experience — product filters, quick-view and search modals, a persistent bag and wishlist, a skin-quiz routine builder, toasts, a reviews carousel and an FAQ accordion.

- **Live site:** https://zizi004.github.io/Responsive-Store-Landing-Page-Design/
- **Repository:** https://github.com/zizi004/Responsive-Store-Landing-Page-Design
- **Design write-up:** [DESIGN.md](DESIGN.md)

## Screenshots

| Desktop (1440px) | Tablet (820px) | Mobile (390px) |
| --- | --- | --- |
| ![Desktop screenshot of Zi’s Glow](screenshots/desktop.png) | ![Tablet screenshot of Zi’s Glow](screenshots/tablet.png) | ![Mobile screenshot of Zi’s Glow](screenshots/mobile.png) |

## Requirements checklist

| Brief requirement | Where it is met |
| --- | --- |
| Brand: Zi’s Glow (curly apostrophe in visible text; `zis-glow` in files/IDs/classes/localStorage keys), Nigerian botanicals, warm/luxurious tone | Throughout `index.html` copy; IDs/classes/keys such as `#zis-product-grid`, `zis-glow-bag` in `js/main.js` |
| Prices in Naira via `Intl.NumberFormat('en-NG', { style: 'currency', currency: 'NGN', maximumFractionDigits: 0 })` | `zisMoney`/`zisFmt` in `js/main.js`; catalogue prices in `js/products.js` |
| Hand-written HTML5 + CSS3 layout (header, hero, grid, sections, footer) built in `css/style.css` with Grid, Flexbox, custom properties and own media queries | `css/style.css` — all layout; media-query block at the bottom of the file |
| Bootstrap 5.3 (jsDelivr) + Bootstrap Icons loaded **before** `style.css`, used only for components (offcanvas, modal, toasts, accordion, carousel, tooltips) + a comment block at top of `style.css` explaining the split | `<head>` of `index.html`; split comment at top of `css/style.css` |
| Vanilla JS ES6+, no build tools/npm; product data in `js/products.js`, rendered by `js/main.js`; first 4 cards as real static HTML, JS adds the rest | `js/products.js`, `js/main.js` (`zisRenderRemainingProducts`); static cards 1–4 in `index.html#shop` |
| Comments everywhere: header comment per file, section comments in HTML and CSS (`/* ===== 05. PRODUCTS ===== */` style), short comments on tricks/functions; 2-space indent | All files, e.g. numbered CSS sections 01–16 in `css/style.css`, `<!-- ===== 05.4 PRODUCT SECTION ===== -->` in `index.html` |
| Persistence in localStorage (bag, wishlist, quiz), every read/write wrapped in try/catch | `zisStorage` helper + keys `zis-glow-bag`, `zis-glow-wishlist`, `zis-glow-quiz` in `js/main.js` |
| Accessibility: landmarks, one `<h1>`, alt text, labelled fields, visible `:focus-visible`, AA contrast, keyboard access, `prefers-reduced-motion` kills animations | `index.html` semantics; `:focus-visible` and reduced-motion blocks in `css/style.css`; contrast-checked tokens |
| Relative paths only (GitHub Pages) | All `src`/`href` values are relative (`css/…`, `js/…`, `images/…`) |
| File structure as specified | `index.html`, `css/style.css`, `js/products.js`, `js/main.js`, `images/products/` (8 SVGs), `images/hero/hero.svg`, `images/favicon.svg`, `screenshots/`, `DESIGN.md`, `README.md`, `.gitignore` |
| Palette tokens `--shea #F7EFE4`, `--shea-deep #EFE2D0`, `--cocoa #3A2318`, `--honey #D9A441`, `--hibiscus #B23A48`, `--clay #C97B5A`, `--moringa #7F8F6A`, `--ink-soft #6E5A4C` | `:root` in `css/style.css` (plus AA-deepened variants for small text) |
| Google Fonts Fraunces + Manrope, fluid type with `clamp()` | `<head>` links; e.g. `h1 { font-size: clamp(2.6rem, 7vw, 6.5rem); }` in the hero rule |
| Morphing blob (multi-value border-radius + `@keyframes`) behind hero products | `.zis-hero-blob` + `@keyframes zis-blob-morph` |
| Arched product frames `999px 999px 24px 24px`, different soft tint each | `.zis-card-media` with per-product `--tint` (static style attr / `js/products.js`) |
| Paper grain: SVG `feTurbulence` fixed overlay at low opacity | `body::before` in `css/style.css` |
| Ingredients marquee, duplicated track, `translateX` keyframes, pauses on hover | `.zis-marquee-track` (+ `@keyframes zis-marquee-scroll`) |
| Scroll reveal via IntersectionObserver `.is-visible`, `--i` stagger, `@supports` + `animation-timeline: view()` enhancement | `zisRevealObserver` in `js/main.js`; `.reveal` rules + `@supports` block |
| Glassy sticky header (blur + cream tint + border after scroll, JS class toggle) | `.zis-header.is-scrolled` + scroll listener in `js/main.js` |
| Card hover: lift, illustration tilt/rise, key-ingredients strip slides up | `.zis-card:hover` choreography in `css/style.css` |
| Gradient-text and outline-text accents | `.zis-gradient-text`, `.zis-outline-text` utilities + hero/contact headings |
| Rotating circular “100% NATURAL · MADE IN NIGERIA ·” badge (SVG textPath + CSS), honey-drop shapes | `.zis-spin-badge`, `.zis-honey-drop` in `index.html`/`css/style.css` |
| Custom form styling: pill inputs, custom checkbox, honey focus rings | `.zis-pill-input`, `.zis-consent` (newsletter) in `css/style.css` |
| One illustrated SVG per product in `images/products/<slug>.svg` via `<img alt>`, packaging by type, ingredient palettes, label with product name; hero composition in `images/hero/`; SVGs optimised (viewBox, no width/height attrs, no raster) | 8 files in `images/products/`, `images/hero/hero.svg`, `images/favicon.svg` |
| Header: logo (Fraunces italic + sun/drop SVG), nav Home/Shop/Ingredients/Our Story/Reviews/Contact with smooth scroll + active highlighting, search icon (modal), wishlist & bag icons with count badges, announcement bar (“Free delivery in Lagos on orders over ₦30,000 ✦ Pay on delivery available”) | `index.html` header; active-link IntersectionObserver in `js/main.js` |
| Mobile <768px: hand-built hamburger (CSS lines → X), full-screen cream menu, big Fraunces links, staggered reveal (own CSS/JS, not Bootstrap navbar) | `#zis-burger`, `#zis-mobile-menu`; `@media (max-width: 768px)` block |
| Hero: eyebrow “NEW · THE HIBISCUS GLOW EDIT”, huge headline with italic accent (“Glow like you *mean* it.”), paragraph, “Shop Now” + “Find my routine” buttons, trust row (★ 4.9 from 2,000+ reviews · Cruelty-free · Made in Nigeria), rotating badge on morphing blob | `index.html` `#home` hero section |
| Shop: title “Shop the Glow”; tabs All/Cleanse/Treat/Moisturise/Body/Lips with animated filtering + `aria-selected`; 8 products with the brief’s exact names/prices — Shea Cloud Body Butter ₦12,500 · Ose Dudu Black Soap Bar ₦4,500 · Hibiscus Glow Toner ₦9,800 · Baobab Radiance Face Oil ₦15,000 · Turmeric Brightening Cleanser ₦8,200 · Moringa Night Cream ₦13,500 · Cocoa Kiss Lip Balm ₦3,500 · Kola Nut Eye Serum ₦11,000 | `#shop` section, `.zis-filter-tab` logic in `js/main.js`, data in `js/products.js` |
| Each card: image, name, description, “Shop Now” button, price, star rating, tag (Bestseller/New/-15%), wishlist heart, hidden key-ingredients strip | Card markup (static 1–4 + `zisCardHTML` template for 5–8) |
| Grid: `repeat(auto-fill, minmax(min(100%, 260px), 1fr))` + explicit 1/2/3/4-column media queries | `.zis-product-grid` + breakpoint block at end of `style.css` |
| “Shop Now” adds to bag: button morphs to “Added ✓”, badge bounce, Bootstrap toast | `zisAddToBag` + `zisShowToast` in `js/main.js` |
| Quick-view modal: large illustration, full description, how-to-use, ingredient badges, size selector changing price, quantity stepper, “Add to bag” | `#zis-quickview-modal` + `zisOpenQuickView` in `js/main.js` |
| Ingredients: 6 tiles (shea, black soap, baobab, moringa, hibiscus, turmeric) with SVG icon, name, origin, benefit; asymmetric `grid-template-areas` desktop grid collapsing on mobile; hover/tap expands detail | `#ingredients`, `.zis-ing-grid` areas + expand logic in `js/main.js` |
| Quiz “Find my routine”: 3 steps (skin type, concern, time), progress bar, recommended 3-product routine, “Add routine to bag”, result saved to localStorage with “Your routine” reminder on return | `#quiz` section; quiz engine in `js/main.js` (`zisQuizSteps`, `zisRecommendRoutine`) |
| Our Story: CSS/SVG-art panel (sun over shea trees), Zi’s Lagos-kitchen story, 3 count-up stats (12 botanicals, 2,000+ customers, 0 nasties) | `#story`; counters via IntersectionObserver in `js/main.js` |
| Reviews: Bootstrap carousel, quote cards, initial avatars, star ratings, Lagos/Abuja/Port Harcourt (+Enugu); auto-advance off under reduced motion | `#zis-reviews-carousel`; reduced-motion handling in `js/main.js` |
| FAQ: Bootstrap accordion, 5 questions (delivery, pay on delivery, allergies, returns, sensitive skin) | `#zis-faq-accordion` |
| Newsletter/Contact: dark cocoa band, “Get 10% off your first glow”, email + custom consent checkbox, JS validation with inline errors, success toast with `ZIGLOW10`; WhatsApp placeholder, hello@zisglow.com, Lagos address placeholder | `#contact`; validation in `js/main.js` |
| Footer: multi-column (logo+line, Shop, Help, socials with aria-labels/hover, payment row Visa/Mastercard/Bank transfer/Pay on delivery), “© 2026 Zi’s Glow. Made with love in Lagos.” with JS year, back-to-top; becomes accordion-like stack on mobile via own CSS (`<details>` columns) | `index.html` footer; `.zis-footer-*` rules |
| Bag offcanvas (right): line items with thumbnails, +/− and remove, subtotal, free-delivery progress (“You’re ₦X away from free Lagos delivery”), Checkout → success toast + clears bag, empty state with “Start shopping”, persisted | `#zis-bag-offcanvas`; `zisRenderBag` in `js/main.js` |
| Responsive breakpoints block at bottom of `style.css`: 480px, 768px, 1024px, min-1440px, each commented; fluid `clamp()`/`min()`, images never overflow, ≥44px tap targets, no horizontal scroll from 320px | Final section of `css/style.css`; tested widths below |
| Screenshots in `/screenshots` (desktop 1440×3200, tablet 820×3600, mobile 390×5200) taken with headless Chrome; `?screenshot=1` forces reveals visible (`html.zis-screenshot`) | `screenshots/desktop.png`, `tablet.png`, `mobile.png`; screenshot-mode rules in `css/style.css` + `js/main.js` |
| `DESIGN.md` (~300–500 words): concept, palette-per-ingredient, Fraunces+Manrope, SVG rationale, shapes/grain, layout approach, breakpoints, accessibility | [DESIGN.md](DESIGN.md) (489 words) |

## Tech used

- Hand-written HTML5 + CSS3 (Grid, Flexbox, custom properties, media queries) in `css/style.css`
- Bootstrap 5.3 + Bootstrap Icons (jsDelivr CDN) — interactive components only; custom CSS loads after it and wins
- Vanilla JavaScript (ES6+), no build tools, no npm; `localStorage` persistence
- Google Fonts: Fraunces (display) + Manrope (body/UI)
- Hand-made SVG illustrations (no stock photos, no raster images)

## Features

- Sticky glassy header with announcement bar, active-link highlighting and a hand-built animated hamburger/full-screen mobile menu
- Live product search modal, wishlist hearts with header badge, and a bag offcanvas with quantities, subtotal and free-delivery progress (all persisted)
- Product grid with animated category filters, hover ingredient strips, and a quick-view modal with size/quantity pricing
- 3-step skin quiz that recommends and saves a personalised 3-product routine
- Count-up story stats, reviews carousel, FAQ accordion, validated newsletter with welcome code, toasts for every action

## How to run locally

```bash
git clone https://github.com/zizi004/Responsive-Store-Landing-Page-Design.git
cd Responsive-Store-Landing-Page-Design
python3 -m http.server 8000
# then open http://localhost:8000/
```

You can also open `index.html` directly in a browser (relative paths work either way).

## Testing notes

Tested in headless Chrome at **320, 360, 390, 768, 820, 1024, 1280 and 1440px** widths: no horizontal scroll at any width, product grid switches 1 → 2 → 3 → 4 columns as specified, and the bag, wishlist, filters, quick view, search, quiz, newsletter validation and counters all work with **zero console errors**. Reduced-motion behaviour (animations off, carousel not auto-advancing) and the small-target/contrast audit were also verified; the three screenshots above were captured at 1440×3200, 820×3600 and 390×5200 with `?screenshot=1`.
