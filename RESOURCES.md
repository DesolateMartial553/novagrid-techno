# NovaGrid Techno — resource inventory

Everything on this laptop related to the NovaGrid Techno site, gathered in one place on 2026-10-15.

## 1. The live project

- **Repo:** `~/Work-Projects/novagrid-techno` — single self-contained `index.html` (inline CSS/JS, no framework, no build step).
- **Other pages:** `privacy.html`, `404.html`.
- **Self-hosted fonts** (`fonts/`): Space Grotesk, Instrument Sans, JetBrains Mono (all `.woff2`, OFL-licensed subsets).
- **Work screenshots** (`img/work/`): desktop/tablet/phone `.webp` captures of the 8 concept sites (Bang Bang Bargain Clothes, D&D Hairsalon, Backyard Bar & Grill, Lani Builders, Bright Products, Little Italy Menswear, Church Hill Autos, Aladdins Longbridge).
- **Share/meta assets:** `og-image.jpg`, `apple-touch-icon.png`, `robots.txt`, `sitemap.xml`.
- **Git tags (rollback points):** `pre-redesign-20261001`, `pre-techy-20261002`.
- **Local feature branches** (all already merged into `main` via merge commits — safe to delete later if you want a tidy `git branch` list): `custom-domain-20261013`, `pricing-20261013`, `redesign-20261001`, `signal-palette-20261013`, `system-theme-20261013`, `techy-20261002`, `tri-colour-20261013`, `web3forms-key-20261013`.

## 2. Hosting & domain

- **GitHub repo:** `DesolateMartial553/novagrid-techno` (public).
- **GitHub Pages:** live at `https://desolatemartial553.github.io/novagrid-techno/`, building from `main`. No custom domain set on the Pages side (`cname: null`).
- **Render:** a separate static-site deployment auto-deploying from the same GitHub repo. This is what actually serves the custom domain — confirmed live (response headers show `server: cloudflare` + `rndr-id`, i.e. Render behind Cloudflare).
- **Custom domain:** `novagridtech.co.uk` — registered and pointed at the Render deployment. Referenced in `robots.txt`, `sitemap.xml`, canonical/share tags in `index.html`.
- **Contact address used on the site:** `novagridtechno@gmail.com` (mailto fallback for the enquiry form).

## 3. Credentials / config found

- **Web3Forms access key** — embedded directly in `index.html` (search `WEB3FORMS_KEY`) so the enquiry form submits without a backend. This is Web3Forms' public, client-side "free key" by design (not a server secret), and it's already committed to the public repo, so there's nothing further to lock down. If you ever want to rotate it, get a new key at web3forms.com and swap the one line.
- **No `.env` files, API tokens, or other secrets were found anywhere on the laptop for this project.** (Checked system-wide for anything named `novagrid*`, and for `.env*` under `~/Work-Projects` — the only `.env` files that exist belong to unrelated projects: `My-Chatbot/`, `business-ai/tools/frontdesk/`.)

## 4. Design/planning docs (outside the repo, in `~/Work-Projects/`)

| File | What it is |
|---|---|
| `novagrid-research.md` | Full design research: reference sites studied (Linear, Stripe, Vercel, Raycast, Framer, Apple, Notion, Figma, Arc, KOTA, Pixelbricks, Resend, Supabase, Warp, PlanetScale, Tailwind), audit findings, and the ranked improvement plan for both redesign rounds. |
| `novagrid-report.md` | Written report for both rounds: what changed, who built it (Codex vs. Claude, model/effort per task), verification results, Lighthouse scores, rollback commands, judgement calls, outstanding TODOs. |
| `novagrid-handover.md` | Session handover: current design tokens (dark + light palettes), fonts, section list, and what's still waiting on you. |
| `novagrid-redesign-prompt.md` | The unattended coordinator prompt used to brief the "Round 2: tech feel" redesign (full process: audit → research → plan → build → verify → deploy). |
| `novagrid-screens/` | Before/after full-page screenshots from round 1 (`before-*.png`, `after-*.png`) and round 2 (`round2/before-*.jpg`, `round2/after-*.jpg`, at 1440/768/390px, light + dark). |

## 5. Claude memory notes

- `~/.claude/projects/-home-desolate/memory/project_novagrid_site.md` — short persistent memory: site history, rollback tags, and the rule to always call the 8 mockups "concept sites," never clients.

## 6. The 8 showcased concept sites (separate repos/projects, linked from the "Work" section)

| Business | Repo |
|---|---|
| Bang Bang Bargain Clothes | `Bang-Bargain-Clothing-Store` (pre-existing, own repo) |
| Denada's D&D Hairsalon | `dd-hairsalon` |
| Backyard Bar & Grill | `backyard-bar-grill` |
| Lani Builders | `lani-builders` |
| Bright Products | `bright-products` |
| Little Italy Menswear | `little-italy-menswear` |
| Church Hill Autos | `church-hill-autos` |
| Aladdins Longbridge | `aladdins-longbridge` |

All under GitHub account `DesolateMartial553`, with GitHub Pages enabled on each.

## 7. Still outstanding (per the handover/report notes)

- Placeholder phone numbers / review counts still need real details on: Bang Bang Bargain Clothes, D&D Hairsalon, Backyard Bar & Grill, Lani Builders.
- No NovaGrid phone number exists, so there's still no click-to-call/WhatsApp on the site.
- Package prices are now set (Starter £299.99 / Standard £599.99 / Premium £749.99 — done 2026-10-13), so the old "from £—" placeholder is resolved.
