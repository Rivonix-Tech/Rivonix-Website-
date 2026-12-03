import { SITE_URL } from "@/lib/site-url";

// One-page site: a single entry is all search engines need.
export default function sitemap() {
  return [{ url: SITE_URL, lastModified: new Date(), changeFrequency: "monthly", priority: 1 }];
}
