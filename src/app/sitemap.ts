import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site-url";

// The two shop pages, each pointing to the other language.
export default function sitemap(): MetadataRoute.Sitemap {
  const languages = { fr: `${SITE_URL}/fr`, ar: `${SITE_URL}/ar` };
  return [
    { url: `${SITE_URL}/fr`, changeFrequency: "daily", priority: 1, alternates: { languages } },
    { url: `${SITE_URL}/ar`, changeFrequency: "daily", priority: 0.9, alternates: { languages } },
  ];
}
