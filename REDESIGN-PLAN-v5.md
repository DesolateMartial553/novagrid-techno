# REDESIGN-PLAN-v5: NovaGrid, "Lights On"

Plan only. Nothing built, index.html untouched. Date 2026-11-09. Supersedes DESIGN.md (v3/v4 slide-deck and wireframe concepts). Branch stays `redesign/2026-11`, nothing pushed without the owner's word.

Research basis: owner's list as probed in `~/Work-Projects/design-tools/top-sites/` (report.html, results.jsonl, nodeck-analysis.md) plus fresh live measurements on 2026-11-09 (computed styles via chrome-devtools: Kereliott, ScreenTune, Midnight, White Desert, Gil Huybrecht, Typewave). Note: `~/Documents/top websites` does not exist on this machine; the list is `top-sites/urls.txt`. Also read: LESSONS.md, DESIGN.md, RESOURCES.md, HANDOFF.md, current index.html.

---

## 1. Concept and hero idea

**Concept: "Lights On."** A dark, quiet page that reads like a cinema or a shop window after closing time: near-black, one warm tungsten light, and the only bright things on the page are the real websites I have made. The studio does not decorate the page; it lights the work.

**Hero idea: the mockup is the hero.** The first screen is a plain promise ("I'll build your website before you pay for it.") with one button. Under it, a real concept-site screenshot (Church Hill Autos, the garage) rises from the bottom edge inside a thin-bordered frame. Scrolling pins that frame and expands it to nearly full-bleed, so the visitor ends up "standing inside" a finished garage site. That is the pitch ("I already made your mockup") performed in one gesture, with a real artefact, not an illustration.

**Mood in 3 seconds:** "Calm, expensive, and he's already done the work." Not clever, not techy, not a slide deck.

## 2. Resolving the tension: dark cinematic vs. a Northfield garage or takeaway owner

The visitor is a tradesperson on a phone, probably between jobs. They are not judging typography; they are asking "is this bloke real, what does it cost, can I see it, how do I ask." Rules that make dark premium also make it credible:

1. **Plain words carry the page.** Headlines are first-person, short, no agency vocabulary (no "craft", "elevate", "digital presence", "solutions"). Cinema lives in the visuals and motion, never in the copy.
2. **Show their world, not ours.** The proof is eight sites for garages, takeaways, salons, shops and builders, shown big and real. The owner sees "that's a garage like mine" before any explanation.
3. **Price on the page, early.** A one-line price signal ("From £299.99, first mockup free") sits in the hero footnote, then full packages in their own section. Never behind a form.
4. **One action, repeated:** "Get my free mockup". Single accent colour is reserved for it. Same label everywhere (nav, hero, packages, closing).
5. **Low-friction contact.** Form asks name, business, email (phone optional), as now. Add WhatsApp and click-to-call **only when a real number exists** (none today; see Placeholders). Sticky bottom CTA on mobile.
6. **Dark does not mean heavy.** Body text 18px+ at high contrast; large tap targets (min 48px); content visible without JS; mobile page weight stays small (poster images only, no video).
7. **Honest about the concept sites.** Keep the existing line: concept sites made free, the businesses did not commission them. This is a trust asset, not a footnote to hide.
8. **No agency-for-agencies tells:** no manifesto, no "selected work 2026", no cursor gimmicks, no giant outlined type, no marquee of buzzwords.

## 3. Reference sites chosen (7) and what to borrow

All measured live 2026-11-09 unless marked "probe" (from results.jsonl/report). Borrow mechanics only, never layouts or copy.

