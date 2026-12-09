"use client";
import { useEffect, useRef } from "react";
import { mountGl } from "./gl";
import { LOOP } from "./data";
import Panel from "./Panel";

const RING = "TECH SOLUTIONS • DIGITAL MARKETING • ";

export default function Premise() {
  const beam = useRef(null), loop = useRef(null), ring = useRef(null);

  useEffect(() => mountGl(beam.current, "beam"), []);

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

  // react-bits CircularText, onHover "speedUp". ponytail: the speed steps to 4x instead of springing there
  useEffect(() => {
    const el = ring.current;
    const rate = (r) => () => el.getAnimations({ subtree: true }).forEach((a) => a.updatePlaybackRate(r));
    const up = rate(4), down = rate(1);
    el.addEventListener("pointerenter", up); el.addEventListener("pointerleave", down);
    return () => { el.removeEventListener("pointerenter", up); el.removeEventListener("pointerleave", down); };
  }, []);

  return (
    <Panel style={{ minHeight: "100svh", display: "flex", alignItems: "center" }}>
      <canvas className="bm" ref={beam} aria-hidden="true" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", display: "block" }} />
      <div className="w" style={{ position: "relative", width: "100%", paddingBlock: "clamp(96px, 12cqw, 176px)" }}>
        <p className="hd" style={{ maxWidth: 800, fontSize: "clamp(27px, 3.5cqw, 50px)", fontWeight: 400, lineHeight: 1.13, letterSpacing: "-.035em" }}>
          A website nobody finds is a door in the dark. Ads that lead to a slow, broken site are a crowd at a wall. <span className="se">Rivonix does both halves:</span> we build what your business runs on, then bring people to it.
        </p>
        <p className="rl">We do <span className="rt" ref={loop} aria-hidden="true" /><span className="sr">{LOOP.join(", ").toLowerCase()}.</span></p>
        <div className="ct" ref={ring}>
          <div className="cq" role="img" aria-label="Tech solutions, digital marketing">
            {Array.from(RING).map((ch, i) => <span key={i} className="cl" style={{ transform: `rotate(${((360 / RING.length) * i).toFixed(2)}deg)` }}>{ch}</span>)}
          </div>
        </div>
      </div>
    </Panel>
  );
}
