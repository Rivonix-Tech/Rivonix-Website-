"use client";
import { whenNear } from "@/lib/when-near";
import { useEffect, useRef, useState } from "react";
import { mountGl } from "./gl";
import { PrimaryButton, SecondaryButton } from "./Buttons";
import { NEEDS } from "./data";
import { CONTACT } from "@/data/site";
import Panel from "./Panel";
import Footer from "./Footer";

export default function Brief() {
  const [need, setNeed] = useState(NEEDS[0]);
  const rays = useRef(null);
  useEffect(() => whenNear(rays.current, () => mountGl(rays.current, "rays")), []);

  const msg = `Hi Rivonix, I need help with: ${need}.`;
  const wa = `https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(msg)}`;
  const mail = `mailto:${CONTACT.email}?subject=${encodeURIComponent("New project: " + need)}&body=${encodeURIComponent(msg)}`;

  return (
    <Panel id="brief" tr="fade" style={{ minHeight: "100svh", display: "flex", flexDirection: "column" }}>
      <canvas className="lr" ref={rays} aria-hidden="true" />
      <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center", padding: "clamp(96px, 10cqw, 150px) clamp(20px, 3.4cqw, 48px) clamp(40px, 5cqw, 72px)" }}>
      <h2 className="hd" style={{ position: "relative", fontSize: "clamp(40px, 7.6cqw, 110px)" }}>Tell us what <span className="se">you need.</span></h2>
      <p style={{ position: "relative", marginTop: 24, maxWidth: 470, color: "#dcdbd6" }}>Pick what fits and send it on WhatsApp. We reply within a day with a clear scope and timeline.</p>
      <div role="group" aria-label="What do you need?" style={{ position: "relative", display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 8, marginTop: 32 }}>
        {NEEDS.map((n) => (
          <button key={n} className="lg cp" type="button" aria-pressed={need === n} onClick={() => setNeed(n)} style={{ background: need === n ? "#f4f3ef" : "rgba(5,5,6,.5)", color: need === n ? "#050506" : "#f4f3ef" }}>{n}</button>
        ))}
      </div>
      <div style={{ position: "relative", display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 12, marginTop: 28 }}>
        <PrimaryButton href={wa} target="_blank" rel="noopener">Send on WhatsApp</PrimaryButton>
        <SecondaryButton href={mail}>Email it instead</SecondaryButton>
      </div>
      <p style={{ position: "relative", marginTop: 22, fontSize: 15, color: "#c9c9c5" }}>{CONTACT.whatsappDisplay} · {CONTACT.email}</p>
      </div>
      <Footer />
    </Panel>
  );
}