| # | Site | Measured facts | Borrow | Do NOT copy |
|---|---|---|---|---|
| 1 | **kereliott.com** (dark, quiet) | bg `#161C1A`, text `#EBE9DE`, sand `#F3F1E6`; one typeface; body 29px/36 at 1440; 12-col grid, 40px gutter, 20px col gap; images fade/drift with `opacity 3s` and `transform 3s cubic-bezier(.22,1,.36,1)`; cream button, 3px radius; page 14 screens | The restraint: one dark field, cream text, photos floating in generous darkness. Slow ease-out entrance curve. Cream (not white) text on a warm-tinted dark | 3s durations (too slow for impatient owners); giant body copy |
| 2 | **screentune.app** (hero becomes a screenshot) | Heading 64px / 69px, weight 300, tracking -1.408px (-0.022em); body 16/25.6; ease `cubic-bezier(.16,1,.3,1)` for 150-300ms UI, `(.22,1,.36,1)` for 1s moves; 3 sticky + 10 fixed elements; native CSS scroll-driven animation; hero screenshot sits in a rounded dark frame (radius ~12-30px) | **The scroll moment**: hero shrinks/expands into a framed screenshot of the real product | Its light cream hero; its parallax-heavy lower page |
| 3 | **askmidnight.com** (dark navy + cream) | bg `#07172A`, cream `#F4EFE6` / `#FAF7F1`; Public Sans 500, h2 48/48, tracking -1.92px (-0.04em); body 18/24; easing `(.22,1,.36,1)` 250-400ms; native scroll-driven CSS | Tight single-grotesk headline setting; dark band with a cream band for rhythm | The blurred WebGL ring imagery (heavy, abstract, irrelevant to trades) |
| 4 | **typewave.blendmodes.com** (near-black product) | bg `#0F0F0E`, text `#E6E3DA`, surface `#191918`; h `96/96` and `72/72`, weight 500, tracking -1.2px; body 20/28; button `#E6E3DA` fill with `#0F0F0E` text, radius 4px; 5 sticky elements; Lenis | The exact dark-neutral palette logic (warm off-black, warm off-white, one inverted button). Sticky-section storytelling | Saturated orange/lime stage fields; Lenis |
| 5 | **white-desert.com** (cinematic title card) | Title words 224-280px, weight 400, line-height 0.9; Inter Tight; secondary buttons `rgba(31,42,68,.2)` fill, 2px radius; 29.9 screens; native scroll-driven + View Transitions; ease `(.4,0,.2,1)` 600ms and `(.76,0,.24,1)` 450ms | Film-title-card scale idea (one big line owning the screen) and `(.76,0,.24,1)` for the section/nav transitions | Luxury-travel copy; footage; 30-screen length |
| 6 | **gilhuybrecht.com** (probe + live look) | Black field, all text one 14px size, projects as numbered runs of small page screenshots (`1, 2, 3...`), Grid/Gallery toggle, Lenis | **The work section idea**: numbered contact sheet of real page screenshots on black, captions tiny and quiet | The all-small-type austerity and WebGL; far too cryptic for owners |
| 7 | **revelatio.studio** (probe) | One image resolves from a small mosaic to full-bleed on scroll; GSAP + ScrollTrigger + Lenis; 1 screen with pinned stages | Confirms the "small image grows to full-bleed" mechanic is the premium-feeling one; our build uses CSS only | Glyph-mosaic effect, CRT curve, the libraries |

Also considered and rejected: Milledollars (needs full-screen film), Vero New-York (3D object), Aspen Search / MONOLOG (editorial grids a tradesperson will not decode), Nodeck (slide deck, rejected by owner).

**Pattern across the dark set (measured):** warm off-black `#0F0F0E` to `#161C1A`, warm cream text `#E6E3DA` to `#F3F1E6`, a single sans at weight 300-500 with negative tracking -0.02 to -0.04em, headings 48-96px, body 16-20px, easing `cubic-bezier(.22,1,.36,1)` (appears in 5 of 6), UI transitions 150-400ms, entrances 700ms-1s, native CSS scroll-driven animation preferred over libraries on the premium ones. None use a saturated accent on the dark field. Our tokens follow this.

## 4. Tokens

### Colour (ONE accent)
| Token | Hex | Use |
|---|---|---|
| `--bg` | `#0C0C0B` | page |
| `--bg-2` | `#141412` | alternate band |
| `--surface` | `#1A1A17` | cards, form fields |
| `--line` | `#2C2B26` | hairlines, card borders |
| `--text` | `#ECE8DD` | headings, body (contrast on `--bg` about 15:1) |
| `--muted` | `#A39E91` | secondary text (about 7:1 on `--bg`; do not go darker) |
| `--accent` | `#E2A93B` | **brass, the CTA and nothing else** (tungsten-lamp warmth). Text on accent: `#14120D` (about 9:1) |
| `--accent-glow` | `rgba(226,169,59,.14)` | one soft radial light behind the hero frame; focus rings use `--accent` |

