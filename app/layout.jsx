import { Geist, Instrument_Serif } from "next/font/google";
import localFont from "next/font/local";
import "./home.css";
import { SITE_URL } from "@/lib/site-url";

// Geist for everything, Instrument Serif for the .se accent words, Astila for the "Rivonix" wordmark in the nav.
const geist = Geist({ subsets: ["latin"], variable: "--font-geist", display: "swap" });
const serif = Instrument_Serif({ subsets: ["latin"], weight: "400", variable: "--font-serif", display: "swap" });
const astila = localFont({ src: "./fonts/Astila-Regular.ttf", variable: "--font-astila", display: "swap" });

// Used for link-preview images; see lib/site-url.js.
const siteUrl = SITE_URL;

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: "Rivonix | Websites · Apps · Design",
  description: "Rivonix is a creative & digital studio building websites, apps, advertising posters and brand designs.",
  icons: { icon: "/assets/logo-mark.svg" },
  verification: { google: "p5AQqLsYpVKLEI7pAR2uMon2qbC_espAMZQ_w0roanQ" }, // Google Search Console
  openGraph: {
    title: "Rivonix | Websites · Apps · Design",
    description: "Make your mark. Make it digital. Websites, apps, posters and branding by Rivonix.",
    images: ["/assets/logo-poster.png"],
  },
};

export const viewport = { themeColor: "#050506" };

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${geist.variable} ${serif.variable} ${astila.variable}`}>
      <body>{children}</body>
    </html>
  );
}
