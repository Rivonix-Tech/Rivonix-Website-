import { PROCESS, FAQS, CONTACT } from "@/data/site";
import Brand from "./Brand";

const MARQUEE = ["Websites", "Mobile Apps", "Ad Posters", "Branding", "UI / UX", "Social Creatives"];

export function Marquee() {
  const items = [...MARQUEE, ...MARQUEE];
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track">
        {items.map((w, i) => <span key={i}>{w} <i>✦</i></span>)}
      </div>
    </div>
  );
}

export function SectionHead({ eyebrow, title, children }) {
  return (
    <div className="section-head reveal">
      <div>
        <span className="eyebrow">{eyebrow}</span>
        <h2>{title}</h2>
      </div>
      {children}
    </div>
  );
}

export function Process() {
  return (
    <section className="section" id="process">
      <SectionHead eyebrow="Our Process" title={<>A simple, collaborative <em>flow.</em></>} />
      <ol className="process">
        {PROCESS.map((s, i) => (
          <li className="reveal" key={s.title}>
            <span className="p-ic">{s.icon}</span>
            <b><small>0{i + 1}</small> {s.title}</b>
            <p>{s.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

export function About() {
  return (
    <section className="section">
      <div className="about card reveal">
        <div>
          <span className="eyebrow">About Rivonix</span>
          <h2>A creative studio for <em>modern brands.</em></h2>
          <p className="muted">Rivonix is a digital &amp; creative studio helping businesses build a strong presence through thoughtful design, robust development and impactful visuals. Small team, big care: you talk directly to the people building your project.</p>
          <a href="#contact" className="btn btn-sm">Work with us <i className="arr">↗</i></a>
        </div>
        <div className="about-visual" aria-hidden="true">
          <div className="glass g3" /><div className="glass g2" />
          <div className="glass g1"><img src="/assets/logo-mark.svg" alt="" /></div>
          <div className="about-ring" />
        </div>
      </div>
    </section>
  );
}

export function Faqs() {
  return (
    <section className="section" id="faqs">
      <SectionHead eyebrow="FAQs" title={<>Questions? <em>Answered.</em></>} />
      <div className="faqs">
        {FAQS.map(f => (
          <details className="reveal" key={f.q}>
            <summary>{f.q}</summary>
            <p>{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="footer">
      <Brand size={30} />
      <p className="muted small">Websites · Apps · Design</p>
      <div className="foot-links">
        <a href={`mailto:${CONTACT.email}`} aria-label="Email">✉</a>
        <a href={`https://wa.me/${CONTACT.whatsapp}`} target="_blank" rel="noopener" aria-label="WhatsApp">✆</a>
      </div>
      <p className="muted small">© {new Date().getFullYear()} Rivonix</p>
    </footer>
  );
}

export function WhatsAppFloat() {
  return (
    <a className="wa-float" href={`https://wa.me/${CONTACT.whatsapp}`} target="_blank" rel="noopener" aria-label="Chat on WhatsApp">
      <svg viewBox="0 0 32 32" width="26" height="26"><path fill="currentColor" d="M16 3a13 13 0 0 0-11.2 19.6L3 29l6.6-1.7A13 13 0 1 0 16 3zm0 23.7c-2 0-4-.6-5.7-1.6l-.4-.2-3.9 1 1-3.8-.3-.4A10.7 10.7 0 1 1 16 26.7zm5.9-8c-.3-.2-1.9-1-2.2-1-.3-.1-.5-.2-.7.1l-1 1.3c-.2.2-.4.2-.7.1-.3-.2-1.4-.5-2.6-1.6-1-.9-1.6-1.9-1.8-2.2-.2-.3 0-.5.1-.7l.5-.6.3-.5c.1-.2 0-.4 0-.6l-1-2.4c-.3-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.1 1.1-1.1 2.7s1.2 3.2 1.3 3.4c.2.2 2.3 3.5 5.6 4.9 2.8 1.1 3.3.9 3.9.8.6-.1 1.9-.8 2.2-1.5.3-.8.3-1.4.2-1.5l-.8-.6z" /></svg>
    </a>
  );
}
