"use client";
import { useEffect, useRef } from "react";
import Threads from "@/components/backgrounds/Threads";
import { LOOP } from "./data";
import Panel from "./Panel";

export default function Premise() {
  const loop = useRef(null);

  // react-bits RotatingText, mode "wait": letters leave upward, the block resizes, the next word rises in (staggered from the last letter)
  useEffect(() => {
    const el = loop.current;
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let i = 0, t, dead = false;
    const put = (cls) => {
      const row = document.createElement("span"), n = LOOP[i].length;
      Array.from(LOOP[i]).forEach((ch, k) => {
        const s = document.createElement("span"); s.textContent = ch;
        if (cls) { s.className = cls; s.style.animationDelay = (n - 1 - k) * 25 + "ms"; }
        row.appendChild(s);
      });
      el.replaceChildren(row);
      el.style.width = row.offsetWidth + 1 + "px";
    };
    const next = () => {
      const old = el.firstElementChild ? Array.from(el.firstElementChild.children) : [];
      i = (i + 1) % LOOP.length;
      if (calm) { put(""); t = setTimeout(next, 2400); return; }
      old.forEach((s, k) => { s.className = "ro"; s.style.animationDelay = (old.length - 1 - k) * 12 + "ms"; });
      t = setTimeout(() => { put("ri"); t = setTimeout(next, 2400); }, 280 + old.length * 12);
    };
    put("");
    document.fonts.ready.then(() => { if (!dead && el.firstElementChild) el.style.width = el.firstElementChild.offsetWidth + 1 + "px"; });
    t = setTimeout(next, 2000);
    return () => { dead = true; clearTimeout(t); };
  }, []);

  return (
    <Panel style={{ minHeight: "100svh", display: "flex", alignItems: "center" }}>
      {/* react-bits Threads: one bundle in the two halves' colours (Tech teal into Marketing peach) that frays apart; the pointer parts it */}
      <div className="bm" aria-hidden="true" style={{ position: "absolute", inset: 0 }}>
        <Threads color="#7fd6c2" accentColor="#f0a58a" parting={0.3} />
      </div>
      <div className="w" style={{ position: "relative", width: "100%", paddingBlock: "clamp(96px, 12cqw, 176px)" }}>
        <h2 className="sr">About Rivonix</h2>
        <p className="hd" style={{ maxWidth: 800, fontSize: "clamp(25px, 3.2cqw, 45px)", fontWeight: 400, lineHeight: 1.13, letterSpacing: "-.035em" }}>
          Rivonix is a tech solutions firm, started in 2026 in Bathinda, Punjab. <span className="se">Whatever your business needs from tech, we build it:</span> the website, store or software it runs on, then the marketing that brings people to it, for local businesses and clients worldwide.
        </p>
        <p className="rl">We do <span className="rt" ref={loop} aria-hidden="true" /><span className="sr">{LOOP.join(", ").toLowerCase()}.</span></p>
      </div>
    </Panel>
  );
}
