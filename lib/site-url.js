// The site's public address. On Vercel this is the production domain automatically;
// set NEXT_PUBLIC_SITE_URL (e.g. https://rivonix.in) once a custom domain is added.
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL && `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`) ||
  "http://localhost:3000";
