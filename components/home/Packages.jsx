"use client";
import { useState } from "react";
import { PLANS, USPS } from "./data";
import Panel from "./Panel";
import TiltedCard from "@/components/reactbits/TiltedCard";

const TABS = [["tech", "Tech solutions"], ["mkt", "Digital marketing"]];

export default function Packages() {
  const [pkg, setPkg] = useState("tech");
  return (
    <Panel id="packages" tr="fade"><div className="w scr">
      <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", gap: "20px 48px", flexWrap: "wrap", paddingBottom: "clamp(24px, 3cqw, 40px)" }}>
        <h2 className="hd" style={{ flex: "1 1 480px", fontSize: "clamp(38px, 5.2cqw, 76px)" }}>Pick a starting point. We quote the rest.</h2>
        <p style={{ flex: "0 1 360px", color: "#b8b8b4" }}>Choose the closest fit and tell us about your business. You get a scope, a timeline and a quote before anything starts.</p>
      </div>
      <div role="group" aria-label="Show packages for" style={{ display: "inline-flex", gap: 6, padding: 5, marginBottom: 20, borderRadius: 999, background: "rgba(255,255,255,.06)" }}>
        {TABS.map(([k, label]) => (
          <button key={k} className="cp" type="button" aria-pressed={pkg === k} onClick={() => setPkg(k)} style={{ border: 0, background: pkg === k ? "#f4f3ef" : "transparent", color: pkg === k ? "#050506" : "#f4f3ef" }}>{label}</button>
        ))}
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(280px, 100%), 1fr))", gap: 16 }}>
        {PLANS[pkg].map(([tier, badge, name, ...rest], i) => (
          // react-bits TiltedCard at half its default tilt, so the lists stay readable; hover only, nothing on touch
          <TiltedCard key={name} className="pgt" containerHeight="auto" imageWidth="100%" imageHeight="100%" radius={22} rotateAmplitude={6} scaleOnHover={1.02} glare={0.3} gyroscope={false} intro={false}>
          <article className="lg pg" data-hi={i === 1}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12, minHeight: 28 }}>
              <span className="pt">{tier}</span>{badge && <span className="pe">{badge}</span>}
            </div>
            <h3 className="hd" style={{ fontSize: "clamp(28px, 2.6cqw, 38px)", marginTop: 22 }}>{name}</h3>
            <ul className="pf">{rest.slice(0, 4).map((f) => <li key={f}>{f}</li>)}</ul>
            <p className="pw">{rest[4]}</p>
            <a className="pq" href="#brief">Get a quote</a>
          </article>
          </TiltedCard>
        ))}
      </div>
      <div className="pu">
        {USPS[pkg].map(([b, s]) => <div key={b}><b>{b}</b><span>{s}</span></div>)}
      </div>
      <p style={{ marginTop: 22, fontSize: 14.5, color: "#9a9a96" }}>There is no fixed price list. Every project is quoted once we understand what you need.</p>
    </div></Panel>
  );
}
