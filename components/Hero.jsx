import CursorGrid from "./reactbits/CursorGrid";
import LiquidMetalButton from "./LiquidMetalButton";

const accent = "#5EBE97"; // --accent; CursorGrid takes hex colours, not CSS variables

export default function Hero() {
  return (
    <section className="hero">
      <CursorGrid cellSize={40} maxOpacity={0.4} fillOpacity={0.03} spotlight={0.3} color={accent} gridColor={accent} />
      <div className="hero-copy">
        <h1>We build what<br />your business runs on</h1>
        <p>We design, build and grow digital experiences: high-performing websites, smooth apps, scroll-stopping posters and brands people remember.</p>
        <div className="hero-cta">
          <LiquidMetalButton href="#showcase">Explore Work</LiquidMetalButton>
          <a href="#contact" className="btn-ghost btn-ghost--hl">Get in touch</a>
        </div>
      </div>
    </section>
  );
}