Rules: accent appears on the CTA buttons, the focus ring, and at most one underline per screen. No second accent, no gradients on text, no neon, no lime/blue/coral. Light behind the frame is a single warm radial, never a rainbow mesh.

### Type (all already in `fonts/`, no new downloads)
- **Display and body: Instrument Sans** (variable 400-700, `fonts/instrument-sans-latin.woff2`). Headlines weight 500, tracking -0.035em, line-height 0.98 to 1.04. Body weight 400, line-height 1.55.
- **Labels: JetBrains Mono** (`fonts/jetbrains-mono-latin.woff2`), 12-13px uppercase tracking +0.08em, used only for index numbers, tiny captions and the footnote.
- **Remove** Big Shoulders Display and Space Grotesk `@font-face` rules and files from use (they carry the loud/techy v3-v4 feel and cost bytes). Preload only the Instrument Sans file.
- Scale (desktop 1440 / mobile 390): h1 `clamp(2.75rem, 7.2vw, 6.5rem)` = 104px / 44px; h2 `clamp(2rem, 4.4vw, 4rem)` = 63px / 32px; h3 `clamp(1.25rem, 1.8vw, 1.625rem)`; body 18px (never below 17px on mobile); sub-lead 20-22px; mono label 12px.
- Never outlined or stroked type.

### Spacing, shape, texture
- 8px base. Section padding 144px desktop / 80px mobile. Container max 1240px, gutter 40px / 20px. 12-col grid desktop, 4-col mobile.
- Radius: frames and cards 14px, buttons 999px (pill, one shape for the CTA only), form fields 10px. Hairline borders `1px solid var(--line)`.
- Texture: a faint static film-grain overlay (use a small 128px `grain.webp` tile in `img/`, not an inline data-URI, which the CSP `img-src` may block; opacity .05, `pointer-events:none`). Optional; drop if Lighthouse complains.

## 5. Sections (desktop 1440 and separate mobile 390)

Order: Nav, Hero, Scroll moment, Work, Process, Packages, Questions, Closing CTA + form, Footer.

### 5.1 Nav
- **Desktop:** fixed, 72px, transparent at top, becomes `rgba(12,12,11,.72)` + `backdrop-filter: blur(14px)` after 24px scroll. Left: wordmark "NovaGrid" (Instrument Sans 600, 20px). Centre/right: Work, How it works, Prices, Questions. Far right: pill CTA "Get my free mockup" (accent). Anchor links use `scroll-margin-top: 88px` plus smooth scroll (CSS `scroll-behavior:smooth`, off under reduced motion). Must be verified live (known sticky-header anchor bug).
- **Mobile:** 56px bar: wordmark left, pill CTA "Free mockup" right, no hamburger. The four links live in the footer and the page is short enough to scroll. (Fewer controls, nothing to break.) Tap area 48px.

### 5.2 Hero (100svh, min-height 680px)
- **Desktop:** left-aligned text block, vertically placed at 22% from top. Eyebrow-free. H1 on two lines: "I'll build your website / before you pay for it." (104px, max 2 lines at 1440, 2-3 at 1280). Sub 20px, max-width 52ch. One accent pill CTA "Get my free mockup" (56px tall). Under it the mono footnote: `£0 first mockup · no card · 1–2 wks build`. Below at the bottom edge, the **frame** (Church Hill Autos `desktop.webp` 1440x900 in a 14px-radius bordered frame, width 72vw, centred) rises so its top 36% is visible at 900px viewport height; warm glow `--accent-glow` radial behind it. CTA and price footnote must be above the fold at 1440x900 and 1280x720.
- **Mobile:** H1 44px in 3 lines, sub 17px, full-width accent CTA (56px), footnote below. The frame is the **phone screenshot** (`church-hill-autos-phone.webp` 390x844) in a rounded phone-proportion frame, 78vw wide, peeking from the bottom (top 30% visible). Sticky bottom CTA bar appears once the hero CTA leaves the viewport.

