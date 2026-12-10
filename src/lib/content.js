// Central content loader — every page reads content from here.
// Uses import.meta.glob (works in Astro 4; Astro.glob is removed in later versions).

const byOrder = (a, b) => (a.order ?? 99) - (b.order ?? 99);

export const services = Object.entries(import.meta.glob('../content/services/*.md', { eager: true }))
  .map(([path, mod]) => ({ ...mod.frontmatter, slug: path.split('/').pop().replace(/\.md$/, '') }))
  .filter((s) => s.title && !s.draft)
  .sort(byOrder);

const homeModule = Object.values(import.meta.glob('../content/pages/home.md', { eager: true }))[0];
export const home = homeModule?.frontmatter ?? {};

export { default as site } from '../content/settings/site.json';

// Australian numbers → international format so tap-to-call works from anywhere
export const telHref = (phone) => {
  if (!phone) return '#contact';
  const digits = phone.replace(/[^\d+]/g, '');
  return `tel:${digits.startsWith('0') ? '+61' + digits.slice(1) : digits}`;
};
