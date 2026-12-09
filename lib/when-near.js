// Start a canvas effect only once the page has loaded, the browser is idle and `el` is near the screen,
// then fade `el` in. Compiling ~14 WebGL shaders during hydration blocked the main thread for seconds
// and held back the first paint of the hero text. Returns a cleanup for useEffect.
export function whenNear(el, start) {
  let stop, idle;
  const go = () => {
    idle = (window.requestIdleCallback || setTimeout)(() => {
      stop = start();
      if (!matchMedia("(prefers-reduced-motion: reduce)").matches) el.animate([{ opacity: 0 }, {}], { duration: 700, easing: "ease-out" });
    }, { timeout: 1500 });
  };
  const io = new IntersectionObserver(([e]) => {
    if (!e.isIntersecting) return;
    io.disconnect();
    if (document.readyState === "complete") go();
    else addEventListener("load", go, { once: true });
  }, { rootMargin: "300px" });
  io.observe(el);
  return () => {
    io.disconnect();
    removeEventListener("load", go);
    (window.cancelIdleCallback || clearTimeout)(idle);
    stop?.();
  };
}
