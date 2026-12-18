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
- Going live — DNS as found 18 Dec 2026: nameservers `ns1/ns2.hostpapa.com` (zone editable in HostPapa); A `@` → `66.102.133.24` (HostPapa cPanel server); `www` → `nrcc.com.au`; **MX `0 nrcc.com.au.`** — email is delivered to the bare domain, so its A record is also the mail server. Repointing `@` to Netlify without first moving the MX would break email. Order: add/confirm A `mail` → `66.102.133.24`, change MX to `mail.nrcc.com.au`, repoint anything else that targets `nrcc.com.au` (webmail etc.), update mail-app server names, wait out the MX TTL, then change A `@` to Netlify and `www` CNAME to the Netlify subdomain. Keep the HostPapa hosting plan — the email lives on it.
- **Live DNS since 18 Dec 2026** (HostPapa zone): A `@` → `75.2.60.5` (Netlify load balancer, the only A on `@`); CNAME `www` → `nrcc-web.netlify.app`; A `mail` → `66.102.133.24`; MX `0 mail.nrcc.com.au` (TTL 14400); `webmail`, `ftp` and other cPanel A records → `66.102.133.24`, untouched; SPF TXT untouched. Netlify project: `nrcc-web`.

## Working from Cowork

Edit files in the mounted folder. Don't run `npm run build` inside it (macOS node_modules); verify in a scratch copy. Don't run git write commands from the sandbox — leave git to Tom.
