"use client";
import { useState } from "react";
import { CONTACT } from "@/data/site";
import LiquidMetalButton from "./LiquidMetalButton";

const NEEDS = ["Website", "App", "Poster / Ad", "Logo & Branding"];

export default function Contact() {
  const [needs, setNeeds] = useState([]);
  const [name, setName] = useState("");
  const [idea, setIdea] = useState("");
  const [copied, setCopied] = useState(false);

  const toggle = n => setNeeds(cur => (cur.includes(n) ? cur.filter(x => x !== n) : [...cur, n]));

  const brief = () => [
    `Hi Rivonix!${name.trim() ? ` I'm ${name.trim()}.` : ""}`,
    needs.length ? `I'm interested in: ${needs.join(", ")}.` : "I'd like to discuss a project.",
    idea.trim() ? `\nAbout my idea: ${idea.trim()}` : "",
  ].join(" ").trim();

  const copyEmail = async () => {
    try { await navigator.clipboard.writeText(CONTACT.email); } catch { /* clipboard blocked: ignore */ }
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const sendWhatsApp = () => window.open(`https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(brief())}`, "_blank", "noopener");
  const sendMail = () => {
    location.href = `mailto:${CONTACT.email}?subject=${encodeURIComponent("New project enquiry")}&body=${encodeURIComponent(brief())}`;
  };

  return (
    <section className="contact" id="contact">
      <div className="wrap contact-grid">
        <div>
          <h2>Have an idea?<br />Let's <em>build it</em></h2>
          <div className="c-rows">
            <div className="c-row">
              <a href={`mailto:${CONTACT.email}?subject=New%20project%20enquiry`}><small>Email</small><b>{CONTACT.email}</b></a>
              <button className="c-copy" type="button" onClick={copyEmail} aria-label="Copy email address">{copied ? "Copied" : "Copy"}</button>
            </div>
            <a className="c-row" href={`https://wa.me/${CONTACT.whatsapp}`} target="_blank" rel="noopener">
              <span><small>WhatsApp</small><b>{CONTACT.whatsappDisplay}</b></span>
            </a>
          </div>
        </div>

        <form className="brief" aria-label="Brief builder" onSubmit={e => e.preventDefault()}>
          <div className="chips">
            {NEEDS.map(n => (
              <button key={n} type="button" className={needs.includes(n) ? "on" : ""} aria-pressed={needs.includes(n)} onClick={() => toggle(n)}>{n}</button>
            ))}
          </div>
          <label className="field">Your name<input placeholder="Jane Singh" value={name} onChange={e => setName(e.target.value)} /></label>
          <label className="field">Your idea<textarea rows={3} placeholder="Tell us what you want to build…" value={idea} onChange={e => setIdea(e.target.value)} /></label>
          <div className="brief-actions">
            <LiquidMetalButton type="button" onClick={sendWhatsApp}>Send on WhatsApp</LiquidMetalButton>
            <button className="btn btn-line" type="button" onClick={sendMail}>Send via Gmail</button>
          </div>
        </form>
      </div>
    </section>
  );
}
