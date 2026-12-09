'use client';

import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import './FlowingMenu.css';

const useIsoLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect;

const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
const prefersReduced = () => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;

// items: [{ text, marquee, link }]
function FlowingMenu({
  items = [],
  speed = 60,
  followCursor = 0.4,
  duration = 0.5,
  stretch = 0.6,
  magnet = 0.25,
  showIndex = true,
  intro = true,
  ariaLabel = 'Menu',
  className = ''
}) {
  const listRef = useRef(null);
  const rows = useRef([]);
  const marquees = useRef([]);
  const metrics = useRef([]);
  const band = useRef({ top: 0, bottom: 0, vTop: 0, vBottom: 0, toTop: 0, toBottom: 0, lead: 1, shown: false, index: -1, rest: 0 });
  const cursor = useRef({ x: 0, y: null, t: 0, vx: 0 });
  const engine = useRef({ raf: 0, last: 0, timers: [], touched: false });
  const [copies, setCopies] = useState([]);

  const settingsRef = useRef(null);
  settingsRef.current = {
    speed: Math.max(0, speed),
    followCursor: clamp(followCursor, 0, 1),
    duration: Math.max(0.1, duration),
    stretch: clamp(stretch, 0, 1),
    magnet: clamp(magnet, 0, 1)
  };

  const marqueeAt = index => {
    if (!marquees.current[index]) marquees.current[index] = { x: 0, part: 0, spin: 0, covered: false };
    return marquees.current[index];
  };

  const paint = () => {
    const b = band.current;
    rows.current.forEach((row, index) => {
      const m = metrics.current[index];
      if (!row?.band || !m) return;
      const state = marqueeAt(index);
      state.covered = false;
      const from = Math.max(b.top, m.top);
      const to = Math.min(b.bottom, m.top + m.height);
      if (!b.shown || to - from < 0.25) {
        row.band.style.visibility = 'hidden';
      } else {
        row.band.style.visibility = 'visible';
        row.band.style.clipPath = `inset(${(b.top - m.top).toFixed(2)}px 0px ${(m.top + m.height - b.bottom).toFixed(2)}px 0px)`;
        state.covered = (to - from) / m.height > 0.04;
      }
      if (row.track) row.track.style.transform = `translate3d(${state.x.toFixed(2)}px, 0, 0)`;
    });
  };

  const frame = now => {
    const loop = engine.current;
    loop.raf = 0;
    const s = settingsRef.current;
    const b = band.current;
    const c = cursor.current;
    const reduced = prefersReduced();
    const elapsed = clamp((now - loop.last) / 1000, 0, 1 / 20);
    loop.last = now;
    let busy = false;

    if (b.shown) {
      const current = b.index >= 0 ? metrics.current[b.index] : null;
      if (current) {
        const lean =
          c.y === null || reduced
            ? 0
            : clamp((c.y - (current.top + current.height / 2)) * s.magnet, -current.height * 0.3, current.height * 0.3);
        b.toTop = current.top + lean;
        b.toBottom = current.top + current.height + lean;
      } else {
        b.toTop = b.toBottom = b.rest;
      }
      const gap = (b.toTop + b.toBottom) / 2 - (b.top + b.bottom) / 2;
      if (Math.abs(gap) > 2) b.lead = gap > 0 ? 1 : -1;
      if (reduced) {
        b.top = b.toTop;
        b.bottom = b.toBottom;
        b.vTop = b.vBottom = 0;
      } else {
        // two springs, one per edge: the leading edge runs fast, the trailing edge lags, so the band stretches
        const omega = (Math.PI * 2) / s.duration;
        const fast = omega * (1 + 1.1 * s.stretch);
        const slow = omega * (1 - 0.4 * s.stretch);
        const zeta = 1 - 0.3 * s.stretch;
        const wTop = b.lead > 0 ? slow : fast;
        const wBottom = b.lead > 0 ? fast : slow;
        const steps = Math.max(1, Math.ceil(elapsed / (1 / 240)));
        const dt = elapsed / steps;
        for (let i = 0; i < steps; i++) {
          b.vTop += (-wTop * wTop * (b.top - b.toTop) - 2 * zeta * wTop * b.vTop) * dt;
          b.vBottom += (-wBottom * wBottom * (b.bottom - b.toBottom) - 2 * zeta * wBottom * b.vBottom) * dt;
          b.top += b.vTop * dt;
          b.bottom += b.vBottom * dt;
          if (b.bottom < b.top) {
            const mid = (b.top + b.bottom) / 2;
            const v = (b.vTop + b.vBottom) / 2;
            b.top = b.bottom = mid;
            b.vTop = b.vBottom = v;
          }
        }
      }
      const resting =
        Math.abs(b.top - b.toTop) < 0.1 &&
        Math.abs(b.bottom - b.toBottom) < 0.1 &&
        Math.abs(b.vTop) < 2 &&
        Math.abs(b.vBottom) < 2;
      if (resting) {
        b.top = b.toTop;
        b.bottom = b.toBottom;
        b.vTop = b.vBottom = 0;
        if (b.index < 0 && b.bottom - b.top < 0.5) b.shown = false;
      } else busy = true;
    }

    c.vx *= Math.exp(-elapsed / 0.3);
    const push = clamp(c.vx * s.followCursor * 0.55, -1600, 1600);

    marquees.current.forEach(state => {
      if (!state) return;
      const goal = state.covered ? 1 : 0;
      state.spin += (goal - state.spin) * (1 - Math.exp(-elapsed / 0.35));
      if (Math.abs(goal - state.spin) < 0.002) state.spin = goal;
      if (!state.covered && state.spin === 0) return;
      busy = true;
      if (state.part <= 0 || reduced) return;
      state.x += (-s.speed + push) * state.spin * elapsed;
      state.x = (((state.x % state.part) + state.part) % state.part) - state.part;
    });

    paint();
    if (busy) loop.raf = requestAnimationFrame(frame);
  };

  const kick = () => {
    const loop = engine.current;
    if (loop.raf) return;
    loop.last = performance.now();
    loop.raf = requestAnimationFrame(frame);
  };

  const goTo = (index, from) => {
    const m = metrics.current[index];
    if (!m) return;
    const b = band.current;
    const top = m.top;
    const bottom = m.top + m.height;
    if (!b.shown) {
      const start = from === 'bottom' ? bottom : top;
      b.top = b.bottom = start;
      b.vTop = b.vBottom = 0;
      b.shown = true;
    }
    const shift = (top + bottom) / 2 - (b.top + b.bottom) / 2;
    if (Math.abs(shift) > 0.5) b.lead = shift > 0 ? 1 : -1;
    else b.lead = from === 'bottom' ? -1 : 1;
    b.toTop = top;
    b.toBottom = bottom;
    b.index = index;
    kick();
  };

  const release = toward => {
    const b = band.current;
    if (!b.shown) return;
    const point = toward === 'top' ? b.toTop : b.toBottom;
    b.lead = toward === 'top' ? -1 : 1;
    b.rest = point;
    b.toTop = b.toBottom = point;
    b.index = -1;
    cursor.current.y = null;
    kick();
  };

  const localY = clientY => clientY - listRef.current.getBoundingClientRect().top;
  const rowAt = clientY => {
    const y = localY(clientY);
    return metrics.current.findIndex(m => m && y >= m.top && y < m.top + m.height);
  };
  const halfOf = (clientY, index) => {
    const m = metrics.current[index];
    return !m || localY(clientY) - m.top < m.height / 2 ? 'top' : 'bottom';
  };

  const stopIntro = () => {
    const loop = engine.current;
    loop.touched = true;
    loop.timers.forEach(clearTimeout);
    loop.timers = [];
  };

  const measure = () => {
    metrics.current = rows.current.map(row => (row?.item ? { top: row.item.offsetTop, height: row.item.offsetHeight } : null));
    const next = rows.current.map((row, index) => {
      const state = marqueeAt(index);
      const width = row?.track?.firstElementChild?.getBoundingClientRect().width ?? 0;
      const total = row?.item?.getBoundingClientRect().width ?? 0;
      if (width > 0) {
        state.part = width;
        state.x = (((state.x % width) + width) % width) - width;
      }
      return width > 0 ? Math.max(2, Math.ceil(total / width) + 1) : 3;
    });
    setCopies(current => (current.length === next.length && current.every((v, i) => v === next[i]) ? current : next));
    const b = band.current;
    if (b.shown && b.index >= 0) {
      const m = metrics.current[b.index];
      if (m) {
        b.toTop = m.top;
        b.toBottom = m.top + m.height;
      }
    }
    paint();
    kick();
  };
  const measureRef = useRef(measure);
  measureRef.current = measure;

  useIsoLayoutEffect(() => {
    rows.current.length = items.length;
    marquees.current.length = items.length;
    measureRef.current();
    const list = listRef.current;
    const observer = new ResizeObserver(() => measureRef.current());
    observer.observe(list);
    rows.current.forEach(row => {
      const part = row?.track?.firstElementChild;
      if (part) observer.observe(part);
    });
    return () => observer.disconnect();
  }, [items]);

  const goToRef = useRef(goTo);
  goToRef.current = goTo;
  const releaseRef = useRef(release);
  releaseRef.current = release;

  // intro: the band sweeps down every row once, the first time the menu scrolls into view
  useEffect(() => {
    const loop = engine.current;
    if (!intro || prefersReduced()) return undefined;
    const gate = new IntersectionObserver(
      (entries, observer) => {
        if (!entries.some(entry => entry.isIntersecting)) return;
        observer.disconnect();
        const count = rows.current.filter(Boolean).length;
        const start = 300;
        for (let index = 0; index < count; index++) {
          loop.timers.push(setTimeout(() => !loop.touched && goToRef.current(index, 'top'), start + index * 170));
        }
        loop.timers.push(setTimeout(() => !loop.touched && releaseRef.current('bottom'), start + count * 170 + 120));
      },
      { rootMargin: '0px 0px -25% 0px' }
    );
    gate.observe(listRef.current);
    return () => {
      gate.disconnect();
      loop.timers.forEach(clearTimeout);
      loop.timers = [];
    };
  }, [intro]);

  useEffect(() => {
    const loop = engine.current;
    return () => cancelAnimationFrame(loop.raf);
  }, []);

  const onPointerMove = event => {
    if (event.pointerType === 'touch') return;
    stopIntro();
    const c = cursor.current;
    const now = performance.now();
    const gap = (now - c.t) / 1000;
    if (gap > 0 && gap < 0.1) {
      const instant = (event.clientX - c.x) / gap;
      c.vx += (instant - c.vx) * (1 - Math.exp(-gap / 0.08));
    }
    c.x = event.clientX;
    c.t = now;
    c.y = localY(event.clientY);
    const index = rowAt(event.clientY);
    if (index >= 0 && index !== band.current.index) goTo(index, halfOf(event.clientY, index));
    else kick();
  };

  const onPointerLeave = event => {
    if (event.pointerType === 'touch' || band.current.index < 0) return;
    const rect = listRef.current.getBoundingClientRect();
    if (event.clientY <= rect.top) release('top');
    else if (event.clientY >= rect.bottom) release('bottom');
    else release(halfOf(event.clientY, band.current.index));
  };

  const linkHandlers = index => ({
    onPointerDown: event => {
      if (event.pointerType !== 'touch') return;
      stopIntro();
      goTo(index, halfOf(event.clientY, index));
    },
    onFocus: event => {
      if (!event.currentTarget.matches(':focus-visible')) return;
      stopIntro();
      goTo(index, 'top');
    },
    onBlur: event => {
      const next = event.relatedTarget;
      if (next && listRef.current?.contains(next)) return;
      release('bottom');
    }
  });

  return (
    <nav className={`flowing-menu ${className}`.trim()} aria-label={ariaLabel}>
      <ul ref={listRef} className="flowing-menu__list" onPointerMove={onPointerMove} onPointerLeave={onPointerLeave}>
        {items.map((item, index) => (
          <li
            key={`${item.text}-${index}`}
            ref={node => {
              rows.current[index] = { ...rows.current[index], item: node };
            }}
            className="flowing-menu__item"
          >
            {index > 0 && <span className="flowing-menu__divider" aria-hidden="true" />}
            <a className="flowing-menu__link" href={item.link} {...linkHandlers(index)}>
              <span className="flowing-menu__index" aria-hidden="true">
                {showIndex ? String(index + 1).padStart(2, '0') : null}
              </span>
              <span className="flowing-menu__label">{item.text}</span>
              <span className="flowing-menu__end" aria-hidden="true" />
            </a>
            <div
              className="flowing-menu__band"
              aria-hidden="true"
              ref={node => {
                rows.current[index] = { ...rows.current[index], band: node };
              }}
            >
              <div
                className="flowing-menu__track"
                ref={node => {
                  rows.current[index] = { ...rows.current[index], track: node };
                }}
              >
                {Array.from({ length: copies[index] ?? 3 }, (_, copy) => (
                  <div className="flowing-menu__part" key={copy}>
                    <span className="flowing-menu__part-text">{item.marquee ?? item.text}</span>
                    <span className="flowing-menu__sep" />
                  </div>
                ))}
              </div>
            </div>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default FlowingMenu;
