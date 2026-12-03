"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { PROJECTS } from "@/data/site";

const STEPS = ["First impression", "Products & services", "Details", "Contact & footer"];
const SPOTS = [[22, 62], [70, 45], [50, 70], [30, 50], [60, 80], [45, 35]]; // where the fake cursor wanders

/** Scroll-driven laptop: it opens, then the selected project's website scrolls inside the screen. */
export default function Showcase() {
  const [current, setCurrent] = useState(0);
  const [step, setStep] = useState(0);
  const section = useRef(null), screen = useRef(null), page = useRef(null);
  const project = PROJECTS[current];
  const shots = [].concat(project.screenshot || []);

  const update = useCallback(() => {
    const sec = section.current, scr = screen.current, pg = page.current;
    if (!sec || !scr || !pg) return;
    const r = sec.getBoundingClientRect();
    const prog = Math.min(Math.max(-r.top / (r.height - innerHeight), 0), 1);
    const open = Math.min(prog / 0.22, 1);                          // first part: laptop opens
    const scroll = Math.min(Math.max((prog - 0.25) / 0.7, 0), 1);   // then the page scrolls
    sec.style.setProperty("--open", (open * open * (3 - 2 * open)).toFixed(3));
    sec.style.setProperty("--p", prog.toFixed(3));
    const max = Math.max(pg.scrollHeight - scr.clientHeight, 0);
    pg.style.transform = `translateY(${-scroll * max}px)`;
    setStep(Math.min(Math.floor(scroll * STEPS.length), STEPS.length - 1));
  }, []);

  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => { update(); ticking = false; });
    };
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", update);
    update();
    return () => { removeEventListener("scroll", onScroll); removeEventListener("resize", update); };
  }, [update]);

  useEffect(() => { update(); }, [current, update]);

  const [cx, cy] = SPOTS[(step + current) % SPOTS.length];

  return (
    <section className="showcase" id="showcase" ref={section}>
      <div className="sc-sticky">
        <div className="sc-copy">
          <span className="eyebrow">Featured Showcase</span>
          <h2>See it <em>in action.</em></h2>
          <p className="muted">Keep scrolling: the laptop opens and you browse the site just like a real visitor would.</p>
          <div className="sc-tabs">
            {PROJECTS.map((p, i) => (
              <button key={p.name} type="button" className={i === current ? "active" : ""} onClick={() => setCurrent(i)}>{p.name}</button>
            ))}
          </div>
          <ol className="sc-steps">
            {STEPS.map((s, i) => <li key={s} className={i === step ? "on" : ""}>{s}</li>)}
          </ol>
          <div className="sc-progress"><i /></div>
          <a className="btn btn-sm sc-visit" href={project.url || "#contact"} {...(project.url ? { target: "_blank", rel: "noopener" } : {})}>
            {project.url ? "Visit live site " : "Start yours "}<i className="arr">↗</i>
          </a>
        </div>

        <div className="sc-scene" aria-hidden="true">
          <div className="sc-lamp" />
          <div className="sc-plant"><i /><i /><i /><i /><i /></div>
          <div className="laptop">
            <div className="lt-lid">
              <span className="lt-cam" />
              <div className="lt-screen" ref={screen}>
                <div className="lt-page" ref={page}>
                  {shots.map(src => <img key={src} src={src} alt="" onLoad={update} />)}
                </div>
                <span className="lt-cursor" style={{ left: cx + "%", top: cy + "%" }} />
              </div>
            </div>
            <div className="lt-base"><div className="lt-keys" /><div className="lt-pad" /></div>
            <div className="lt-shadow" />
          </div>
          <div className="sc-desk" />
        </div>
      </div>
    </section>
  );
}
