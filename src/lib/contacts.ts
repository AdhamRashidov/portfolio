// .env dagi havolalar "https://" qismisiz saqlanadi
const toUrl = (address: string) => `https://${address}`;

export const CONTACT_LINKS = {
  github: toUrl(import.meta.env.VITE_GITHUB),
  linkedin: toUrl(import.meta.env.VITE_LINKEDIN),
  telegram: toUrl(import.meta.env.VITE_TELEGRAM),
  instagram: toUrl(import.meta.env.VITE_INSTAGRAM),
  freelancer: toUrl(import.meta.env.VITE_FREELANCER),
  email: `mailto:${import.meta.env.VITE_EMAIL}`,
} as const;
