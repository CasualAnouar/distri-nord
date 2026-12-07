// The shop's public address, for search engines (sitemap, canonical links). Vercel provides the
// production domain; the fallback is the current public link.
export const SITE_URL = `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL || "distri-nord.vercel.app"}`;
