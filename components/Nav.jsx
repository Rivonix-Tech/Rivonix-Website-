"use client";
import { useState } from "react";
import Brand from "./Brand";
import ThemeToggle from "./ThemeToggle";

const LINKS = [
  ["#showcase", "Showcase"],
  ["#services", "Development"],
  ["#marketing", "Marketing"],
  ["#work", "Work"],
  ["#process", "Process"],
  ["#faqs", "FAQs"],
];

export default function Nav() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header className="nav" id="top">
      <Brand size={38} />
      <nav className={`nav-links${open ? " open" : ""}`}>
        {LINKS.map(([href, label]) => <a key={href} href={href} onClick={close}>{label}</a>)}
        <a href="#contact" className="btn btn-sm" onClick={close}>Let's Talk <i className="arr">↗</i></a>
      </nav>
      <div className="nav-tools">
        <ThemeToggle />
      <button
        className={`burger${open ? " open" : ""}`}
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        onClick={() => setOpen(o => !o)}
      >
        <span /><span />
      </button>
      </div>
    </header>
  );
}
