# CLAUDE.md — NRCC Site

## What this is

One-page landing site for NRCC (data & telecommunications cabling, plus contract training & assessment for RTOs), Darwin NT. Owner: Brian Hutchinson (hutcho@nrcc.com.au). Brian is semi-retired; the site exists to pick up some work since he already pays for the domain and email.

Converted from a single static `index.html` (Sintra.ai export, kept in `../nrcc-real-site 2/`). Design and wording are carried over unchanged, except two builder's notes were removed and the quote form now uses Netlify Forms instead of opening the visitor's email app.

Repo: `estuaryescapes-dot/nrcc` (Brian's GitHub). Netlify project under the admin ProtonMail Netlify account. Brian edits content through the CMS only.

## Stack (same as Estuary Escapes)

- **Astro 4** — pinned exactly (`4.16.18`). Never run `npm audit fix --force`; it upgrades Astro to a breaking major version.
- **Netlify** — hosting + Netlify Forms (form name `quote`, honeypot, redirects to `/thanks`). Set Forms → notifications to email Brian.
- **Decap CMS** at `/admin` — Netlify Identity (invite only) + Git Gateway.
- The `is:inline` Identity redirect script in `Layout.astro` must stay as-is; it sends invite/recovery links to `/admin/`.

## Content model

All content loads through `src/lib/content.js`.

| File | Controls |
|---|---|
| `src/content/settings/site.json` | Business name, two-part text logo, location, phone, email |
| `src/content/pages/home.md` | All page text: SEO, hero, section headings/intros, steps, about, why-choose points, contact intro, form job types and button |
| `src/content/services/*.md` | Service cards (title, icon symbol, description, order) |

Pages: `/` (single page, anchors #services #process #about #contact), `/thanks` (noindex), `/404`.

## Notes

- Mobile: under 520px the header hides "How it works" and "About" and shows Contact as a button so it doesn't overflow.
- Going live: keep DNS where Brian's email lives; change only the A record and `www` CNAME (same lesson as Estuary Escapes — check nameservers and MX first).

## Working from Cowork

Edit files in the mounted folder. Don't run `npm run build` inside it (macOS node_modules); verify in a scratch copy. Don't run git write commands from the sandbox — leave git to Tom.
