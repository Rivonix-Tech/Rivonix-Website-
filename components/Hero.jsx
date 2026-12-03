"use client";
import { useEffect, useState } from "react";

const WORDS = ["digital.", "memorable.", "bold.", "yours."];

export default function Hero() {
  const [i, setI] = useState(0);
  const [out, setOut] = useState(false);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let t;
    const id = setInterval(() => {
      setOut(true);
      t = setTimeout(() => { setI(n => (n + 1) % WORDS.length); setOut(false); }, 300);
    }, 2600);
    return () => { clearInterval(id); clearTimeout(t); };
  }, []);

  return (
    <section className="hero">
      <div className="hero-copy">
        <span className="eyebrow reveal">Creative &amp; Digital Studio</span>
        <h1 className="reveal">
          Make your <em>mark.</em><br />
          Make it <span className={`word-rotator${out ? " out" : ""}`}>{WORDS[i]}</span>
        </h1>
        <svg className="swoosh reveal" viewBox="0 0 200 20" aria-hidden="true"><path d="M2 14 C60 2 140 2 198 12" /></svg>
        <p className="reveal">We design, build and grow digital experiences: high-performing websites, smooth apps, scroll-stopping posters and brands people remember.</p>
        <div className="hero-cta reveal">
          <a href="#work" className="btn">Explore Work <i className="arr">↗</i></a>
          <a href="#showcase" className="btn-ghost"><span className="play">▶</span> See it in action</a>
        </div>
      </div>

      <div className="orb-stage" aria-hidden="true">
        <div className="orb-glow" />
        <div className="orb">
          <div className="ring ring-1" />
          <div className="sphere"><img src="/assets/logo-mark.svg" alt="" /></div>
          <div className="ring ring-2" />
        </div>
        <span className="spark s1">✦</span><span className="spark s2">✧</span><span className="spark s3">✦</span>
        <div className="rock" />
        <div className="float-chip c1">&lt;/&gt; Web</div>
        <div className="float-chip c2">▢ Apps</div>
        <div className="float-chip c3">✎ Design</div>
      </div>

      <div className="hero-strip reveal">
        <div><span className="ic">✦</span><p><b>Web Development</b><small>Modern, fast &amp; responsive</small></p></div>
        <div><span className="ic">◈</span><p><b>App Development</b><small>Mobile &amp; web apps, built to scale</small></p></div>
        <div><span className="ic">▮▮▮</span><p><b>Digital Marketing</b><small>Branding, posters &amp; social creatives</small></p></div>
      </div>
    </section>
  );
}
