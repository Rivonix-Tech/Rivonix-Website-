import localFont from "next/font/local";
import { JetBrains_Mono } from "next/font/google";
import "./globals.css";
import InlineScript from "@/components/InlineScript";
import { SITE_URL } from "@/lib/site-url";

// Satoshi (Fontshare, ITF Free Font License), self-hosted from app/fonts:
// 900 headlines, 500 sub-headlines, 400 body.
const satoshi = localFont({
  src: [
    { path: "./fonts/satoshi-400.woff2", weight: "400", style: "normal" },
    { path: "./fonts/satoshi-500.woff2", weight: "500", style: "normal" },
    { path: "./fonts/satoshi-900.woff2", weight: "900", style: "normal" },
  ],
  variable: "--font-satoshi",
  display: "swap",
});

// Labels, buttons and small caps.
const mono = JetBrains_Mono({ subsets: ["latin"], weight: "500", variable: "--font-mono", display: "swap" });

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

export const viewport = { themeColor: "#071D16" };

// Runs before first paint: saved choice, otherwise the device setting.
const themeScript = `try{var t=localStorage.getItem("rivonix-theme");if(t!=="light"&&t!=="dark")t=matchMedia("(prefers-color-scheme: light)").matches?"light":"dark";document.documentElement.dataset.theme=t;if(t==="light"){var m=document.querySelector('meta[name="theme-color"]');m&&m.setAttribute("content","#D6F7E8")}}catch(e){}`;

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${satoshi.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        <InlineScript html={themeScript} />
      </head>
      <body>{children}</body>
    </html>
  );
}
