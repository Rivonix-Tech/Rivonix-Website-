import Image from "next/image";
import { PROJECTS } from "@/data/site";
import Panel from "./Panel";

// MotionSites "media card hover" on a quiet row that drifts on its own and stops under the pointer.
// The second row only repeats the first so the drift can loop: it's hidden from assistive tech and uses no heading,
// so crawlers see each project heading once.
const Row = ({ hidden }) => {
  const Title = hidden ? "div" : "h3";
  return (
  <div className="ms" aria-hidden={hidden || undefined}>
    {PROJECTS.map((p) => (
      <a key={p.name} className="mc" href={p.url} target="_blank" rel="noopener" tabIndex={hidden ? -1 : undefined}>
        <div className="mm"><Image src={p.image} alt={`${p.name} home page`} fill sizes="(max-width: 900px) 270px, 440px" /></div>
        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "baseline", gap: "2px 12px", marginTop: 14 }}>
          <Title style={{ fontSize: 17, fontWeight: 500, letterSpacing: "-.02em", lineHeight: 1.25 }}>{p.name}</Title>
          <span style={{ fontSize: 14, color: "#9a9a96" }}>{p.url.replace("https://", "")}</span>
        </div>
        <p style={{ marginTop: 6, fontSize: 14, lineHeight: 1.45, color: "#9a9a96" }}>{p.blurb}</p>
      </a>
    ))}
  </div>
  );
};

export default function Work() {
  return (
    <Panel id="work" className="scr" tr="fade">
      <div className="w" style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", gap: "16px 48px", flexWrap: "wrap", paddingBottom: "clamp(28px, 3.4cqw, 48px)" }}>
        <h2 className="hd" style={{ flex: "1 1 420px", fontSize: "clamp(29px, 3.5cqw, 50px)" }}>Four sites, live right now.</h2>
        <p style={{ flex: "0 1 360px", color: "#b8b8b4" }}>Real businesses with real customers. Open any of them and click around.</p>
      </div>
      <div className="mq"><div className="mt"><Row /><Row hidden /></div></div>
    </Panel>
  );
}
