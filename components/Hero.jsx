"use client";
import { useSyncExternalStore } from "react";
import CursorGrid from "./reactbits/CursorGrid";
import LiquidMetalButton from "./LiquidMetalButton";

// CursorGrid takes hex colours, not CSS variables, so follow the data-theme attribute ThemeToggle sets.
const watchTheme = cb => {
  const o = new MutationObserver(cb);
  o.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  return () => o.disconnect();
};
const isLight = () => document.documentElement.dataset.theme === "light";

export default function Hero() {
  const light = useSyncExternalStore(watchTheme, isLight, () => false);
  const accent = light ? "#0E3B2E" : "#5EBE97"; // --accent

  return (
    <section className="hero">
      <CursorGrid cellSize={40} maxOpacity={0.4} fillOpacity={0.03} spotlight={0.3} color={accent} gridColor={accent} />
      <div className="hero-copy">
        <h1>We build what<br />your business runs on</h1>
        <p>We design, build and grow digital experiences: high-performing websites, smooth apps, scroll-stopping posters and brands people remember.</p>
        <div className="hero-cta">
          <LiquidMetalButton href="#showcase">Explore Work</LiquidMetalButton>
          <a href="#contact" className="btn-ghost btn-ghost--hl">Get in touch</a>
        </div>
      </div>
    </section>
  );
}
