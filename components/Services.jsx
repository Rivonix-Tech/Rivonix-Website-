import { SERVICES } from "@/data/site";
import FlowingMenu from "./reactbits/FlowingMenu";

const ITEMS = SERVICES.map(s => ({ text: s.title, marquee: s.text.replace(/\.\s*$/, ""), link: "#contact" }));

export default function Services() {
  return (
    <section className="section services" id="services">
      <div className="section-head">
        <div><h2>What we <em>build</em></h2></div>
      </div>
      <FlowingMenu
        items={ITEMS}
        ariaLabel="Services"
        speed={60}
        followCursor={0.4}
        duration={0.5}
        stretch={0.6}
        magnet={0.25}
        showIndex
        intro
      />
    </section>
  );
}
