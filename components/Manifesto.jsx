/* The statement fills in as it scrolls into view (pure CSS, see .statement .fill). */
export default function Manifesto() {
  return (
    <section className="manifesto" aria-label="Our belief">
      <div className="manifesto-in">
        <p className="statement"><span className="fill">Good software should feel invisible. Fast, clear and shaped around the way your business actually works. We design it, build it, launch it, and we stay.</span></p>
        <p className="sub">From a one-page website to the software behind your counter.<br /><span>Built for growing businesses.</span></p>
      </div>
    </section>
  );
}
