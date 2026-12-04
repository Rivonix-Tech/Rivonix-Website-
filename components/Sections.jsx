import { CONTACT } from "@/data/site";
import LiquidMetalButton from "./LiquidMetalButton";

export function Testimonial() {
  return (
    <section className="section testimonial-section" aria-label="Client testimonial">
      <figure className="testimonial card">
        <blockquote>[Client quote: one or two sentences in the client's own words about working with Rivonix.]</blockquote>
        <figcaption><b>[Client name]</b><span>[Role], [Business name]</span></figcaption>
      </figure>
    </section>
  );
}

const WHY = [
  ["Talk to the builders", "No account managers in between. You speak directly with the people designing and coding your project."],
  ["One team, end to end", "Design, development, domain, hosting and launch are handled together, so nothing gets lost between vendors."],
  ["Clear timelines", "You get a timeline before we start and see progress as we build, not just at the end."],
  ["Support after launch", "We stay on after go-live to fix, refine and add what your business needs next."],
];

export function Why() {
  return (
    <section className="section" id="why">
      <div className="about card">
        <div>
          <h2>Why <em>Rivonix</em></h2>
          <p className="muted">Rivonix is a tech solutions studio helping businesses run better with websites, software and AI tools built around how they actually work. Small team, big care.</p>
          <LiquidMetalButton href="#contact" small>Work with us</LiquidMetalButton>
        </div>
        <div className="why-grid">
          {WHY.map(([title, text]) => (
            <div className="why-pt" key={title}><b>{title}</b><p>{text}</p></div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function WhatsAppFloat() {
  return (
    <a className="wa-float" href={`https://wa.me/${CONTACT.whatsapp}`} target="_blank" rel="noopener" aria-label="Chat on WhatsApp">
      <svg viewBox="0 0 32 32" width="26" height="26" aria-hidden="true"><path fill="currentColor" d="M16 3a13 13 0 0 0-11.2 19.6L3 29l6.6-1.7A13 13 0 1 0 16 3zm0 23.7c-2 0-4-.6-5.7-1.6l-.4-.2-3.9 1 1-3.8-.3-.4A10.7 10.7 0 1 1 16 26.7zm5.9-8c-.3-.2-1.9-1-2.2-1-.3-.1-.5-.2-.7.1l-1 1.3c-.2.2-.4.2-.7.1-.3-.2-1.4-.5-2.6-1.6-1-.9-1.6-1.9-1.8-2.2-.2-.3 0-.5.1-.7l.5-.6.3-.5c.1-.2 0-.4 0-.6l-1-2.4c-.3-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.1 1.1-1.1 2.7s1.2 3.2 1.3 3.4c.2.2 2.3 3.5 5.6 4.9 2.8 1.1 3.3.9 3.9.8.6-.1 1.9-.8 2.2-1.5.3-.8.3-1.4.2-1.5l-.8-.6z" /></svg>
    </a>
  );
}
