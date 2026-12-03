"use client";
import { useEffect, useRef } from "react";

/** Cursor glow, orb parallax (sets --mx/--my on :root) and scroll-reveal for every `.reveal` element. */
export default function Effects() {
  const glow = useRef(null);

  useEffect(() => {
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const root = document.documentElement;

    const onMove = e => {
      if (glow.current) {
        glow.current.style.left = e.clientX + "px";
        glow.current.style.top = e.clientY + "px";
      }
      if (!reduce) {
        root.style.setProperty("--mx", ((e.clientX / innerWidth - 0.5) * 2).toFixed(3));
        root.style.setProperty("--my", ((e.clientY / innerHeight - 0.5) * 2).toFixed(3));
      }
    };
    addEventListener("pointermove", onMove);

    const io = new IntersectionObserver(entries => entries.forEach(en => {
      if (en.isIntersecting) { en.target.dataset.in = ""; io.unobserve(en.target); }
    }), { threshold: 0.12 });
    const scan = () => document.querySelectorAll(".reveal:not([data-in])").forEach(el => io.observe(el));
    scan();
    const mo = new MutationObserver(scan);
    mo.observe(document.body, { childList: true, subtree: true });

    return () => { removeEventListener("pointermove", onMove); io.disconnect(); mo.disconnect(); };
  }, []);

  return (
    <>
      <div className="cursor-glow" ref={glow} aria-hidden="true" />
      <div className="bg-grid" aria-hidden="true" />
    </>
  );
}
