"use client";
import { useState } from "react";
import { FAQS } from "@/data/site";
import AnimatedList from "./reactbits/AnimatedList";
import "./Faqs.css";

const pad = n => String(n).padStart(2, "0");
const ITEMS = FAQS.map((f, i) => ({ title: f.q, lead: pad(i + 1) }));

export default function Faqs() {
  const [selected, setSelected] = useState(0);

  return (
    <section className="section" id="faqs">
      <div className="section-head">
        <div><h2>Questions? <em>Answered</em></h2></div>
      </div>
      <div className="faq-grid">
        <AnimatedList items={ITEMS} selected={selected} onSelect={setSelected} ariaLabel="Questions" />
        <div className="faq-answer" aria-live="polite">
          {FAQS.map((f, i) => (
            <article key={f.q} className="faq-a" data-on={i === selected ? "" : undefined} aria-hidden={i !== selected}>
              <span className="faq-n">{pad(i + 1)} / {pad(FAQS.length)}</span>
              <h3>{f.q}</h3>
              <p>{f.a}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
