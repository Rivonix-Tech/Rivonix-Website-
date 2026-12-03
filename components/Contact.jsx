"use client";
import { useState } from "react";
import { CONTACT } from "@/data/site";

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
  const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${CONTACT.email}&su=${encodeURIComponent("New project enquiry")}&body=${encodeURIComponent(brief())}`;

  return (
    <section className="section" id="contact">
      <div className="contact card reveal">
        <div className="contact-copy">
          <span className="eyebrow">Contact</span>
          <h2>Let's build something <em>together.</em></h2>
          <p className="muted">Have an idea? Pick what you need, tell us a bit, and send it our way.</p>
          <div className="contact-links">
            <div className="c-row">
              <a className="c-link" href={`mailto:${CONTACT.email}?subject=New%20project%20enquiry`}>
                <span className="c-ic">✉</span><span className="c-email"><small>Gmail</small>{CONTACT.email.split("@")[0]}<wbr />@{CONTACT.email.split("@")[1]}</span>
              </a>
              <button className={`copy${copied ? " done" : ""}`} type="button" onClick={copyEmail} aria-label="Copy email address">{copied ? "Copied ✓" : "Copy"}</button>
            </div>
            <a className="c-link" href={`https://wa.me/${CONTACT.whatsapp}`} target="_blank" rel="noopener">
              <span className="c-ic wa">✆</span><span><small>WhatsApp</small>{CONTACT.whatsappDisplay}</span>
            </a>
          </div>
        </div>

        <form className="brief" onSubmit={e => e.preventDefault()}>
          <span className="label">Brief builder</span>
          <div className="chips">
            {NEEDS.map(n => (
              <button key={n} type="button" className={needs.includes(n) ? "on" : ""} onClick={() => toggle(n)}>{n}</button>
            ))}
          </div>
          <input placeholder="Your name" value={name} onChange={e => setName(e.target.value)} />
          <textarea rows={3} placeholder="Tell us about your idea…" value={idea} onChange={e => setIdea(e.target.value)} />
          <div className="brief-actions">
            <button className="btn" type="button" onClick={sendWhatsApp}>Send on WhatsApp <i className="arr">↗</i></button>
            <a className="btn-ghost" href={gmailUrl} target="_blank" rel="noopener">Send via Gmail</a>
          </div>
        </form>
      </div>
    </section>
  );
}
