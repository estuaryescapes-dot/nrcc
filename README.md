# NRCC website

One-page site for NRCC — data & telecommunications cabling, Darwin NT.

```bash
npm install
npm run dev     # http://localhost:4321
npm run build
```

## Editing content (Brian)

Go to **/admin** and log in. You can change:

- **Contact Details** — phone, email, location, business name
- **Page Text → Home Page** — every heading and paragraph, the "How it works" steps, "Why choose NRCC" points, and the job types in the quote form
- **Services** — add, edit, reorder or delete service cards

Click **Publish** and the live site updates within a couple of minutes.

## Quote requests

The form uses Netlify Forms. Submissions appear in Netlify → Forms, and are emailed to Brian once **Forms → Form notifications** is set up.

**Never run `npm audit fix --force`** — it upgrades Astro to a breaking version.
