'use client';

import { useEffect, useId, useLayoutEffect, useRef } from 'react';
import './AnimatedList.css';

const useIsomorphicLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect;

const HIDDEN = {
  pop: 'translate3d(0, 12px, 0) scale(0.8)',
  fade: 'translate3d(0, 4px, 0)'
};

const SPRING =
  'linear(0, 0.0603, 0.2033, 0.3821, 0.5633, 0.7258, 0.8584, 0.9574, 1.0242, 1.0634, 1.0809, 1.0828, 1.0747, 1.0613, 1.046, 1.0313, 1.0186, 1.0085, 1.0012, 0.9965, 0.994, 0.9931, 0.9933, 0.9941, 0.9953, 0.9966, 0.9978, 0.9988, 1)';

// Controlled list: items [{ title, lead }], selected index, onSelect(index).
// Tiles pop in once on first view; a spring ring follows the selection (hover, click, arrow keys).
const AnimatedList = ({
  items = [],
  selected = 0,
  onSelect,
  selectOnHover = true,
  stagger = 0.05,
  frame = true,
  ariaLabel,
  className = ''
}) => {
  const rootRef = useRef(null);
  const viewportRef = useRef(null);
  const indicatorRef = useRef(null);
  const itemRefs = useRef([]);
  const placeRef = useRef(() => {});
  const selectedRef = useRef(selected);
  selectedRef.current = selected;
  const baseId = useId();

  useIsomorphicLayoutEffect(() => {
    const root = rootRef.current;
    const indicator = indicatorRef.current;
    const items = itemRefs.current.filter(Boolean);
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const ease = CSS.supports?.('transition-timing-function', 'linear(0, 1)') ? SPRING : 'cubic-bezier(0.34, 1.4, 0.64, 1)';
    const motion = { y: 0, h: 0, vy: 0, vh: 0, ty: 0, th: 0, ready: false };
    let raf = 0;
    let last = 0;

    const write = () => {
      indicator.style.transform = `translate3d(0, ${motion.y.toFixed(2)}px, 0)`;
      indicator.style.height = `${motion.h.toFixed(2)}px`;
    };

    const frame = now => {
      raf = 0;
      const dt = Math.min(0.05, (now - last) / 1000 || 0);
      last = now;
      const omega = 30;
      const zeta = 0.78;
      const steps = Math.max(1, Math.ceil(dt / (1 / 240)));
      const h = dt / steps;
      for (let i = 0; i < steps; i++) {
        motion.vy += (omega * omega * (motion.ty - motion.y) - 2 * zeta * omega * motion.vy) * h;
        motion.vh += (omega * omega * (motion.th - motion.h) - 2 * zeta * omega * motion.vh) * h;
        motion.y += motion.vy * h;
        motion.h += motion.vh * h;
      }
      const moving =
        Math.abs(motion.ty - motion.y) > 0.05 ||
        Math.abs(motion.th - motion.h) > 0.05 ||
        Math.abs(motion.vy) + Math.abs(motion.vh) > 0.5;
      if (!moving) {
        motion.y = motion.ty;
        motion.h = motion.th;
        motion.vy = motion.vh = 0;
      }
      write();
      if (moving) raf = requestAnimationFrame(frame);
    };

    const place = (index, snap) => {
      const item = itemRefs.current[index];
      if (!item) return;
      motion.ty = item.offsetTop;
      motion.th = item.offsetHeight;
      if (snap || reduced || !motion.ready) {
        motion.y = motion.ty;
        motion.h = motion.th;
        motion.vy = motion.vh = 0;
        motion.ready = true;
        write();
        return;
      }
      if (!raf) {
        last = performance.now();
        raf = requestAnimationFrame(frame);
      }
    };
    placeRef.current = place;

    // entrance: tiles start hidden and pop in one after another the first time the list comes into view
    const hidden = reduced ? HIDDEN.fade : HIDDEN.pop;
    for (const item of items) {
      item.style.transition = 'none';
      item.dataset.state = 'below';
      item.style.transform = hidden;
      item.style.opacity = '0';
    }
    void root.offsetHeight;
    const transition = `transform 620ms ${ease}, opacity 300ms cubic-bezier(0.22, 1, 0.36, 1), filter 200ms ease`;
    for (const item of items) item.style.transition = transition;

    let timer = 0;
    const enter = () => {
      items.forEach((item, k) => {
        const delay = (k * Math.max(0, stagger)).toFixed(3);
        item.style.transitionDelay = `${delay}s, ${delay}s, 0s`;
        item.dataset.state = 'in';
        item.style.transform = '';
        item.style.opacity = '';
      });
      indicator.style.opacity = '1';
      timer = setTimeout(() => items.forEach(item => (item.style.transitionDelay = '')), 900);
    };
    const gate = new IntersectionObserver(
      (entries, observer) => {
        if (!entries.some(entry => entry.isIntersecting)) return;
        observer.disconnect();
        enter();
      },
      { rootMargin: '0px 0px -10% 0px' }
    );
    gate.observe(root);

    const observer = new ResizeObserver(() => place(selectedRef.current, true));
    observer.observe(viewportRef.current);

    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(timer);
      gate.disconnect();
      observer.disconnect();
    };
  }, [items.length]);

  useEffect(() => {
    placeRef.current(selected, false);
  }, [selected]);

  const onKeyDown = event => {
    let next = null;
    if (event.key === 'ArrowDown') next = selected + 1;
    else if (event.key === 'ArrowUp') next = selected - 1;
    else if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = items.length - 1;
    if (next === null) return;
    event.preventDefault();
    onSelect?.(Math.min(items.length - 1, Math.max(0, next)));
  };

  return (
    <div
      ref={rootRef}
      className={`animated-list${frame ? ' animated-list--framed' : ''} ${className}`.trim()}
      data-animated=""
    >
      <div
        ref={viewportRef}
        className="animated-list__viewport"
        role="listbox"
        tabIndex={0}
        aria-label={ariaLabel}
        aria-activedescendant={`${baseId}-${selected}`}
        onKeyDown={onKeyDown}
      >
        <div className="animated-list__track">
          {items.map((item, index) => (
            <div
              key={index}
              ref={element => {
                itemRefs.current[index] = element;
              }}
              id={`${baseId}-${index}`}
              className="animated-list__item"
              role="option"
              aria-selected={index === selected}
              data-index={index}
              data-selected={index === selected ? '' : undefined}
              onPointerEnter={selectOnHover ? () => onSelect?.(index) : undefined}
              onClick={() => onSelect?.(index)}
            >
              {item.lead != null && <span className="animated-list__lead">{item.lead}</span>}
              <span className="animated-list__text">
                <span className="animated-list__title">{item.title}</span>
              </span>
              <span className="animated-list__rim" aria-hidden="true" />
            </div>
          ))}
          <span ref={indicatorRef} className="animated-list__indicator" aria-hidden="true">
            <span className="animated-list__ring" />
          </span>
        </div>
      </div>
      {frame && <span className="animated-list__frame-rim" aria-hidden="true" />}
    </div>
  );
};

export default AnimatedList;
