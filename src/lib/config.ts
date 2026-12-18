/** Public site URL, used for SEO metadata, sitemap and Open Graph images. */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://porto-vina.vercel.app").replace(/\/$/, "");

/**
 * Placeholders ("[ISI: ...]") are shown with a dashed outline in development
 * so they are easy to spot, and hidden in production. Set
 * NEXT_PUBLIC_SHOW_PLACEHOLDERS=true to show them in a production build too.
 */
export const SHOW_PLACEHOLDERS =
  process.env.NEXT_PUBLIC_SHOW_PLACEHOLDERS === "true" || process.env.NODE_ENV !== "production";

export const isPlaceholder = (text: string) => text.startsWith("[ISI:") || text.startsWith("[FILL:");
