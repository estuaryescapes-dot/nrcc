# CLAUDE.md — NRCC Site

## Status

**Placeholder only.** This repo holds a one-page "coming soon" site so the Netlify project, Netlify Identity and Git Gateway could be set up before the real build. The real site will be rebuilt from Brian Hutchinson's Sintra.ai export (same process as the Estuary Escapes site).

The placeholder blocks search engines (`public/robots.txt` and `noindex` meta tags). **Remove both at launch.**

## Stack (same as Estuary Escapes)

- **Astro 4** — pinned exactly (`4.16.18`). Never run `npm audit fix --force`; it upgrades Astro to a breaking major version.
- **Netlify** — hosting, forms. Build: `npm run build`, publish `dist` (see `netlify.toml`).
- **Decap CMS** at `/admin` — Netlify Identity (invite only) + Git Gateway. `public/admin/config.yml` defines the editable fields.
- The `is:inline` Identity redirect script must stay on every page layout; it sends invite/recovery links to `/admin/`.

## Rebuild notes

When the Sintra export arrives, follow the Estuary Escapes structure: `src/lib/content.js` loader (`import.meta.glob`), content in `src/content/`, a shared Layout with the Identity script, and a Decap collection for every editable section. Keep DNS where the client's email lives — only change the A record and `www` CNAME when going live.
