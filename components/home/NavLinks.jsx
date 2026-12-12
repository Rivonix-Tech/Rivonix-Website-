"use client";
import { useEffect, useState } from "react";

// Marks the link whose section is crossing the middle of the screen, and tells the nav when the hero has been left behind so it can turn into a bar. Each #id is an empty anchor sitting right before its section (see Panel.jsx).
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
      // the section after the hero has reached the top of the screen: floating pills become an attached bar (.nvw[data-bar] in home.css)
      const sheet = document.querySelector(".pin .an"), nav = document.querySelector(".nvw");
      if (sheet && nav) nav.toggleAttribute("data-bar", sheet.getBoundingClientRect().top <= nav.firstElementChild.offsetHeight);
    };
    const tick = () => { raf ||= requestAnimationFrame(check); };
    check();
    addEventListener("scroll", tick, { passive: true });
    addEventListener("resize", tick);
    return () => { removeEventListener("scroll", tick); removeEventListener("resize", tick); cancelAnimationFrame(raf); };
  }, [links]);
  return links.map(([t, h]) => <a key={h} className="nk" href={h} aria-current={on === h ? "true" : undefined}>{t}</a>);
}
