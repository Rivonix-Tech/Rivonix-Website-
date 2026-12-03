"use client";
import { SERVICES } from "@/data/site";
import { SectionHead } from "./Sections";

function tilt(e) {
  if (!matchMedia("(hover: hover)").matches || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const card = e.currentTarget, r = card.getBoundingClientRect();
  const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
  card.style.transform = `perspective(700px) rotateY(${x * 12}deg) rotateX(${-y * 12}deg) translateY(-4px)`;
}

export default function Services() {
  return (
    <section className="section" id="services">
      <SectionHead eyebrow="Development" title={<>From concept to <em>conversion.</em></>}>
        <p className="muted">Websites and apps designed and built by one team, from first sketch to launch.</p>
      </SectionHead>
      <div className="services">
        {SERVICES.map((s, i) => (
          <article key={s.title} className="svc tilt reveal" onPointerMove={tilt} onPointerLeave={e => (e.currentTarget.style.transform = "")}>
            <span className="svc-ic">{s.icon}</span>
            <h3>{s.title}</h3>
            <p>{s.text}</p>
            <span className="svc-n">0{i + 1}</span>
          </article>
        ))}
      </div>
    </section>
  );
}
