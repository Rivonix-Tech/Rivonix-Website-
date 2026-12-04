"use client";
import { useEffect, useRef, useState } from "react";
import { CONTACT } from "@/data/site";
import ParticleText from "./reactbits/ParticleText";
import "./Footer.css";

export default function Footer() {
  // The footer is pinned behind <main> from the start, so the wordmark's intro would play unseen.
  // Remount it once, when the end of <main> reaches the screen and the reveal begins.
  const edge = useRef(null);
  const [revealed, setRevealed] = useState(false);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setRevealed(true); io.disconnect(); }
    });
    io.observe(edge.current);
    return () => io.disconnect();
  }, []);

  return (
    <>
    <div ref={edge} aria-hidden="true" />
    <footer className="foot">
      <div className="foot__wrap">
        <div className="foot__row">
          <span>Websites · Apps · Design · AI</span>
          <nav className="foot__links" aria-label="Footer">
            <a href={`mailto:${CONTACT.email}`}>Email</a>
            <a href={`https://wa.me/${CONTACT.whatsapp}`} target="_blank" rel="noopener noreferrer">WhatsApp</a>
            <a href="#top">Back to top</a>
          </nav>
          <span>© 2026 Rivonix</span>
        </div>
        {/* colour follows currentColor (var(--text)); the component keeps a visually hidden text copy */}
        <ParticleText
          key={revealed ? "revealed" : "hidden"}
          className="foot__mega"
          text="RIVONIX"
          particleSize={4.2}
          density={7}
          highlightColor="#2E7D5B"
          fontWeight={900}
          fontSize="clamp(5rem, 17vw, 15.5rem)"
          intro="gather"
          scatter={180}
          gatherDuration={1600}
          stagger={420}
          clickBurst
          burstStrength={1}
          pointerRepel={40}
          repelRadius={120}
          idleDrift={0.7}
          glow
          align="bottom"
        />
      </div>
    </footer>
    </>
  );
}
