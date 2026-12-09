// One full-width sheet of the page. Sheets pin to the screen while the next one slides over them (see Motion.jsx),
// so #links point at the empty anchor in front instead: a browser cannot scroll back to an element that is pinned.
export default function Panel({ id, className = "", children, ...rest }) {
  return (
    <>
      <div id={id} className="an" aria-hidden="true" />
      <section className={`sk ${className}`} {...rest}>{children}</section>
    </>
  );
}
