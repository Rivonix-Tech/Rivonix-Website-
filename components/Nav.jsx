"use client";
import { useState } from "react";
import Brand from "./Brand";
import ThemeToggle from "./ThemeToggle";
import GlassSurface from "./reactbits/GlassSurface";
import GooeyNav from "./reactbits/GooeyNav";
import LiquidMetalButton from "./LiquidMetalButton";
import "./Nav.css";

const LINKS = [
  { label: "Services", href: "#services" },
  { label: "Portfolio", href: "#showcase" },
  { label: "Why Rivonix", href: "#why" },
  { label: "FAQs", href: "#faqs" },
];

export default function Nav() {
  const [open, setOpen] = useState(false);
  return (
    <>
    <div className="nav-slot">
    <GlassSurface
      as="header"
      className="nav"
      borderRadius={999}
      backgroundOpacity={0.3}
      saturation={1.4}
      displace={3}
    >
      <Brand size={38} />
      {/* any link tap inside the menu closes it on mobile */}
      <div className={`nav-menu${open ? " open" : ""}`} onClick={e => e.target.closest("a") && setOpen(false)}>
        <GooeyNav
          items={LINKS}
          animationTime={600}
          particleCount={15}
          timeVariance={300}
          spread={56}
          gooeyness={0.5}
          wobble={0.5}
          hoverAlpha={0.12}
          shadow={0.4}
        />
        <LiquidMetalButton href="#contact" small>Let's Talk</LiquidMetalButton>
      </div>
      <div className="nav-tools">
        <ThemeToggle />
        <button
          type="button"
          className={`burger${open ? " open" : ""}`}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen(o => !o)}
        >
          <span /><span />
        </button>
      </div>
    </GlassSurface>
    </div>
    </>
  );
}
