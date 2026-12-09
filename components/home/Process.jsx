import { STEPS } from "./data";
import Panel from "./Panel";

export default function Process() {
  return (
    <Panel id="process" tr="fade"><div className="w scr">
      <h2 className="hd" style={{ fontSize: "clamp(34px, 4.7cqw, 68px)", paddingBottom: "clamp(36px, 4.5cqw, 64px)" }}>You always know <span className="se">what happens next.</span></h2>
      <ol style={{ listStyle: "none", padding: 0, display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(240px, 100%), 1fr))", gap: 16 }}>
        {STEPS.map(([t, d]) => (
          <li key={t} className="lg sp" style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", gap: 28, minHeight: 250, padding: "24px 24px 28px", borderRadius: 22, background: "linear-gradient(180deg, rgba(255,255,255,.06), rgba(255,255,255,.012))" }}>
            <h3 className="hd" style={{ fontSize: "clamp(27px, 2.6cqw, 38px)" }}>{t}</h3>
            <p style={{ fontSize: 15.5, lineHeight: 1.5, color: "#b8b8b4" }}>{d}</p>
          </li>
        ))}
      </ol>
    </div></Panel>
  );
}
