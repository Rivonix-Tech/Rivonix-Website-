// MotionSites "text-roll button with rotating arrow chip" (RollButton) and ThreeUI "Sliding Text CTA" (SlideButton).
export function RollButton({ href, children, ...rest }) {
  return (
    <a className="br" href={href} {...rest}>
      <span className="l"><span><span>{children}</span><span aria-hidden="true">{children}</span></span></span>
      <span className="c" aria-hidden="true">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
      </span>
    </a>
  );
}

export function SlideButton({ href, children }) {
  return (
    <a className="st" href={href}><span>{children}</span><span aria-hidden="true">{children}</span></a>
  );
}
