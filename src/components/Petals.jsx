import { useMemo } from "react";

/** A few soft petals drifting down, and tiny stars twinkling. Fixed background layer. */
export default function Petals() {
  const petals = useMemo(
    () =>
      // Many more petals: a few big soft ones up close, lots of small ones further away.
      Array.from({ length: 36 }, (_, i) => {
        const near = i % 6 === 0;
        return {
          left: (i * 29 + 5) % 100,
          size: near ? 18 + ((i * 5) % 8) : 7 + ((i * 7) % 10),
          duration: near ? 18 + ((i * 3) % 8) : 22 + ((i * 7) % 18),
          delay: -((i * 3.7) % 40),
          sway: (i % 2 ? 1 : -1) * (30 + ((i * 13) % 60)),
          tint: i % 5,
          op: near ? 0.42 : 0.5 + ((i * 7) % 4) * 0.08,
          blur: near ? 1.2 : 0,
        };
      }),
    []
  );
  const stars = useMemo(
    () =>
      Array.from({ length: 12 }, (_, i) => ({
        left: (i * 41 + 11) % 100,
        top: (i * 23 + 7) % 100,
        delay: -((i * 1.7) % 6),
        size: 5 + (i % 4) * 2,
      })),
    []
  );

  return (
    <div className="ambient" aria-hidden="true">
      {[0, 1, 2, 3, 4, 5].map((i) => <span key={`g${i}`} className={`ambient__glow ambient__glow--${i}`} />)}
      {stars.map((s, i) => (
        <span key={`s${i}`} className="ambient__star" style={{ left: `${s.left}%`, top: `${s.top}%`, fontSize: `${s.size}px`, animationDelay: `${s.delay}s` }}>
          ✦
        </span>
      ))}
      {petals.map((p, i) => (
        <span
          key={i}
          className={`petal petal--${p.tint}`}
          style={{
            left: `${p.left}%`,
            width: `${p.size}px`,
            height: `${p.size * 0.78}px`,
            animationDuration: `${p.duration}s`,
            animationDelay: `${p.delay}s`,
            "--sway": `${p.sway}px`,
            "--op": p.op,
            filter: p.blur ? `blur(${p.blur}px)` : undefined,
          }}
        />
      ))}
    </div>
  );
}

/** A one-time shower of petals (used for the finale after the letter). */
export function PetalShower({ count = 28 }) {
  const petals = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        left: (i * 37 + 3) % 100,
        size: 10 + ((i * 7) % 10),
        duration: 5 + ((i * 3) % 5),
        delay: (i % 9) * 0.35,
        sway: (i % 2 ? 1 : -1) * (40 + ((i * 17) % 70)),
        tint: i % 3,
      })),
    [count]
  );
  return (
    <div className="petal-shower" aria-hidden="true">
      {petals.map((p, i) => (
        <span
          key={i}
          className={`petal petal--${p.tint}`}
          style={{
            left: `${p.left}%`,
            width: `${p.size}px`,
            height: `${p.size * 0.78}px`,
            animationDuration: `${p.duration}s`,
            animationDelay: `${p.delay}s`,
            "--sway": `${p.sway}px`,
          }}
        />
      ))}
    </div>
  );
}