### 5.3 Scroll moment: "Walk into the site" (pinned, 220vh runway desktop / 160vh mobile)
- **Desktop:** the frame's container is `position: sticky; top: 0; height: 100svh` inside a 220vh section. Scroll progress 0 to 1 drives: frame width 72vw to 92vw and radius 14px to 6px; the hero headline (already above) is out of view; two small captions fade in on the frame's left and right edges in turn: left "Church Hill Autos, a garage in Northfield" (mono), right "Made before they were asked. Live, tested, 95+ speed score." (see Placeholders on the score claim). At progress >.85 the CTA reappears under the frame: "Want yours? Get my free mockup". The phone screenshot slides in from the right and overlaps the frame's lower-right corner (translateX 8vw to 0, opacity 0 to 1), showing the same site on a phone.
- **Mobile:** same pin but 160vh; frame is the phone shot growing from 78vw to 92vw; a single caption beneath swaps once. If the pin feels janky on a real phone, fall back to no pin (static framed image with a one-time reveal). Decide after testing on a real handset.

### 5.4 Work: "Eight local businesses. Eight sites. Nobody asked me to."
- **Desktop:** numbered contact sheet. Row 1: two large cards (Church Hill Autos, Aladdins Longbridge), each 6 cols. Rows 2-3: six 4-col cards in 3x2 (D&D Hairsalon, Lani Builders, Backyard Bar & Grill, Little Italy Menswear, Bright Products, Bang Bang Bargain Clothes). Each card: screenshot (720w image, 16:10), mono index "01" top-left outside the frame, caption row below: name, trade, `speed 95 · accessibility 100 · SEO 100` (real numbers, see Placeholders re: date). Whole card is a link to the live concept site (target _blank, rel noopener, visible "Open live ↗" on hover/focus). Hover (fine pointers only): image scale 1.03 over 600ms, border to `--text` at 30%.
- **Mobile:** single column, 16:10 cards stacked at full width, each tap opens the concept site. No horizontal carousel (swipe areas conflict with page scroll; owners miss them). Index numbers stay.
- Footnote (kept, real): "Concept sites made free; the businesses did not commission them."

### 5.5 Process: "How it works" (4 steps, real copy)
- **Desktop:** left column sticky heading "From first message to a live site". Right column four steps as a vertical list: Discover (free), Design (free concept), Build (hand-coded), Launch. Large mono numbers `01-04`, each step a hairline-separated row; as each row passes the viewport middle it goes from `--muted` to `--text` (scroll-driven opacity 0.45 to 1).
- **Mobile:** stacked rows, numbers left, no sticky heading, all rows at full opacity (no scrubbed dimming).

### 5.6 Packages: "Simple prices, no surprises"
- **Desktop:** three equal cards on `--surface`, Standard marked "Recommended for most shops" with a 1px `--accent` border (the only accent use besides CTA). Price at 56px weight 500: Starter £299.99, Standard £599.99, Premium £749.99. Bullets are the existing real ones. Each card ends with the same pill "Start with a free mockup" (Standard filled accent, others outline `--text`). Under the cards: "Every project starts with a free mockup. If you need something beyond these packages, ask for a written quote before any work starts."
- **Mobile:** stacked, Standard first, then Starter, then Premium; same buttons, full width.

### 5.7 Questions
- Keep the five real FAQ items as an accordion (button + `aria-expanded`). Desktop: heading left (4 cols), accordion right (8 cols). Mobile: stacked. Reword "we" to "I" only after the owner confirms the first-person voice (see Placeholders).

### 5.8 Closing CTA + form
- Full-width dark band with the same warm glow. Headline: "Tell me your business name. I'll send you the mockup." The existing "type your business name" behaviour is reused: typing the name personalises one line ("Send Dave's Autos the real one" style) - reuse existing JS where it is already CSP-safe. Three-step form kept as is (name, business, email, optional phone, note), opening the visitor's mail app (current mailto behaviour; existing Web3Forms note in RESOURCES.md stays as is, no change). Desktop: copy left, form right. Mobile: copy then form, full-width fields 52px tall, `inputmode`/`autocomplete` kept.

### 5.9 Footer
Wordmark, `novagridtechno@gmail.com`, Privacy link, footer links (Work, How it works, Prices, Questions) for mobile, line "Based in Birmingham, UK". A small mono line: "Concept sites made free; the businesses did not commission them." No giant wordmark.

## 6. Motion spec

Library budget: **none.** Native CSS plus a tiny vanilla script (<2 KB min) for the nav state, accordion, and fallback reveals. No GSAP, no Lenis (smooth-scroll libraries break anchors under a fixed header and add weight; CSS `scroll-behavior:smooth` is enough). Single-file CSP: no inline `style=""`, drive animation through CSS custom properties set by classes, recompute hash with `python3 ~/Work-Projects/tools/csp-hash.py index.html`, then `--check`.

