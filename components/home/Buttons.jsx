import SpecularButton from "@/components/buttons/SpecularButton";

const ARROW = <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>;

// Primary: a solid light pill with a dark arrow disc. On hover it lifts, the disc turns teal and the arrow slides through.
// Plain CSS (.bp in home.css): no canvas and no WebGL, so it costs nothing to draw and cannot fail to start.
export function PrimaryButton({ href, className = "", children, ...rest }) {
  const Tag = href ? "a" : "button";
  return (
    <Tag className={`bp ${className}`.trim()} href={href} type={href ? undefined : "button"} {...rest}>
      {children}
      <span className="bpi" aria-hidden="true">{ARROW}{ARROW}</span>
    </Tag>
  );
}

// Secondary: react-bits "SpecularButton" as a glass pill; the rim catches a light that follows the pointer.
export function SecondaryButton({ children, ...rest }) {
  return <SpecularButton size="md" radius={999} blur={10} tintOpacity={0.07} className="sb" {...rest}>{children}</SpecularButton>;
}
