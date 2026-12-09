"use client";
import { useEffect, useRef, useState } from "react";
import GlassSurface from "@/components/reactbits/GlassSurface";
import { CONTACT } from "@/data/site";

// Full-screen phone menu, after the one on Navkar Agencies: a curtain wipes down, the links rise out of their rows one
// after another, and a WhatsApp button fades up at the bottom. Shown under 900px (see .nb in home.css).
// It is a native modal <dialog>: the browser traps focus, closes it on Escape, makes the page behind inert and hands
// focus back to the menu button. It also sits in the top layer, so the .cx size container cannot trap it.
export default function NavMenu({ links, tint }) {
  const dlg = useRef(null), wrap = useRef(null);
  const [open, setOpen] = useState(false);
  const [here, setHere] = useState(""); // the section on screen when the menu was opened

  const show = () => {
    const mid = innerHeight / 2;
    const at = links.find(([, h]) => { const r = document.querySelector(h)?.nextElementSibling?.getBoundingClientRect(); return r && r.top <= mid && r.bottom > mid; });
    setHere(at ? at[1] : "");
    dlg.current.showModal();
    dlg.current.querySelector(".fmx").focus();
    setOpen(true);
  };

  // the menu only exists on narrow screens: close it if the window grows past that
  useEffect(() => {
    const wide = matchMedia("(min-width: 900px)");
    const onWide = () => wide.matches && dlg.current.close();
    wide.addEventListener("change", onWide);
    return () => wide.removeEventListener("change", onWide);
  }, []);

  return (
    <div className="nb" ref={wrap}>
      <GlassSurface as="button" type="button" className="nt" borderRadius={999} displace={0.5} style={{ background: tint }} aria-label="Open menu" aria-haspopup="dialog" aria-expanded={open} onClick={show}>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true"><path d="M4 9h16M4 15h10" /></svg>
      </GlassSurface>
      <dialog ref={dlg} className="fm" aria-label="Site menu" onClose={() => { setOpen(false); wrap.current.querySelector(".nt").focus({ preventScroll: true }); /* iOS does not focus a tapped button, so the browser has nothing to hand focus back to */ }} onClick={(e) => e.target.closest("a") && dlg.current.close()}>
        <div className="fmi">
          <div className="fmg" aria-hidden="true" />
          <div className="fmd" aria-hidden="true" />
          <div className="fmh">
            <a href="#top" aria-label="Rivonix, back to top"><img className="nw" src="/assets/logo.svg" alt="Rivonix" width="743" height="151" /></a>
            <button type="button" className="fmx" aria-label="Close menu" onClick={() => dlg.current.close()}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
            </button>
          </div>
          <nav aria-label="Primary" className="fml">
            {links.map(([t, h], i) => (
              <a key={h} className="fmk" href={h} aria-current={here === h ? "true" : undefined}>
                <span className="fmm"><span className="fmr" style={{ "--i": i }}>{t}</span></span>
                <span className="fmc" aria-hidden="true" />
              </a>
            ))}
          </nav>
          <div className="fmb">
            <a className="fmw" href={`https://wa.me/${CONTACT.whatsapp}`} target="_blank" rel="noopener">
              WhatsApp us
              <span aria-hidden="true"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M21 11.5a8.4 8.4 0 0 1-12.3 7.4L3 20.5l1.6-5.4A8.4 8.4 0 1 1 21 11.5z" /></svg></span>
            </a>
          </div>
        </div>
      </dialog>
    </div>
  );
}
