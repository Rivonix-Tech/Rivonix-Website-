// The site's public address, used for the canonical URL, sitemap, robots.txt and link previews.
// Falls back to the real domain so a build on any host (rivonix.in is on Hostinger) never ships localhost URLs.
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL && `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`) ||
  "https://rivonix.in";
