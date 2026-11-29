# RESEARCH v6: page structure, not colour (research only, nothing built)

2026-11-09. Sources: `design-tools/top-sites/` (urls.txt, results.jsonl, nodeck-analysis.md), live probes via chrome-devtools today (headings, above-fold controls, page height, prices, transfer weight), mesh3d.gallery (owner's Instagram "7 tools for 3D websites" post). Probes ran at desktop width; mobile notes on references are **inferred**, not emulated.

## What has already been tried (so we don't repeat it)
| Version | Structure | Status |
|---|---|---|
| Live site | Standard landing + "What's your business called?" name-preview box (Garage/Takeaway/Salon/Shop) | live |
| v3/v4 "Live Mockup" | Wireframe-to-built scroll build, canvas frames, slide-deck (Nodeck) idea | rejected |
| v5 "Lights On" | Hero screenshot grows on scroll, work grid, 3 price cards | rejected ("reskin") |

So scroll-scrubbed transformations, slide decks and a name-box section are **not new** to the owner.

## 1. Site records (page architecture)
| Site | Unit of page | How you move | First 5 s asks you to | Proof | Price reveal | Interaction replaces reading |
|---|---|---|---|---|---|---|
| nodeck.online | 11 full-screen slides, one visible | Wheel/keys/bullets step | Press next | One "proof" slide | None (CTA slide) | Highlighter/eraser toy |
| weeksync.app | One-screen app window, panels "1 of 3" | Buttons swap panels | Click "Start Now" | Two named team cards | Plan panel ($5) | Navigating panels = reading |
| rows.gg | 10 sections, each a working micro-demo | Scroll | Read one line, see demo | The product itself | Off-page | Yes, every section |
| askmidnight.com | Long scroll framed as conversation topics | Scroll | "Stop going in circles" | Example prompts (use cases) | None | Implied voice chat |
| zperinatal.com | **One fixed screen**, photo + text; menu swaps content in place | Tap menu labels | Read one sentence | Credentials as 3 facts | None; WhatsApp link | Menu = whole site |
| milledollars.fr/info | One-screen info sheet | Barely scroll | Read services | Work on separate page | None | No |
| kereliott.com | Photo essay, 9 screens | Scroll | Look at pictures | The place itself | Booking button only | No |
| revelatio.studio | Classic agency long scroll (18 screens) | Scroll | Read claim | Counters + testimonials | None | No |
| shader.se (3D) | One 3D object (80s computer) | Scroll turns projects into film-strip frames | Look at the object | Projects on its screen | **Newspaper coupon** to book a call | Object is the nav |
| rogierdeboeve.com (3D) | Single 3D scene | Pick from list; image assembles in fog | Choose a project | Project images | None | Yes |
| bricelab.dev (3D) | Navigable scene | **Hold to enter**, arrows step | Press and hold | Projects as particle clouds | None | Yes |
| oryzo.ai (3D) | Hero object in chapters | Scroll | Look at product | Staged photo-real shots | Product chapters | Light |
| daikifujita.com (3D) | Page then a game | WASD/mouse | Scroll, then play | Selected works | None | Game |

Measured 3D weight today: shader.se ~2.6 MB transferred (973 KB JS, 353 KB model files); rogierdeboeve.com ~1.4 MB (256 KB JS, 205 KB model). The coordinator's figures (three.js 600 KB+, model-viewer ~200 KB) are plausible but **not verified here**.

## 2. Taxonomy (7 patterns)
1. **Section stack** (hero, grid, prices, FAQ): revelatio, kereliott. *Tried: every NovaGrid version.*
2. **Deck / stepped stage** (one screen at a time): nodeck. *Tried (v3/v4).*
3. **Single screen, in-place panels** (menu swaps content, no scroll): zperinatal, weeksync, milledollars.
4. **Demo-as-section** (each block is the product working): rows. *Partly tried (name box).*
5. **Conversation** (page as a dialogue / prompts): askmidnight.
6. **Object as page** (one thing you turn, its surface is the content): shader.se, oryzo.
7. **Navigable scene / world** (you walk or pick places in a space): bricelab, rogier, daiki, Shopify Editions.

## 3. Fit for a Northfield tradesperson on a phone
- **Fits:** 3 (one screen, thumb-reachable); 5 (they live in WhatsApp; quick-reply chips are familiar); 6 if the object is a phone and costs 0 KB; 7 **only** as a flat scene they recognise (a street).
- **Partial:** 4 (already a section on the live site; new only if it becomes the page).
- **Does not fit:** 1 (rejected as reskin); 2 (hides price behind "next", already rejected); 7 as real WebGL (hold-to-enter, 1-3 MB, heavy on mid-range Androids, no 3D asset of ours to show, Lighthouse 95+ unlikely).

## 4. Three concepts

### A. "The Job Ticket" (pattern 4 made into the whole page)
- **Flow:** one screen: a paper job ticket. Tap 1: trade (Garage, Takeaway, Salon, Shop, Builder). Tap 2: what the site must do (be found / get calls / show menu or prices / take bookings). The ticket fills in: the matching concept site (Church Hill, Aladdins/Backyard, D&D, Bright/Bang Bang/Little Italy, Lani) as proof, the package and price stamped (£299.99 / £599.99 / £749.99), "1-2 weeks, first mockup free", and a pre-filled enquiry. "See all 8" is a link, not a grid.
- **One interactive idea:** three taps write your quote.
- **Mobile:** native fit: one question per screen, big buttons at thumb height, the result is a single scroll-free card.
- **Assets/facts:** 8 concept screenshots, 3 prices, 1-2 weeks, free mockup, Web3Forms form.
- **Build risk:** low (vanilla JS, no libraries). Risk is perception: the owner may read it as "the name box again" unless there is no landing page around it.
- **Not a reskin because:** there is no hero, grid or price section; price and proof are *outputs* of your answers.

### B. "The Phone" (pattern 6, the 3D-led answer)
- **Flow:** the page is one phone at an angle (CSS 3D on the existing `*-phone.webp`), showing Church Hill Autos. Swipe sideways through the 8 sites. Tap "turn it over": the back is a price sticker and spec ("£599.99, live in 1-2 weeks"). Flip again: contact screen. Desktop adds a laptop (`*-desktop.webp`) behind it.
- **One interactive idea:** you hold the product; flipping it reveals the price.
- **Mobile:** the phone fills the screen; swipe and tap are the only controls.
- **3D cost tiers:** (1) CSS `perspective` + `rotateY` on the webps: 0 KB, CSP-safe, Lighthouse-safe. **Recommended tier.** (2) `<model-viewer>` vendored into the repo with a sourced, licence-checked phone GLB: ~200 KB unverified plus model; poster image first. (3) three.js: needs a lazy-load poster and still unlikely to reach 95; reject.
- **Real assets:** we have **no GLB**; a phone model must be sourced and licence-checked. Screenshots and prices are real.
- **Build risk:** medium (flip states, swipe, reduced-motion fallback to a flat stack).
- **Not a reskin because:** the object is the page. Warning: if the phone is just a hero decoration above a grid, it is v5 with depth added. Don't build it that way.

### C. "Northfield High Street" (pattern 7, flat scene, plus 3)
- **Flow:** one horizontal street of 9 shopfronts in CSS/SVG (signboard, window, door; no illustration art). 8 are the concept businesses, windows showing their real screenshots. Swipe sideways to walk the street. Tap a shop: its window enlarges to a phone frame with the live concept site and one line ("garage, MOT bookings, built free"). The 9th unit is dark: "TO LET: your business here." Its window board shows the three prices and "1-2 weeks"; the door opens the enquiry (Concept A's 3 taps live here).
- **One interactive idea:** walk past your neighbours' shops and find the empty one.
- **Mobile:** horizontal swipe with snap per shopfront; a small "street map" dot strip; vertical layout never needed. Desktop: the street pans with the wheel.
- **Assets/facts:** 8 screenshots, business names and trades (real; footnote that they did not commission the sites), prices, timeline, form.
- **Build risk:** medium: drawing 9 distinct CSS frontages; horizontal scroll accessibility (needs a "list view" toggle and keyboard focus order).
- **Not a reskin because:** the unit is a place, not sections; proof is local and spatial ("that's on my road"); price is a sign in a shop window.

## 5. Recommendation: C, "Northfield High Street", with A as its conversion step
- It is the only concept a tradesperson gets in two seconds without reading: shops, an empty unit, "that could be me".
- It uses the strongest real asset (8 local sites) as the scene itself, not as a grid.
- It is the furthest from every tried skeleton (no hero, no grid, no cards), so it cannot be called a reskin.
- It stays a light single file (CSS + webps), CSP-safe, so 95+ Lighthouse is realistic.
- B is the fallback if the owner's links lean product/3D. A is the fallback if they lean "simple and fast".

## 6. Questions the owner's incoming template links should answer
1. For each link: is it the **structure** you like (how you move through it) or the **look**? Say which.
2. One screen you tap around (zperinatal) or a long page you scroll?
3. Should the price be visible within 5 seconds, or revealed after interest?
4. Is a playful scene (street, phone) right for garage owners, or should it feel like a plain business tool?
5. Real 3D: is it worth a slower phone load, given there's no 3D asset of ours to show?
6. Is there a phone/WhatsApp number to use? Text-first contact fits these customers, but none exists yet.
7. Can the 8 businesses be named as "concept, not commissioned" on a street scene, or does that need their OK?
8. Must every page be one file with no libraries, or can a vendored library (model-viewer) go in the repo?
