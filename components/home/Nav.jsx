import GlassSurface from "@/components/reactbits/GlassSurface";

import { PrimaryButton } from "./Buttons";
import NavLinks from "./NavLinks";
import NavMenu from "./NavMenu";

// A small lilac tint (from the hero silk) over the darkening the glass already had; raise the .1 for more.
const TINT = "linear-gradient(rgba(196,186,214,.1), rgba(196,186,214,.1)), rgba(0,0,0,.4)";
const LINKS = [["Build", "#build"], ["Reach", "#reach"], ["Work", "#work"], ["Packages", "#packages"], ["FAQ", "#faq"]];

// react-bits GlassSurface pills at the component's own defaults (SVG refraction with chromatic offsets), pinned to the top of the screen on every section. Not position:fixed: the .cx size container would trap it.
export default function Nav() {
  return (
    <div style={{ position: "sticky", top: 0, height: 0, zIndex: 50 }}>
        <nav className="nv" aria-label="Primary" style={{ position: "absolute", top: 20, left: 0, right: 0, display: "grid", gridTemplateColumns: "1fr auto 1fr", alignItems: "center", gap: 12, paddingInline: "clamp(16px, 3.4cqw, 48px)" }}>
          <a href="#top" style={{ justifySelf: "start", display: "flex", alignItems: "center", gap: 12 }}>
            <img className="nw" src="/assets/logo.svg" alt="Rivonix" width="743" height="151" />
          </a>
          <GlassSurface className="np" borderRadius={999} displace={0.5} style={{ alignItems: "center", gap: 6, padding: 7, background: TINT }}>
            <NavLinks links={LINKS} />
          </GlassSurface>
          <div className="nr">
            <PrimaryButton className="nc" href="#brief">Start a project</PrimaryButton>
            <NavMenu links={LINKS} tint={TINT} />
          </div>
        </nav>
    </div>
  );
}