| What | Trigger | Mechanic | Easing / duration | Reduced-motion |
|---|---|---|---|---|
| Hero text in | page load | CSS `@keyframes` opacity 0 to 1 + translateY 16px to 0, 80ms stagger across h1 lines, sub, CTA | `cubic-bezier(.22,1,.36,1)`, 800ms | shown instantly |
| Hero frame rise | page load | translateY 12vh to 0 + opacity 0 to 1 | same curve, 1200ms, 200ms delay | shown instantly |
| Scroll moment (frame expand) | scroll through sticky runway | `animation-timeline: view()` / `scroll()` on the sticky section, properties limited to `transform` (scale, translate) and `opacity`; radius via two fixed-radius layers not animated | linear (scrubbed), `animation-range: entry 0% cover 60%` style ranges | frame static at final size, captions visible, no pin |
| Captions / phone shot | same scroll timeline | opacity, translateX | scrubbed | static visible |
| Section reveals | element enters viewport | `animation-timeline: view()`, `animation-range: entry 10% entry 45%`, opacity + translateY 24px | scrubbed; fallback IntersectionObserver adds `.in` class, 700ms `(.22,1,.36,1)` | no animation |
| Process rows brighten | row crosses middle | scroll-driven opacity .45 to 1 | scrubbed | all at 1 |
| Card hover (fine pointer) | `:hover` inside `@media (hover:hover) and (pointer:fine)` | image `scale(1.03)`, border-color | 600ms `(.16,1,.3,1)` | none |
| Nav background | scroll > 24px | class toggle via IntersectionObserver on a sentinel | 250ms ease | instant |
| Button press | `:active` | `scale(.98)` | 120ms | none |
| Accordion | click | grid-template-rows 0fr to 1fr (no height animation) | 300ms `(.4,0,.2,1)` | instant |

Rules: only `transform` and `opacity` animate; no `filter`, no layout properties; `will-change` only on the frame; `@supports (animation-timeline: view())` wraps scroll-driven rules, with a plain visible state as the default so content is never hidden without JS or support; one `prefers-reduced-motion: reduce` block that removes everything above; no auto-playing video, no cursor effects, no sound.

**Performance budget (mobile):** HTML+inline CSS/JS under 60 KB; first paint needs only the Instrument Sans file (preload) and the hero frame image (preload, `fetchpriority="high"`, width/height set; use the 720w WebP for mobile via `srcset`, ~60 KB); work images lazy, `decoding="async"`, explicit dimensions (CLS 0); total page under 1.6 MB on first full scroll; LCP < 2.0s, CLS < 0.02, TBT < 100ms. Target Lighthouse mobile: Performance 95+, Accessibility 100, Best Practices 100, SEO 100 (the concept sites hit 95-98 / 100 / 100 so this site must not look worse than its own portfolio).

## 7. Imagery plan

**Existing (use):** `img/work/*-desktop.webp` (1440x900), `-desktop-720.webp`, `-desktop-480.webp`, `-phone.webp` (390x844), `-tablet.webp` (576x768) for all eight concept sites. Hero and scroll frame: Church Hill Autos desktop + phone. Work cards: `-desktop-720.webp` with `srcset` 480/720 (already generated).

**Needed (new):**
1. **Re-capture all eight screenshots.** The concept sites were redesigned and pushed live 2026-11-03 (LESSONS.md); the current `img/work` shots and the card scores (2 Oct 2026) may predate that. Capture fresh 1440x900 and 390x844 WebP from the live Pages URLs and re-run mobile Lighthouse for the caption numbers. Until then the displayed scores are "2 Oct 2026" results (the current page already says so).
2. **Hero glow asset:** none needed; CSS radial gradient. 
3. **Optional grain:** 128x128 WebP tile, under 4 KB.
4. **Owner portrait (optional, strongly recommended later):** one real, honest photo of the owner for the footer or closing band. Do not use stock or AI faces. Placeholder until supplied.
5. **No** stock photography, 3D renders, video or illustrations. The concept-site screenshots are the entire visual language.

Frame treatment: 1px `--line` border, 14px radius, soft shadow `0 40px 120px rgba(0,0,0,.6)`, a subtle top-edge highlight `inset 0 1px 0 rgba(255,255,255,.06)`. No fake browser chrome with traffic-light dots (cartoon tell).

