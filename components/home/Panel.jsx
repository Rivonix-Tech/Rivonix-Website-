// One full-width section of the page. `tr` names how it arrives and leaves as you scroll ("fade" or "grow", see Motion.jsx).
// #links point at the empty anchor in front, which never moves, rather than at the section, which does.
export default function Panel({ id, tr, className = "", children, ...rest }) {
  return (
    <>
      <div id={id} className="an" aria-hidden="true" />
      <section className={`sk ${className}`} data-tr={tr} {...rest}>{children}</section>
    </>
  );
}
