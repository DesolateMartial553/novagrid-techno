# DESIGN.md: NovaGrid, "Live Mockup" (design only, nothing built yet)

Style name: **Design-tool canvas** (wireframe to finished). Not shared with any other site in the portfolio. Supersedes the older "Editorial studio" rollout spec.

## The idea
NovaGrid's whole pitch is "I already made your mockup". So the site IS a mockup being made. The page opens as a grey wireframe of a local business site, drawn on a design-tool canvas, and the visitor watches it get built: boxes, then type, then colour, then photos, then a finished site. Scrolling drives the build. The visitor feels the product before reading a word.

## Mood in 3 seconds
"This person builds things fast, and I can see it happen." Playful, tactile, confident. Like opening a design file, not reading a brochure.

## References (to screenshot and take decisions from, not brands)
1. Linear / Vercel changelog pages for scroll-scrubbed product transformations.
2. Figma and tldraw canvases for the selection handles, rulers, cursors with name tags.
3. godly.design "wireframe" and "blueprint" entries for grey-box to colour reveals.
To do before build: capture these and note spacing and type decisions.

## Tokens
- Canvas: `#ECEAE4` (paper grey) with a faint 24px dot grid. Dark section for the finished-site reveal: `#111111`.
- Ink: `#141414`. Wireframe lines: `#141414` at 25%.
- **One CTA colour: selection pink `#FF2E7E`**, the colour of design-tool handles and cursors. Used for the CTA, selection boxes and cursor only.
- Display: Big Shoulders Display (already in `fonts/`), huge and condensed. Body: Instrument Sans (already in `fonts/`). Mono labels: JetBrains Mono (already in `fonts/`), used as tool-style annotations ("W 1440 / H 900", "Frame 03").
- Radius: 0 on frames (wireframe feel), 999px only on cursor name tags. Texture: dot grid, 1px hairlines, rulers on the page edges.

## Desktop sections
1. **Hero: "Your website, already drawn."** Giant condensed headline; behind and beside it a grey-box wireframe of a shop site on the canvas with a pink selection box and a named cursor ("Nova" tag) dragging it. One CTA: "Get a free mockup". No second button.
2. **Scroll build (pinned, about 3 screens tall).** The wireframe is pinned and transforms in four steps, with a mono step label ticking: 01 Boxes, 02 Type, 03 Colour, 04 Live. It ends as a real concept screenshot (Church Hill Autos). This is the hero moment.
3. **The work, as canvas frames.** The 8 concept sites laid out on an infinite-canvas feel: each a named frame ("Frame: Aladdins Longbridge") with size tag and real Lighthouse numbers. Drag-to-pan sideways on desktop, hover lifts a frame and auto-scrolls its page inside. Click opens the existing case-study dialog.
4. **Before / after.** A draggable divider between an old no-site state (blank search result) and the mockup.
5. **Process as layers panel.** Brief, DESIGN.md, Build, Verify shown as a Layers list; hovering a layer highlights the matching part of a mini mockup.
6. **Packages.** Three cards styled as design-tool component specs (Starter 299.99, Standard 599.99, Premium 749.99, from the current site). No invented prices or numbers.
7. **FAQ** as an accordion, **mockup request form** (3 steps, kept from the current site), **footer** with a giant outlined wordmark and live page-load readout.

## v2 additions (from the Relay reel study)
- Nav has a mono status chip ("booking mockups") with a pink dot; a mono footnote sits under the CTA ("£0 first mockup / no card / 1–2 wks build").
- One highlight per headline, drawn as a hand-stroked pink underline (not serif italic, which is the banned accent-line pattern).
- "What every site gets" is a bento where each card holds a live micro-visual built from real concept-site scores (speed bars, accessibility ring, SEO line). No invented numbers.
- Packages use a plan selector: choosing Starter, Standard or Premium updates a spec card and price (real prices only).
- Closing block is full-width pink with one input ("Business name or email") and one button.
- Text on pink is ink `#141414`, not white (white on `#FF2E7E` fails AA for small text).
- Skipped on purpose: stock 3D or ribbon video backgrounds, dark plus lime palette.

## v3 changes (owner feedback)
- **Colour:** dark canvas `#0B0C0A`, surface `#141612`, line `#2A2D25`, text `#ECEFE6`, muted `#8E9486`, **one CTA colour: acid lime `#C8F433`** (replaces pink; ink `#0B0C0A` on lime). Supersedes the paper-grey and pink tokens above.
- **Bento dropped.** Real scores move into the work frames.
- **Sticky live build:** the wireframe stays pinned beside the content the whole page and updates as each section passes (Work, Process, Packages, FAQ).
- **Cursor-reactive hero:** colour floods into the wireframe under the pointer, selection handles follow it, boxes snap. Fine pointers only.
- **Full-screen takeover build:** each of the four build steps fills the screen and the page colour shifts as it lands (dark, surface, olive, then lime for step 04).
- Mobile: no hover effects; takeover steps become one per screen; sticky bar CTA is lime.
- Watch: dark plus lime is close to the old live site and the Relay reel; the wireframe-to-built concept is what keeps it distinct.

## Mobile composition (separate, not a shrink)
Headline stacks big; the wireframe sits under it full width. The pinned build becomes a vertical tap-and-scroll sequence, one step per screen. Work frames become a horizontal swipe carousel with snap. Process is a vertical layers list. A sticky bottom bar holds the single pink CTA.

## Motion rules
- Scroll-linked build (CSS `animation-timeline: view()` or small vanilla observer), the one big moment.
- Cursors drift and click on idle; selection handles pop in with ease-out, 120 to 200 ms for UI, 400 to 700 ms for entrances.
- Pointer effects only under `(hover:hover) and (pointer:fine)`. Everything respects `prefers-reduced-motion` (build shows as a static finished state). Reveals are progressive enhancement, visible without JS.

## Copy rules
Short, specific, first-person studio voice. Lead with the offer: free first mockup, built before you pay. No "Line one. *accent two.*" headline, no eyebrow pill, no equal twin buttons. Real content only; placeholders stay marked; demo review counts never shown as real.

## Hard constraints
Single `index.html`, inline CSS/JS, vanilla, no CDN. Self-hosted fonts and images. No `style=""` attributes. Run `python3 ~/Work-Projects/tools/csp-hash.py index.html` after the final edit, then `--check`. Keep existing meta, JSON-LD, privacy link, 404, sitemap. Hero CTA above the fold at 1440x900 and 1280x720, no horizontal scroll at 390px. Work on branch `redesign/2026-11`; nothing pushed without the owner's word.

## Open questions for the owner
- Is pink as the single CTA colour OK, or prefer another?
- Keep the "Get a free mockup" offer as the one CTA wording?
- Any real phone/WhatsApp number to add (none exists yet)?
