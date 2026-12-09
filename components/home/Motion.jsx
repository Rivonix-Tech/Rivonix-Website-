"use client";
import { useEffect } from "react";

// What rises into place the first time it scrolls into view. Anything nested inside another match moves with its parent.
const RISE = ".mn .sk :is(.hd, p, .lm-btn, .sb, .pk, .mq, .sp, .pg, .pu, .fr, [role=group])";

const clamp = (v) => Math.min(1, Math.max(0, v));

// Page motion, all in one place. It only measures; what each number does is in home.css.
// 1. Section transitions: --p on the hero (how far the first section has slid over it), --in and --out on every
//    section that names a transition (how far it has arrived, how far it has left).
// 2. Scroll-in reveals (MotionSites "viewport-triggered staggered reveal").
// Without this script, or with reduced motion, the page is a plain scroll with everything visible.
export default function Motion() {
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const root = document.querySelector(".cx");
    const hero = root.querySelector(".hero"), sheet = root.querySelector(".pin .an");
    const moving = [...root.querySelectorAll(".sk[data-tr]")];

    const was = new Map();
    const put = (el, name, v) => {
      const s = v.toFixed(3), key = was.get(el) ?? was.set(el, {}).get(el);
      if (key[name] !== s) { key[name] = s; el.style.setProperty(name, s); }
    };
    let raf = 0;
    const frame = () => {
      raf = 0;
      const vh = innerHeight;
      put(hero, "--p", clamp((vh - sheet.getBoundingClientRect().top) / vh));
      moving.forEach((s) => {
        // measured from the anchor in front, which the section's own movement does not shift
        const top = s.previousElementSibling.getBoundingClientRect().top, bottom = top + s.offsetHeight;
        const arrive = clamp((vh - top) / (vh * 0.55)), leave = clamp((vh * 0.4 - bottom) / (vh * 0.4));
        put(s, "--in", arrive);          // done once its top is just above mid-screen
        put(s, "--out", leave);          // starts once its end is in the top 40% of the screen
        s.toggleAttribute("data-bl", arrive < 1 || leave > 0); // blur only while moving, so a settled section carries no filter
      });
    };
    const tick = () => { raf ||= requestAnimationFrame(frame); };

    // keyboard: once the first section covers the hero, tabbing back to a hero button returns to the top
    const focus = () => { if (scrollY > innerHeight / 2) scrollTo({ top: 0, behavior: "instant" }); };

    const all = [...root.querySelectorAll(RISE)];
    const rise = all.filter((el) => !all.some((o) => o !== el && o.contains(el)));
    const timers = [];
    const seen = new IntersectionObserver((es) => {
      es.filter((e) => e.isIntersecting).forEach((e, i) => {
        const el = e.target;
        seen.unobserve(el);
        el.style.transitionDelay = i * 80 + "ms";
        el.classList.add("in");
        // hand the element back to its own hover transitions once it has landed
        timers.push(setTimeout(() => { el.classList.remove("rv", "in"); el.style.transitionDelay = ""; }, 1300 + i * 80));
      });
    }, { rootMargin: "0px 0px -8% 0px" });
    // only what is still below the screen gets hidden, so nothing already on screen blinks
    rise.forEach((el) => { if (el.getBoundingClientRect().top > innerHeight) { el.classList.add("rv"); seen.observe(el); } });

    frame();
    addEventListener("scroll", tick, { passive: true });
    addEventListener("resize", tick);
    hero.addEventListener("focusin", focus);
    return () => {
      cancelAnimationFrame(raf);
      timers.forEach(clearTimeout);
      removeEventListener("scroll", tick);
      removeEventListener("resize", tick);
      hero.removeEventListener("focusin", focus);
      seen.disconnect();
      [hero, ...moving].forEach((el) => ["--p", "--in", "--out"].forEach((n) => el.style.removeProperty(n)));
      moving.forEach((el) => el.removeAttribute("data-bl"));
      rise.forEach((el) => { el.classList.remove("rv", "in"); el.style.transitionDelay = ""; });
    };
  }, []);
  return null;
}
