import { MARKETING } from "@/data/site";
import { SectionHead } from "./Sections";

const ICONS = {
  logo: <><path d="M12 3l2.6 6.4L21 12l-6.4 2.6L12 21l-2.6-6.4L3 12l6.4-2.6z" /></>,
  poster: <><rect x="5" y="3" width="14" height="18" rx="2" /><path d="M8 15h8M8 18h5" /><circle cx="12" cy="9" r="2.5" /></>,
  social: <><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" /></>,
  print: <><path d="M6 9V3h12v6" /><rect x="3" y="9" width="18" height="8" rx="2" /><path d="M7 14h10v7H7z" /></>,
};

const SAMPLES = [
  { tag: "GRAND OPENING", title: "Cafe Mocha", sub: "THIS SUNDAY", bg: "linear-gradient(150deg,#0b4f5c,#3ef2e0)" },
  { tag: "50% OFF", title: "Festive Sale", sub: "ALL WEEK", bg: "linear-gradient(150deg,#e2574c,#ffb35c)" },
  { tag: "NEW", title: "Summer Edit", sub: "SHOP NOW", bg: "linear-gradient(150deg,#4b3fb8,#ff7ab6)" },
];

export default function Marketing() {
  return (
    <section className="section" id="marketing">
      <SectionHead eyebrow="Digital Marketing" title={<>Get seen. Get <em>remembered.</em></>}>
        <p className="muted">Branding and advertising that make people notice your business, and come back to it.</p>
      </SectionHead>

      <div className="mk-hero card reveal">
        <div className="mk-copy">
          <h3>Your brand, everywhere your customers look.</h3>
          <p className="muted">From the logo on your shop board to the offer post on Instagram, we keep every piece looking like one brand, so customers recognise you at a glance.</p>
          <ul className="mk-points">
            <li>One consistent look across print and social</li>
            <li>Designs made for your offers, launches and festivals</li>
            <li>Ready-to-post sizes for Instagram, Facebook and WhatsApp</li>
          </ul>
          <a href="#contact" className="btn btn-sm">Plan a campaign <i className="arr">↗</i></a>
        </div>
        <div className="mk-stack" aria-label="Sample poster designs">
          {SAMPLES.map((s, i) => (
            <div key={s.title} className={`mk-poster p${i + 1}`} style={{ background: s.bg }}>
              <span className="mk-tag">{s.tag}</span>
              <strong>{s.title}</strong>
              <span className="mk-sub">{s.sub}</span>
            </div>
          ))}
          <small className="mk-note">Sample concepts</small>
        </div>
      </div>

      <div className="mk-grid">
        {MARKETING.map(m => (
          <article key={m.title} className="mk-card reveal">
            <span className="mk-ic">
              <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{ICONS[m.icon]}</svg>
            </span>
            <h3>{m.title}</h3>
            <p>{m.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