## 8. Copy direction and draft headlines

Voice: one person, plain, specific, a bit dry. Short sentences. Prices in numerals. No exclamation marks, no emoji. First-person "I" assumes a one-person studio; the current site says "we", so **confirm with the owner before switching** and keep one voice site-wide.

| Where | Draft |
|---|---|
| Hero H1 | I'll build your website before you pay for it. |
| Hero sub | Garage, takeaway, salon, shop or builder in Northfield? Tell me your business name and I'll make you a free mockup. If you like it, packages start at £299.99. |
| Hero CTA | Get my free mockup |
| Hero footnote (real, from current site) | £0 first mockup · no card · 1–2 wks build |
| Scroll-moment caption L | Church Hill Autos, MOT garage, Northfield |
| Scroll-moment caption R | A concept I made before anyone asked. Open it and try it yourself. |
| Work H2 | Eight local businesses. Eight sites. Nobody asked me to. |
| Work sub | Garages, takeaways, salons, shops, builders. Each one a working site you can open on your phone. |
| Process H2 | From first message to a live site |
| Packages H2 | Simple prices, no surprises |
| Packages line | Every project starts with a free mockup. |
| FAQ H2 | A few fair questions |
| Closing H2 | Tell me your business name. I'll send you the mockup. |
| Footer | Based in Birmingham, UK. Concept sites made free; the businesses did not commission them. |

Facts allowed: prices (299.99 / 599.99 / 749.99), 8 concept sites, Lighthouse numbers as already listed per site (dated), 1-2 weeks, free first mockup, hand-coded, Birmingham/Northfield. Everything else is a placeholder.

### Placeholders (mark visibly in code comments and in the delivered page where relevant; never fake)
- `[OWNER: WhatsApp number]` and `[OWNER: phone for click-to-call]`: none exists; add buttons only when provided (nav, hero secondary text link, sticky bar).
- `[OWNER: first-person "I" vs "we"]` and `[OWNER: name for sign-off]`.
- `[OWNER: portrait photo]`.
- Lighthouse caption numbers: real as of 2 Oct 2026; **re-run after the 3 Nov redesigns** before showing them; if not re-run, keep the "2 Oct 2026" label.
- "95+ speed score" in the scroll caption: only use if all eight re-run at or above it; otherwise show Church Hill's own real number.
- No testimonials, no review counts, no "trusted by", no client logos, no invented stats. The concept sites are described as concept sites, never as clients.

## 9. Explicitly banned

Slide-deck navigation; scroll-snap or wheel-hijacking; pinned sections longer than the 220vh moment; neon, lime, coral, cobalt, rainbow or gradient text; sticky notes, doodles, cartoon cursors, mascots, emoji; outlined/stroked giant type; "Line one. *italic accent two.*" headlines; serif italic accents; eyebrow pills; twin equal buttons; fake traffic-light browser chrome; stock photography; AI-generated people; marquee tickers; custom cursors; parallax on text; auto-playing video or sound; GSAP/Lenis/Three.js/any CDN script; inline `style=""` attributes; `aria-label` that differs from visible link text; horizontal carousels on mobile; any invented number, review or client claim; a second accent colour; "premium", "elevate", "craft", "digital presence", "solutions" in copy.

## 10. Verification checklist (do before telling the owner it's done)

