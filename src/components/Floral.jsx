/* Delicate hand-drawn botanical line art, all inline SVG (no image files). */

const LEAF = "M0 0 C 3 -4.6, 9.5 -4.6, 13 0 C 9.5 3.8, 3 3.8, 0 0 Z";

function Leaf({ x, y, r, s = 1 }) {
  return <path className="fl-leaf" d={LEAF} transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} />;
}

function Blossom({ x, y, s = 1 }) {
  return (
    <g className="fl-bloom" transform={`translate(${x} ${y}) scale(${s})`}>
      {[0, 72, 144, 216, 288].map((a) => (
        <ellipse key={a} cx="0" cy="-3.3" rx="2.3" ry="3.4" transform={`rotate(${a})`} />
      ))}
      <circle className="fl-bloom__heart" r="1.25" />
    </g>
  );
}

function Bud({ x, y, r = 0, s = 1 }) {
  return (
    <g className="fl-bloom" transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
      <path d="M0 0 C -2.6 -2.5, -2.2 -6.5, 0 -8 C 2.2 -6.5, 2.6 -2.5, 0 0 Z" />
    </g>
  );
}

/** A diagonal sprig: stem, leaves, a few blossoms. */
export function Sprig({ className = "", style }) {
  return (
    <svg className={`floral sprig ${className}`} style={style} viewBox="0 0 140 72" aria-hidden="true">
      <path className="fl-stem" d="M4 66 C 34 58, 62 42, 88 28 S 124 10, 134 7" />
      <path className="fl-stem" d="M58 44 C 60 33, 67 24, 78 18" />
      <path className="fl-stem" d="M98 22 C 104 14, 108 10, 116 4" />
      <Leaf x={16} y={61} r={-115} />
      <Leaf x={20} y={60} r={-8} s={0.9} />
      <Leaf x={38} y={53} r={-120} s={1.1} />
      <Leaf x={43} y={51} r={-5} />
      <Leaf x={63} y={33} r={-150} s={0.8} />
      <Leaf x={70} y={37} r={-20} s={0.95} />
      <Leaf x={92} y={26} r={-110} s={0.9} />
      <Leaf x={104} y={20} r={10} s={0.85} />
      <Leaf x={120} y={11} r={-95} s={0.75} />
      <Blossom x={79} y={17} s={1.05} />
      <Blossom x={134} y={7} s={0.9} />
      <Bud x={116} y={4} r={30} s={0.9} />
      <Bud x={52} y={47} r={-40} s={0.8} />
    </svg>
  );
}

/** A horizontal vine used for dividers. */
export function Vine({ className = "", flip = false }) {
  return (
    <svg className={`floral vine ${className}`} viewBox="0 0 90 20" aria-hidden="true" style={flip ? { transform: "scaleX(-1)" } : undefined}>
      <path className="fl-stem" d="M2 11 C 22 5, 40 16, 60 10 S 82 8, 88 10" />
      <Leaf x={14} y={8.5} r={-140} s={0.6} />
      <Leaf x={26} y={10} r={30} s={0.6} />
      <Leaf x={42} y={12.5} r={-150} s={0.65} />
      <Leaf x={54} y={11} r={25} s={0.6} />
      <Leaf x={70} y={8.5} r={-160} s={0.55} />
      <Bud x={88} y={10} r={90} s={0.55} />
    </svg>
  );
}

/** Vine · heart · vine. */
export function Divider({ className = "" }) {
  return (
    <div className={`divider ${className}`} aria-hidden="true">
      <Vine flip />
      <HeartLine className="divider__heart" />
      <Vine />
    </div>
  );
}

/** A thin, elegant outline heart (not a cartoon heart). */
export function HeartLine({ className = "", filled = false }) {
  return (
    <svg className={`heart-line ${filled ? "is-filled" : ""} ${className}`} viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 20.2s-7.2-4.5-7.2-9.8C4.8 7.6 6.8 5.8 9 5.8c1.4 0 2.4.7 3 1.6.6-.9 1.6-1.6 3-1.6 2.2 0 4.2 1.8 4.2 4.6 0 5.3-7.2 9.8-7.2 9.8z" />
    </svg>
  );
}

/** A wreath of leaves, used around the anniversary counter. */
export function Wreath({ className = "" }) {
  const leaves = [];
  const R = 86;
  for (let a = -78; a <= 258; a += 13) {
    const rad = (a * Math.PI) / 180;
    const x = R * Math.cos(rad);
    const y = R * Math.sin(rad);
    leaves.push(<Leaf key={`o${a}`} x={x} y={y} r={a + 90 - 38} s={0.95} />);
    leaves.push(<Leaf key={`i${a}`} x={x} y={y} r={a + 90 + 212} s={0.75} />);
  }
  const blooms = [-60, 10, 80, 150, 220].map((a) => {
    const rad = (a * Math.PI) / 180;
    return <Blossom key={a} x={R * Math.cos(rad)} y={R * Math.sin(rad)} s={1.05} />;
  });
  return (
    <svg className={`floral wreath ${className}`} viewBox="-110 -110 220 220" aria-hidden="true">
      <circle className="fl-stem" r={R} />
      {leaves}
      {blooms}
    </svg>
  );
}

/** A pressed, dried flower for the scrapbook page. */
export function PressedFlower({ className = "" }) {
  return (
    <svg className={`floral pressed ${className}`} viewBox="0 0 80 150" aria-hidden="true">
      <path className="fl-stem" d="M40 148 C 38 120, 44 90, 40 46" />
      <path className="fl-stem" d="M41 110 C 30 100, 22 96, 14 96" />
      <path className="fl-stem" d="M40 86 C 50 78, 58 76, 66 77" />
      <Leaf x={14} y={96} r={170} s={1.3} />
      <Leaf x={66} y={77} r={10} s={1.3} />
      <Leaf x={40} y={128} r={-130} s={1.1} />
      <Leaf x={41} y={120} r={-40} s={1.0} />
      <Blossom x={40} y={36} s={3.2} />
      <Bud x={14} y={96} r={-80} s={1.2} />
    </svg>
  );
}

/** A single long-stemmed rose in delicate line art. */
export function Rose({ className = "" }) {
  return (
    <svg className={`floral rose ${className}`} viewBox="-30 -34 60 104" aria-hidden="true">
      <path className="fl-stem" d="M0 4 C 2 20, -3 38, 1 68" />
      <Leaf x={0} y={30} r={-150} s={1.35} />
      <Leaf x={1} y={44} r={-20} s={1.2} />
      <path className="rose__sepal" d="M-7 2 C -10 8, -4 7, 0 4 C 4 7, 10 8, 7 2" />
      <path className="rose__petal" d="M-15 -6 C -18 -22, -5 -28, 0 -19 C 5 -28, 18 -22, 15 -6 C 12 6, -12 6, -15 -6 Z" />
      <path className="rose__curl" d="M-15 -6 C -8 -1, -3 -4, 0 -9 M15 -6 C 8 -1, 3 -4, 0 -9" />
      <path className="rose__curl" d="M-6 -11 C -7 -18, 6 -19, 5 -11 C 4 -6, -3 -6, -3 -11 C -3 -14, 2 -14, 2 -11" />
    </svg>
  );
}
