"use client";
import { useEffect, useState } from "react";

// Marks the link whose section is crossing the middle of the screen. Each #id is an empty anchor sitting right before its section (see Panel.jsx).
export default function NavLinks({ links }) {
  const [on, setOn] = useState("");
  useEffect(() => {
    let raf = 0;
    const check = () => {
      raf = 0;
      const mid = innerHeight / 2;
      let hit = "";
      for (const [, h] of links) {
        const r = document.querySelector(h)?.nextElementSibling?.getBoundingClientRect();
        if (r && r.top <= mid && r.bottom > mid) hit = h;
      }
      setOn(hit);
    };
    const tick = () => { raf ||= requestAnimationFrame(check); };
    check();
    addEventListener("scroll", tick, { passive: true });
    addEventListener("resize", tick);
    return () => { removeEventListener("scroll", tick); removeEventListener("resize", tick); cancelAnimationFrame(raf); };
  }, [links]);
  return links.map(([t, h]) => <a key={h} className="nk" href={h} aria-current={on === h ? "true" : undefined}>{t}</a>);
}
