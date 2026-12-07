import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site-url";

// Search engines may index the shop, but not private order pages or the API: crawling those only
// costs server time.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: ["/fr", "/ar"], disallow: ["/fr/commande/", "/ar/commande/", "/api/"] }],
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
