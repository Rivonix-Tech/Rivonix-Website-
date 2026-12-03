export default function Brand({ size = 38 }) {
  return (
    <a href="#top" className="brand" aria-label="Rivonix home">
      <img src="/assets/logo-mark.svg" alt="" width={size} height={size} />
      <span>RIVONI<b>X</b></span>
    </a>
  );
}
