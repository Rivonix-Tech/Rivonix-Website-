// Decorative canvases wait for the visitor's first scroll, touch, mouse move or key, or 4 s after load, whichever
// comes first. Each WebGL context compiles its shaders in one 200-300 ms block; doing that during load cost
// ~20 PageSpeed points on mobile (75 -> 93-95 measured without it). Shared by every canvas, so it's set up once.
let settled;
const pageSettled = () =>
  (settled ||= new Promise((done) => {
    const ev = ["scroll", "wheel", "pointermove", "pointerdown", "touchstart", "keydown"];
    let t;
    const fire = () => { clearTimeout(t); ev.forEach((e) => removeEventListener(e, fire)); done(); };
    ev.forEach((e) => addEventListener(e, fire, { passive: true }));
    const arm = () => { t = setTimeout(fire, 4000); };
    if (document.readyState === "complete") arm();
    else addEventListener("load", arm, { once: true });
  }));

// Start a canvas effect once the page has settled (above), the browser is idle and `el` is near the screen,
// then fade `el` in. Returns a cleanup for useEffect.
export function whenNear(el, start) {
  let stop, idle, dead = false;
  const go = () => {
    if (dead) return;
    idle = (window.requestIdleCallback || setTimeout)(() => {
      stop = start();
      if (!matchMedia("(prefers-reduced-motion: reduce)").matches) el.animate([{ opacity: 0 }, {}], { duration: 700, easing: "ease-out" });
    }, { timeout: 1500 });
  };
  const io = new IntersectionObserver(([e]) => {
    if (!e.isIntersecting) return;
    io.disconnect();
    pageSettled().then(go);
  }, { rootMargin: "300px" });
  io.observe(el);
  return () => {
    dead = true;
    io.disconnect();
    (window.cancelIdleCallback || clearTimeout)(idle);
    stop?.();
  };
}
