"use client";
import { useEffect } from "react";

// What rises into place the first time it scrolls into view. Anything nested inside another match moves with its parent.
const RISE = ".mn .sk :is(.hd, p, .st, .br, .pk, .mq, .sp, .pg, .pu, .fr, .ct, [role=group])";

// Page motion, all in one place:
// 1. Section transitions (MotionSites "sticky stacking cards that scale down"): each sheet pins once it has been read,
//    the next one slides over it, and the covered sheet shrinks back and dims.
// 2. Scroll-in reveals (MotionSites "viewport-triggered staggered reveal").
// Without this script, or with reduced motion, the page is a plain scroll with everything visible.
export default function Motion() {
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const root = document.querySelector(".cx");
    const sheets = [...root.querySelectorAll(".sk")];
    // where the sheet after this one starts: its anchor, which never pins. Nothing follows the last sheet.
    const next = sheets.map((s, i) => sheets[i + 1]?.previousElementSibling);

    // a sheet taller than the screen pins by its bottom edge, so it needs its own height
    const sizes = new ResizeObserver((es) => es.forEach((e) => e.target.style.setProperty("--h", e.target.offsetHeight + "px")));
    sheets.forEach((s) => sizes.observe(s));

    const was = [];
    let raf = 0;
    const frame = () => {
      raf = 0;
      const vh = innerHeight;
      sheets.forEach((s, i) => {
        const k = next[i] ? Math.min(1, Math.max(0, (vh - next[i].getBoundingClientRect().top) / vh)) : 0; // 0 = in full view, 1 = fully covered
        if (k === was[i]) return;
        was[i] = k;
        s.style.setProperty("--p", k.toFixed(3));
        s.style.transform = k ? `scale(${(1 - k * 0.06).toFixed(4)})` : "";
        s.toggleAttribute("data-cov", k === 1);
      });
    };
    const tick = () => { raf ||= requestAnimationFrame(frame); };

    // keyboard: tabbing back into a covered sheet scrolls it into view again
    // ponytail: only handles fully covered sheets; a control hidden under a half-arrived sheet is not handled
    const focus = (e) => {
      const s = e.target.closest(".sk");
      if (!s?.hasAttribute("data-cov")) return;
      const start = s.previousElementSibling?.classList.contains("an") ? s.previousElementSibling.getBoundingClientRect().top + scrollY : 0;
      const within = e.target.getBoundingClientRect().top - s.getBoundingClientRect().top;
      scrollTo({ top: start + Math.max(0, Math.min(within - innerHeight / 3, s.offsetHeight - innerHeight)), behavior: "instant" });
    };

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

    root.classList.add("go");
    frame();
    addEventListener("scroll", tick, { passive: true });
    addEventListener("resize", tick);
    root.addEventListener("focusin", focus);
    return () => {
      cancelAnimationFrame(raf);
      timers.forEach(clearTimeout);
      removeEventListener("scroll", tick);
      removeEventListener("resize", tick);
      root.removeEventListener("focusin", focus);
      sizes.disconnect();
      seen.disconnect();
      root.classList.remove("go");
      sheets.forEach((s) => { s.style.transform = ""; s.style.removeProperty("--p"); s.style.removeProperty("--h"); s.removeAttribute("data-cov"); });
      rise.forEach((el) => { el.classList.remove("rv", "in"); el.style.transitionDelay = ""; });
    };
  }, []);
  return null;
}
