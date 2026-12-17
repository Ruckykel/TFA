/**
 * The site's public address, used for the sitemap and robots.txt.
 * Set NEXT_PUBLIC_SITE_URL (no trailing slash) when the site moves to its
 * own domain; until then it falls back to the Vercel address.
 */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://tfa-three.vercel.app").replace(/\/$/, "");
