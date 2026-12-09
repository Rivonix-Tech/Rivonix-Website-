import GlassSurface from "@/components/reactbits/GlassSurface";

const LINKS = [["Build", "#build"], ["Reach", "#reach"], ["Work", "#work"], ["Process", "#process"], ["FAQ", "#faq"]];

// react-bits GlassSurface pills at the component's own defaults (SVG refraction with chromatic offsets), pinned to the top of the screen on every section. Not position:fixed: the .cx size container would trap it.
export default function Nav() {
  return (
    <div style={{ position: "sticky", top: 0, height: 0, zIndex: 50 }}>
        <nav className="nv" aria-label="Primary" style={{ position: "absolute", top: 20, left: 0, right: 0, display: "grid", gridTemplateColumns: "1fr auto 1fr", alignItems: "center", gap: 12, paddingInline: "clamp(16px, 3.4cqw, 48px)" }}>
          <a href="#top" style={{ justifySelf: "start", display: "flex", alignItems: "center", gap: 12 }}>
            <GlassSurface as="span" borderRadius={999} displace={0.5} style={{ width: 48, height: 48, display: "grid", placeItems: "center" }}><span className="se" style={{ fontSize: 30, lineHeight: 1 }}>R</span></GlassSurface>
            <span style={{ fontSize: 19, fontWeight: 500, letterSpacing: "-.03em" }}>Rivonix</span>
          </a>
          <GlassSurface className="np" borderRadius={999} displace={0.5} backgroundOpacity={0.4} style={{ alignItems: "center", gap: 2, padding: 6 }}>
            {LINKS.map(([t, h]) => <a key={h} className="nk" href={h}>{t}</a>)}
            <a className="nc" href="#brief">Start a project <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9" /></svg></a>
          </GlassSurface>
          <GlassSurface as="span" className="ns" borderRadius={999} displace={0.5} style={{ justifySelf: "end", alignItems: "center", gap: 10, minHeight: 44, padding: "0 18px", fontSize: 14, fontWeight: 500 }}>
            <span aria-hidden="true" style={{ width: 7, height: 7, borderRadius: "50%", background: "#7dff9b", boxShadow: "0 0 12px #7dff9b" }} />Taking on new projects
          </GlassSurface>
        </nav>
    </div>
  );
}
