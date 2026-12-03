"use client";
import { useState } from "react";
import { PROJECTS, FILTERS } from "@/data/site";
import { SectionHead } from "./Sections";

const GRADS = [
  "radial-gradient(circle at 20% 20%,#3ef2e0aa,transparent 55%),linear-gradient(135deg,#0b4f5c,#062023)",
  "radial-gradient(circle at 80% 20%,#8b7cffaa,transparent 55%),linear-gradient(135deg,#132c4a,#062023)",
  "radial-gradient(circle at 50% 90%,#ff7ab6aa,transparent 55%),linear-gradient(135deg,#3a1838,#062023)",
];

export default function Work() {
  const [filter, setFilter] = useState("all");

  return (
    <section className="section" id="work">
      <SectionHead eyebrow="Selected Work" title={<>Work that <em>speaks.</em></>}>
        <div className="filters">
          {FILTERS.map(([key, label]) => (
            <button key={key} className={filter === key ? "active" : ""} onClick={() => setFilter(key)}>{label}</button>
          ))}
        </div>
      </SectionHead>

      <div className="work-grid">
        {PROJECTS.map((p, i) => {
          const hidden = filter !== "all" && p.type !== filter;
          const host = p.url ? p.url.replace(/^https?:\/\//, "").replace(/\/$/, "") : "coming-soon.rivonix";
          return (
            <a
              key={p.name}
              className={`project reveal${hidden ? " hide" : ""}`}
              href={p.url || "#contact"}
              {...(p.url ? { target: "_blank", rel: "noopener" } : {})}
            >
              <div className="p-visual" style={{ "--g": GRADS[i % GRADS.length] }}>
                <div className="browser">
                  <div className="browser-bar"><i /><i /><i /><span>{host}</span></div>
                  <div className="browser-body">
                    {p.image
                      ? <img src={p.image} alt={`${p.name} website`} loading="lazy" />
                      : <div><span className="soon">COMING SOON</span><br /><b>{p.name}</b><br /><small>{p.blurb}</small></div>}
                  </div>
                </div>
              </div>
              <div className="p-body">
                <div className="p-head">
                  <h3>{p.name}</h3>
                  <span className="p-tag">{p.tag}</span>
                </div>
                <p className="p-blurb">{p.blurb}</p>
                {p.features?.length > 0 && (
                  <ul className="p-feats">
                    {p.features.map(f => <li key={f}>{f}</li>)}
                  </ul>
                )}
                <div className="p-foot">
                  <span className="p-host">{host}</span>
                  <span className="p-visit">{p.url ? "Visit live site" : "Coming soon"} <span className="p-open">↗</span></span>
                </div>
              </div>
            </a>
          );
        })}
      </div>
    </section>
  );
}
