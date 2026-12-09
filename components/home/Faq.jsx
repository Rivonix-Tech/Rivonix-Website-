"use client";
import { useState } from "react";
import { FAQS } from "./data";
import Panel from "./Panel";

export default function Faq() {
  const [open, setOpen] = useState(0);
  return (
    <Panel id="faq"><div className="w" style={{ display: "flex", flexWrap: "wrap", alignContent: "center", gap: "28px 64px", minHeight: "100svh", paddingBlock: "clamp(72px, 9cqw, 130px)" }}>
      <h2 className="hd" style={{ flex: "1 1 300px", fontSize: "clamp(38px, 4.6cqw, 66px)" }}>Questions, <span className="se">answered.</span></h2>
      <div style={{ flex: "2 1 520px", minWidth: 0, borderTop: "1px solid rgba(255,255,255,.16)" }}>
        {FAQS.map(([q, a], i) => (
          <div key={q} className="fr" style={{ borderBottom: "1px solid rgba(255,255,255,.16)" }}>
            <h3><button className="fq" type="button" aria-expanded={open === i} onClick={() => setOpen(open === i ? -1 : i)}><span>{q}</span><span className="fi" aria-hidden="true">{open === i ? "−" : "+"}</span></button></h3>
            {open === i && <p style={{ padding: "0 56px 26px 0", maxWidth: 660, color: "#b8b8b4" }}>{a}</p>}
          </div>
        ))}
      </div>
    </div></Panel>
  );
}
