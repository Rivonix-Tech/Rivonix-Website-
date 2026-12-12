"use client";
import { useEffect, useRef } from "react";
import { PrimaryButton, SecondaryButton } from "./Buttons";
import Silk from "@/components/backgrounds/Silk";

// react-bits "BlurText": each word of the headline comes into focus in turn (CSS, see .bw)
const words = (text, from) => text.split(" ").map((w, i) => <span key={w} className="bw" style={{ "--i": from + i }}>{w} </span>);

export default function Hero() {
  const ref = useRef(null);

  // MotionSites "pointer parallax depth layers": the headline drifts with the cursor.
  useEffect(() => {
    const el = ref.current;
    const mq = (q) => window.matchMedia(q).matches;
    if (!mq("(hover: hover) and (pointer: fine)") || mq("(prefers-reduced-motion: reduce)")) return;
    let tx = 0, ty = 0, x = 0, y = 0, raf = 0;
    const loop = () => {
      x += (tx - x) * 0.12; y += (ty - y) * 0.12;
      el.style.setProperty("--mx", x.toFixed(4)); el.style.setProperty("--my", y.toFixed(4));
      raf = Math.abs(tx - x) > 0.0005 || Math.abs(ty - y) > 0.0005 ? requestAnimationFrame(loop) : 0;
    };
    const move = (e) => {
      const b = el.getBoundingClientRect();
      tx = (e.clientX - b.left) / b.width - 0.5; ty = (e.clientY - b.top) / b.height - 0.5;
      if (!raf) raf = requestAnimationFrame(loop);
    };
    el.addEventListener("pointermove", move, { passive: true });
    return () => { el.removeEventListener("pointermove", move); cancelAnimationFrame(raf); };
  }, []);

  return (
    <header className="hero" ref={ref}>
      {/* the gradient is Silk's still stand-in until the shader starts (first interaction or 4 s, see lib/when-near.js) */}
      <div className="fl bgx" aria-hidden="true" style={{ background: "linear-gradient(162deg, transparent 16%, rgba(79,133,120,.26) 36%, rgba(79,133,120,.1) 50%, transparent 68%), #050506" }}><Silk color="#4f8578" speed={4} /></div>
      <div aria-hidden="true" style={{ position: "absolute", inset: 0, pointerEvents: "none", background: "linear-gradient(90deg, rgba(5,5,6,.78) 0%, rgba(5,5,6,.36) 42%, rgba(5,5,6,0) 70%), linear-gradient(180deg, rgba(5,5,6,.6) 0%, rgba(5,5,6,0) 22%, rgba(5,5,6,0) 52%, rgba(5,5,6,.94) 100%)" }} />
      <div className="gr" aria-hidden="true" />

      <h1 className="hd hh" style={{ fontSize: "clamp(34px, 5.8cqw, 82px)" }}>
        <span className="hl">{words("Built to work.", 0)}<br /> {words("Made to be seen.", 3)}</span>
      </h1>

      <div className="hb" style={{ position: "absolute", left: 0, right: 0, bottom: "clamp(64px, 5cqw, 72px)", zIndex: 3, display: "flex", alignItems: "flex-end", justifyContent: "space-between", gap: "20px 40px", flexWrap: "wrap", paddingInline: "clamp(20px, 3.4cqw, 48px)" }}>
        <p style={{ maxWidth: 420, fontSize: 16, lineHeight: 1.45, color: "#dcdbd6" }}>Rivonix is a tech solutions firm in Bathinda, Punjab, for everything your business needs from tech. We build the website, store or software you run on, then make sure people find it.</p>
        <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
          <PrimaryButton href="#brief">Start a project</PrimaryButton>
          <SecondaryButton href="#work">See live work</SecondaryButton>
        </div>
      </div>
    </header>
  );
}
