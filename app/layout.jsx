import { Geist, Instrument_Serif, Pinyon_Script } from "next/font/google";
import "./home.css";
import { SITE_URL } from "@/lib/site-url";

// Geist for everything, Instrument Serif for the .se accent words, Pinyon Script (a copperplate calligraphic hand) for the "Rivonix" wordmark in the nav.
const geist = Geist({ subsets: ["latin"], variable: "--font-geist", display: "swap" });
const serif = Instrument_Serif({ subsets: ["latin"], weight: "400", variable: "--font-serif", display: "swap" });
const script = Pinyon_Script({ subsets: ["latin"], weight: "400", variable: "--font-script", display: "swap" });

// Used for link-preview images; see lib/site-url.js.
const siteUrl = SITE_URL;

const DESCRIPTION =
  "Rivonix is a tech studio in Bathinda, Punjab that builds websites, online stores, apps and business software for clients across India and worldwide.";

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: "Rivonix | Web & App Development in Bathinda, Punjab",
  description: DESCRIPTION,
  alternates: { canonical: "/" },
  icons: { icon: "/assets/logo-mark.svg" },
  verification: { google: "p5AQqLsYpVKLEI7pAR2uMon2qbC_espAMZQ_w0roanQ" }, // Google Search Console
  openGraph: {
    type: "website",
    url: "/",
    siteName: "Rivonix",
    locale: "en_IN",
    title: "Rivonix | Web & App Development in Bathinda, Punjab",
    description: DESCRIPTION,
    // 1200x630 and ~45 KB so WhatsApp and social cards show it uncropped
    images: [{ url: "/assets/og-1200x630.jpg", width: 1200, height: 630, alt: "Rivonix: websites, apps and design" }],
  },
};

// Who Rivonix is, for search engines and AI assistants. City only: a service-area business, no street address.
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": `${siteUrl}/#org`,
  name: "Rivonix",
  url: siteUrl,
  logo: `${siteUrl}/assets/logo-mark.svg`,
  image: `${siteUrl}/assets/og-1200x630.jpg`,
  description: DESCRIPTION,
  email: "rivonixtech@gmail.com",
  telephone: "+91-79862-94705",
  address: { "@type": "PostalAddress", addressLocality: "Bathinda", addressRegion: "Punjab", addressCountry: "IN" },
  areaServed: [{ "@type": "City", name: "Bathinda" }, { "@type": "Country", name: "India" }, "Worldwide"],
  knowsAbout: ["Web design", "Web development", "E-commerce websites", "Mobile apps", "Business software"],
};

export const viewport = { themeColor: "#050506" };

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${geist.variable} ${serif.variable} ${script.variable}`}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
        {children}
      </body>
    </html>
  );
}
