"use client";
import { useEffect, useRef, useState } from "react";
import { PROJECTS } from "@/data/site";
import "./Portfolio.css";

const CURVE = 34;   // degrees between neighbouring panels: higher bends the wall tighter
const DIM = 0.45;   // how much the side panels fade into the background
const GAP = 24;     // px between panels along the wall
const EASE = 0.13;  // seconds, how quickly the wall settles

const host = url => url.replace(/^https?:\/\//, "").replace(/\/$/, "");

// Panels hang on the inside of a cylinder and the viewer stands in the middle.
// Sizes come from CSS (--cc-w); this only turns the wall.
function createWall(root, onActive) {
  const view = root.querySelector(".cc-view");
  const ring = root.querySelector(".cc-ring");
  const panels = Array.from(root.querySelectorAll(".cc-panel"));
  const n = panels.length;
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let pos = 0, target = 0, frame = 0, last = 0, W = 547, R = 934, active = 0;
  let drag = null, moved = false;

  // shortest signed distance around the ring, in panels
  const wrap = d => { d = ((d % n) + n) % n; return d > n / 2 ? d - n : d; };

  const paint = () => {
    panels.forEach((p, i) => {
      const d = wrap(i - pos);
      const ad = Math.abs(d);
      const o = Math.min(1, Math.max(0, (1.7 - ad) / 0.4)); // the far side of the ring stays hidden
      p.style.transform = `rotateY(${(-d * CURVE).toFixed(3)}deg) translateZ(${(-R).toFixed(1)}px)`;
      p.style.opacity = o.toFixed(3);
      p.style.visibility = o <= 0 ? "hidden" : "visible";
      p.style.setProperty("--cc-dim", (Math.min(1, ad) * DIM).toFixed(3));
    });
    const now = ((Math.round(pos) % n) + n) % n;
    if (now !== active) { active = now; onActive(now); }
  };

  const measure = () => {
    W = panels[0].offsetWidth || W;
    R = (W + GAP) / (2 * Math.tan((CURVE * Math.PI) / 360));
    ring.style.transform = `translateZ(${R.toFixed(1)}px)`;
    paint();
  };

  const tick = t => {
    frame = 0;
    const dt = last ? Math.min(0.05, (t - last) / 1000) : 1 / 60;
    last = t;
    if (!drag) {
      const diff = target - pos;
      pos = reduce || Math.abs(diff) < 0.001 ? target : pos + diff * (1 - Math.exp(-dt / EASE));
    }
    paint();
    if (drag || pos !== target) frame = requestAnimationFrame(tick);
    else last = 0;
  };
  const kick = () => { if (!frame) frame = requestAnimationFrame(tick); };
  const go = to => { target = to; kick(); };

  const onDown = e => {
    if (e.button) return;
    drag = { id: e.pointerId, x: e.clientX, lastX: e.clientX, t: e.timeStamp, v: 0, pos };
    moved = false;
  };
  const onMove = e => {
    if (!drag) return;
    const dx = e.clientX - drag.x;
    if (!moved) {
      if (Math.abs(dx) < 6) return;
      moved = true;
      view.setPointerCapture(drag.id);
      view.classList.add("is-drag");
    }
    const dt = Math.max(1, e.timeStamp - drag.t);
    drag.v = 0.7 * drag.v + (0.3 * (e.clientX - drag.lastX)) / dt; // px per ms
    drag.lastX = e.clientX;
    drag.t = e.timeStamp;
    pos = drag.pos - dx / (W * 0.9);
    kick();
  };
  const onUp = () => {
    if (!drag) return;
    const flick = Math.max(-1, Math.min(1, (drag.v * 180) / (W * 0.9)));
    drag = null;
    view.classList.remove("is-drag");
    if (moved) go(Math.round(pos - flick));
  };
  // a side panel comes to the centre; only the centred panel opens its site
  const onClick = e => {
    const p = e.target.closest(".cc-panel");
    if (!p) return;
    if (moved) { e.preventDefault(); return; }
    const d = wrap(panels.indexOf(p) - Math.round(pos));
    if (d !== 0) { e.preventDefault(); go(Math.round(pos) + d); }
  };
  const onFocus = e => {
    const p = e.target.closest(".cc-panel");
    if (p && !drag) go(Math.round(pos) + wrap(panels.indexOf(p) - Math.round(pos)));
  };

  const events = [["pointerdown", onDown], ["pointermove", onMove], ["pointerup", onUp], ["pointercancel", onUp], ["click", onClick], ["focusin", onFocus]];
  events.forEach(([type, fn]) => view.addEventListener(type, fn));
  const ro = new ResizeObserver(measure);
  ro.observe(view);
  measure();

  return {
    step: by => go(target + by),
    dispose: () => {
      cancelAnimationFrame(frame);
      ro.disconnect();
      events.forEach(([type, fn]) => view.removeEventListener(type, fn));
    },
  };
}

export default function Portfolio() {
  const root = useRef(null);
  const wall = useRef(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    wall.current = createWall(root.current, setActive);
    return () => wall.current.dispose();
  }, []);

  const onKeyDown = e => {
    if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
    e.preventDefault();
    wall.current?.step(e.key === "ArrowRight" ? 1 : -1);
  };

  return (
    <section className="portfolio" id="showcase" aria-label="Portfolio" ref={root} onKeyDown={onKeyDown}>
      <div className="wrap">
        <div className="section-head">
          <div><h2>Work that <em>speaks</em></h2></div>
        </div>
      </div>

      <div className="cc-view">
        <div className="cc-ring">
          {PROJECTS.map(p => (
            <a key={p.name} className="cc-panel" href={p.url} target="_blank" rel="noopener" draggable={false}>
              <img src={p.image} alt={`${p.name} website`} loading="lazy" draggable={false} />
              <span className="cc-shade" aria-hidden="true" />
            </a>
          ))}
        </div>
      </div>

      <div className="wrap">
        <div className="cc-foot">
          <div className="cc-caps" aria-live="polite">
            {PROJECTS.map((p, i) => (
              <article key={p.name} className="cc-cap" data-on={i === active ? "" : undefined} aria-hidden={i !== active}>
                <div>
                  <span className="cc-meta">{p.tag}</span>
                  <h3>{p.name}</h3>
                  <p className="muted">{p.blurb}</p>
                </div>
                <div>
                  <ul className="cc-tags">{p.features.map(f => <li key={f}>{f}</li>)}</ul>
                  <a className="btn-ghost" href={p.url} target="_blank" rel="noopener">
                    Visit {host(p.url)}
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9" /></svg>
                  </a>
                </div>
              </article>
            ))}
          </div>
          <div className="cc-nav">
            <button type="button" className="cc-btn" aria-label="Previous project" onClick={() => wall.current?.step(-1)}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M19 12H5M11 6l-6 6 6 6" /></svg>
            </button>
            <button type="button" className="cc-btn" aria-label="Next project" onClick={() => wall.current?.step(1)}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
