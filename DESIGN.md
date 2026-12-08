<!-- Zi’s Glow — DESIGN.md (brief write-up, ~300–500 words) -->
# Zi’s Glow — Design Notes

## Brand concept

Zi’s Glow is a high-end Lagos beauty boutique crossed with a magazine spread: warm, confident, proudly Nigerian and quietly luxurious. The tagline — “Glow like you mean it.” — sets the voice. Everything points back to West African botanicals and small-batch craft.

## Palette, tied to ingredients

Every token is an ingredient. `--shea` (warm cream) is shea butter and the page ground; `--shea-deep` alternates sections. `--cocoa` is cocoa-pod brown — primary text and the dark contact band. `--honey` is the gold of baobab oil and turmeric, used for stars and highlights. `--hibiscus` is zobo pink-red: primary buttons and sale badges. `--clay` is sun-baked earth and kola warmth. `--moringa` is the sage of moringa leaves, reserved for “natural/New” signals. `--ink-soft` is muted cocoa text; the small-text variants (`--clay-deep`, `--moringa-deep`, `--honey-deep`) exist purely so every colour passes AA contrast on cream.

## Typography

Fraunces is the display voice: soft, chunky, optical serifs at huge fluid sizes, with italics for accent words like *mean* and *Glow*. Manrope does the everyday work — buttons, prices, form labels — staying legible at small sizes. All type scales with `clamp()`, so headlines grow smoothly rather than jumping at breakpoints.

## SVG packaging instead of photos

Stock photos would mismatch products and bloat a GitHub Pages site. Instead, each product is a small hand-built SVG in one consistent flat style — soft shadow, highlight stripe, Zi’s Glow label — with packaging matching its type: squat jar, dropper bottle, spray, squeeze tube, wrapped bar, lip-balm tin. Each palette hints at its hero ingredient (hibiscus pink, turmeric gold, moringa green, black-soap charcoal, baobab amber). SVGs are crisp at every size, ~2 KB each, and make the small-batch feeling deliberate.

## Organic shapes and grain

A morphing multi-value `border-radius` blob breathes behind the hero products; tall arched frames (999px top corners) present every product like a boutique doorway. A rotating circular “100% NATURAL · MADE IN NIGERIA” SVG badge, CSS honey-drops, and an SVG `feTurbulence` paper-grain overlay keep surfaces tactile and sun-warmed — clearly handmade CSS, not a framework skin.

## Layout and responsive strategy

Layout is hand-written: CSS Grid and Flexbox with custom properties in `css/style.css`, plus a consolidated media-query block at the bottom — 480px (1-column grid), 768px (hamburger menu, stacked hero, 2 columns), 1024px (3 columns), 1440px (wider container, larger type, 4 columns). The product grid also uses the fluid `repeat(auto-fill, minmax(min(100%, 260px), 1fr))` formula. Bootstrap 5.3 loads before `style.css` and is used only for interactive components (modal, offcanvas, toasts, accordion, carousel, tooltips); it never owns layout. Tested with no horizontal scroll at 320–1440px.

## Accessibility

Semantic landmarks, one `<h1>`, alt text, labelled fields, visible honey `:focus-visible` rings, keyboard-operable menu/modals/steppers, and 44px minimum tap targets throughout. `prefers-reduced-motion` disables animations, smooth scrolling and the carousel’s auto-advance. Colours were contrast-checked and darkened where needed (clay, moringa tag, star gold).
