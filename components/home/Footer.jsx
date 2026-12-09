"use client";
import { whenNear } from "@/lib/when-near";
import { useEffect, useRef } from "react";
import { mountWave } from "./wave";

const LINKS = [["Build", "#build"], ["Reach", "#reach"], ["Work", "#work"], ["Process", "#process"], ["FAQ", "#faq"], ["Back to top", "#top"]];

// Closes the contact sheet: the page ends on the wordmark, cut off by the bottom edge the way reactbits.dev signs off.
export default function Footer() {
  const word = useRef(null);
  useEffect(() => whenNear(word.current, () => mountWave(word.current)), []);
  return (
    <footer className="w" style={{ position: "relative", width: "100%" }}>
      <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "8px 32px", fontSize: 14.5, color: "#a6a6a2" }}>
        <span>© {new Date().getFullYear()} Rivonix, Bathinda, Punjab. Tech solutions and digital marketing for clients worldwide.</span>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "0 4px" }}>
          {LINKS.map(([t, h]) => <a key={h} href={h} style={{ padding: "12px 10px" }}>{t}</a>)}
        </div>
      </div>
      <div className="fa" aria-hidden="true"><canvas ref={word} /></div>
    </footer>
  );
}