1. **Viewports:** 1440x900, 1280x720, 768, 390x844. `document.documentElement.scrollWidth <= innerWidth` at each (zero horizontal overflow; use `minmax(0,1fr)` on grid columns that hold wide content). Hero CTA and price footnote above the fold at 1440x900 and 1280x720; CTA visible without scrolling on 390x844.
2. **Nav/anchors, clicked live in a real browser:** every nav link and footer link lands with the section heading visible below the fixed header (no swallowed anchors); CTA buttons all go to `#ask`; accordion opens/closes by mouse and keyboard; sticky mobile CTA appears after the hero CTA leaves view and does not cover form fields or the footer.
3. **Scroll moment:** scrub up and down at 1440 and on a real phone width; no jitter, no layout shift, frame ends at the planned size, reduced-motion shows the static version (emulate `prefers-reduced-motion: reduce`).
4. **No-JS and no-`animation-timeline` fallback:** all content visible and readable.
5. **Lighthouse mobile** (chrome-devtools, save `report.json` under `rollout/lighthouse/`): Performance 95+, Accessibility 100, Best Practices 100, SEO 100. Fix contrast failures by tuning real colours, not guessing.
6. **CSP:** console shows zero CSP violations; `grep -n 'style="' index.html` returns nothing; run `python3 ~/Work-Projects/tools/csp-hash.py index.html`, then `--check`; no external requests in the network panel.
7. **Console:** zero errors/warnings at 1440 and 390.
8. **Images:** every `<img>` has real `width`/`height` read from the actual files (not guessed from filenames), `alt`, lazy where below the fold; hero image preloaded; CLS under 0.02.
9. **Links:** all eight work links open the live Pages URLs (HTTP 200); mailto and privacy links work; 404 page and sitemap unchanged.
10. **Contrast spot check:** muted text on `--bg` and on `--surface`; text on `--accent`; focus ring visible on every control.
11. **Facts audit:** diff every number and claim against this plan's allowed-facts list; no stray "we/I" mixes; placeholders are either filled by the owner or clearly absent from the page.
12. Keep existing meta, JSON-LD, canonical and share tags; update `<title>`/description only if copy changes make them wrong.

---

## 11. Preview brief: three key frames (build a static or lightly animated comp from this)

All frames: bg `#0C0C0B`, text `#ECE8DD`, muted `#A39E91`, accent `#E2A93B`, Instrument Sans, warm radial glow `rgba(226,169,59,.14)` behind the frame, no grain required for the comp.

**Frame 1: Hero (1440x900).** Nav 72px: "NovaGrid" left, four muted links centre-right, accent pill "Get my free mockup" far right. H1 "I'll build your website before you pay for it." in two lines, 104px, weight 500, tracking -0.035em, left edge at 120px, top of text at 150px. 20px muted sub below (max 52ch), then a 56px accent pill "Get my free mockup" (text `#14120D`), then the 12px mono footnote "£0 first mockup · no card · 1–2 wks build". Bottom: the Church Hill Autos 1440x900 screenshot in a 1px `#2C2B26` border, 14px radius frame, 72vw wide (about 1040px), centred, only its top ~320px visible above the viewport bottom edge, with the warm glow bleeding up behind its top edge and a faint dark vignette on the left/right edges. Mobile twin (390x844): H1 44px three lines, 17px sub, full-width accent CTA, footnote, phone screenshot frame (78vw) peeking from the bottom, 56px nav with "NovaGrid" and a small accent pill "Free mockup".

**Frame 2: Scroll moment (1440x900, mid-scroll about 70%).** The same frame has expanded to 92vw (about 1325px), radius 6px, vertically centred, nearly filling the screen; the glow has widened behind it. Left-edge caption (mono 12px, uppercase, muted): "01 Church Hill Autos, MOT garage, Northfield". Right-edge caption (18px, text colour): "A concept I made before anyone asked. Open it and try it yourself." The phone screenshot (390x844 scaled to about 280px wide, radius 24px, border `#2C2B26`) overlaps the frame's lower-right corner, offset 40px outside it, casting a soft shadow. Below the frame, a small centred accent pill "Want yours? Get my free mockup". Mobile twin: phone shot at 92vw width, caption beneath, same pill.

**Frame 3: Work section (1440x1400, section top).** Heading "Eight local businesses. Eight sites. Nobody asked me to." at 63px, left aligned, 12-col grid, with a 20px muted sub to its right on the grid's last 4 cols. Row 1: two 6-col cards (Church Hill Autos, Aladdins Longbridge), 16:10 screenshots, 14px radius, 1px `#2C2B26` border; mono index "01", "02" above each card top-left; below each: name (20px, text), trade (16px, muted), and a mono line "speed 95 · accessibility 100 · SEO 100" (Church Hill; use each site's real values). Rows 2-3: six 4-col cards in the same structure, 24px gaps, 56px row gap. One card shows the hover state: border at 30% text colour, image 1.03 scale, a small "Open live ↗" mono label at the image's bottom-right. Footnote at the bottom, mono 12px muted: "Concept sites made free; the businesses did not commission them. Lighthouse results are mobile, 2 Oct 2026." Mobile twin: single column stack of the same cards at 16:10, 20px gutter, 48px row gap.
