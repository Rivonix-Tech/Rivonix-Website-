import { Sora, Instrument_Serif } from "next/font/google";
import "./globals.css";
import InlineScript from "@/components/InlineScript";

const sora = Sora({ subsets: ["latin"], weight: ["300", "400", "500", "600", "700", "800"], variable: "--font-sora" });
const serif = Instrument_Serif({ subsets: ["latin"], weight: "400", style: "italic", variable: "--font-serif" });

// Used for link-preview images. On Vercel this picks up the live domain automatically;
// set NEXT_PUBLIC_SITE_URL (e.g. https://rivonix.in) to override.
const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL && `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`) ||
  "http://localhost:3000";

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: "Rivonix | Websites · Apps · Design",
  description: "Rivonix is a creative & digital studio building websites, apps, advertising posters and brand designs.",
  icons: { icon: "/assets/logo-mark.svg" },
  openGraph: {
    title: "Rivonix | Websites · Apps · Design",
    description: "Make your mark. Make it digital. Websites, apps, posters and branding by Rivonix.",
    images: ["/assets/logo-poster.png"],
  },
};

export const viewport = { themeColor: "#031315" };

// Runs before first paint: saved choice, otherwise the device setting.
const themeScript = `try{var t=localStorage.getItem("rivonix-theme");if(t!=="light"&&t!=="dark")t=matchMedia("(prefers-color-scheme: light)").matches?"light":"dark";document.documentElement.dataset.theme=t;if(t==="light"){var m=document.querySelector('meta[name="theme-color"]');m&&m.setAttribute("content","#f1f8f7")}}catch(e){}`;

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${sora.variable} ${serif.variable}`} suppressHydrationWarning>
      <head>
        <InlineScript html={themeScript} />
      </head>
      <body>{children}</body>
    </html>
  );
}
