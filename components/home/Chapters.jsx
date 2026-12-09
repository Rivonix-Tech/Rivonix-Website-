"use client";
import { useEffect, useRef, useState } from "react";
import { SecondaryButton } from "./Buttons";
import TechPanels from "./TechPanels";
import MktPanels from "./MktPanels";
import { TECH, MKT } from "./data";
import Panel from "./Panel";
import RippleGrid from "@/components/backgrounds/RippleGrid";
import Aurora from "@/components/backgrounds/Aurora";

const AUTO = 2000; // ms each service stays up before the next one opens; one you pick yourself stays twice as long

// One discipline: react-bits backdrop, headline, and a liquid-glass picker whose stage previews what you get.
function Chapter({ id, bg, shade, body, bodyColor, title, serif, cta, note, noteClass, items, Panels }) {
  const [on, setOn] = useState(0);
  const [live, setLive] = useState(false); // the box is on screen
  const [held, setHeld] = useState(false); // mouse over the box, or keyboard focus inside it
  const box = useRef(null), list = useRef(null), picked = useRef(false);
  const pick = (i) => { picked.current = true; setOn(i); };

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setLive(e.isIntersecting), { threshold: 0.4 });
    io.observe(box.current);
    return () => io.disconnect();
  }, []);

  // open the next service on a timer: only while on screen, not while someone is using the box, and not under reduced motion
  useEffect(() => {
    if (!live || held || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setTimeout(() => { picked.current = false; setOn((i) => (i + 1) % items.length); }, picked.current ? AUTO * 2 : AUTO);
    return () => clearTimeout(t);
  }, [on, live, held, items.length]);

  // phones: keep the open service's pill in the middle of the swipe row. Sideways only, so it never moves the page.
  useEffect(() => {
    const row = list.current, chip = row.children[on];
    row.scrollTo({ left: chip.offsetLeft - row.offsetLeft - (row.clientWidth - chip.offsetWidth) / 2, behavior: "smooth" });
  }, [on]);

  return (
    <Panel id={id} className="ch" tr="grow">
      <div className="bgx" aria-hidden="true">{bg}</div>
      <div aria-hidden="true" style={{ position: "absolute", inset: 0, background: shade }} />
      <div className="w chi">
      <div style={{ position: "relative", flex: "1 1 480px", maxWidth: 540, display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 22 }}>
        <h2 className="hd" style={{ fontSize: "clamp(29px, 3.5cqw, 50px)" }}>{title}<br /> <span className="se">{serif}</span></h2>
        <p style={{ maxWidth: 400, color: bodyColor }}>{body}</p>
        <SecondaryButton href="#brief">{cta}</SecondaryButton>
        <span className="cc" style={{ flex: 1 }} />
        <span className={`${noteClass} cc`} style={{ padding: "10px 16px", borderRadius: 999, fontSize: 14, fontWeight: 500 }}>{note}</span>
      </div>
      <div className="lg lgd pk" data-on={on} ref={box} onPointerEnter={(e) => e.pointerType === "mouse" && setHeld(true)} onPointerLeave={() => setHeld(false)} onFocus={(e) => e.target.matches(":focus-visible") && setHeld(true)} onBlur={() => setHeld(false)}>
        <div className="pn" ref={list} role="group" aria-label="Pick a service to preview">
          {items.map(([t], i) => (
            <button key={t} className="pb" type="button" aria-pressed={on === i} onClick={() => pick(i)} onPointerEnter={(e) => e.pointerType === "mouse" && pick(i)}>{t}</button>
          ))}
        </div>
        <div className="ps">
          <div className="pv" aria-hidden="true"><Panels /></div>
          <p className="pd">{items[on][1]}</p>
        </div>
      </div>
      </div>
    </Panel>
  );
}

export default function Chapters() {
  return (
    <>
      <Chapter
        id="build" bg={<RippleGrid color="#7fd6c2" cellSize={56} glow={1} fade={0.6} opacity={1} />} items={TECH} Panels={TechPanels}
        shade="radial-gradient(70% 80% at 72% 55%, rgba(127,214,194,.26), transparent 72%), linear-gradient(90deg, rgba(5,5,6,.86) 0%, rgba(5,5,6,.4) 55%, rgba(5,5,6,.25) 100%)"
        title="Tech solutions" serif="that earn their keep." bodyColor="#c9c9c5"
        body="Websites, stores and the software behind the counter. Built fast, built for phones, and built around how your business already works."
        cta="Start a tech project" note="From websites to custom software" noteClass="lg"
      />
      <Chapter
        id="reach" bg={<Aurora colorStops={["#f0a58a", "#b79cf0", "#8aa8f0"]} direction="bottom" height={0.55} brightness={0.75} glow={0.4} />} items={MKT} Panels={MktPanels}
        shade="linear-gradient(180deg, rgba(5,5,6,.78) 0%, rgba(5,5,6,.3) 50%, rgba(5,5,6,.1) 100%)"
        title="Digital marketing" serif="that gets you seen." bodyColor="#d6d5d1"
        body="A brand people recognise, and the posters, posts and print that carry it. On the feed, on the street and on the shop counter."
        cta="Start a marketing project" note="From logo to print" noteClass="lg lgd"
      />
    </>
  );
}
