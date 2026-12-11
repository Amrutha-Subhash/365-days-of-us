import { useId } from "react";

/* A realistic wax seal (irregular edge, embossed ring + heart) that can crack in two. */

// irregular wax edge, generated once
const EDGE = (() => {
  const pts = [];
  const n = 44;
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2;
    const r = 45 + Math.sin(a * 5) * 1.6 + Math.sin(a * 11 + 1) * 1.1 + Math.cos(a * 3 + 2) * 1.2;
    pts.push(`${(50 + r * Math.cos(a)).toFixed(2)} ${(50 + r * Math.sin(a)).toFixed(2)}`);
  }
  return `M${pts.join(" L")} Z`;
})();

const HEART = "M50 66 C 50 66, 33 56, 33 45 C 33 39, 37.5 35.5, 42 35.5 C 45.5 35.5, 48.5 37.5, 50 40 C 51.5 37.5, 54.5 35.5, 58 35.5 C 62.5 35.5, 67 39, 67 45 C 67 56, 50 66, 50 66 Z";

function SealArt({ id }) {
  return (
    <svg viewBox="0 0 100 100">
      <defs>
        <radialGradient id={`wax-${id}`} cx="38%" cy="32%" r="75%">
          <stop offset="0" stopColor="#f0664c" />
          <stop offset="0.45" stopColor="#b0321d" />
          <stop offset="1" stopColor="#5a140a" />
        </radialGradient>
        <radialGradient id={`waxin-${id}`} cx="60%" cy="65%" r="70%">
          <stop offset="0" stopColor="#a52c19" />
          <stop offset="1" stopColor="#8a2414" />
        </radialGradient>
      </defs>
      <path d={EDGE} fill={`url(#wax-${id})`} />
      <circle cx="50" cy="50" r="31" fill={`url(#waxin-${id})`} />
      <circle cx="50" cy="50" r="31" fill="none" stroke="#3e0d06" strokeOpacity=".55" strokeWidth="1.6" />
      <circle cx="50.6" cy="50.8" r="31" fill="none" stroke="#f59a80" strokeOpacity=".35" strokeWidth=".8" />
      <circle cx="50" cy="50" r="26" fill="none" stroke="#f59a80" strokeOpacity=".22" strokeWidth=".6" strokeDasharray="1.5 2.2" />
      <path d={HEART} fill="#5a150b" fillOpacity=".55" transform="translate(.6 .8)" />
      <path d={HEART} fill="#c73a22" />
      <path d={HEART} fill="none" stroke="#ffc0ab" strokeOpacity=".45" strokeWidth=".8" />
      <ellipse cx="36" cy="30" rx="9" ry="4.5" fill="#fff" fillOpacity=".14" transform="rotate(-35 36 30)" />
    </svg>
  );
}

export default function WaxSeal({ broken = false, className = "" }) {
  const id = useId().replace(/:/g, "");
  return (
    <div className={`wax-seal ${broken ? "is-broken" : ""} ${className}`} aria-hidden="true">
      <div className="wax-seal__half wax-seal__half--l"><SealArt id={`${id}l`} /></div>
      <div className="wax-seal__half wax-seal__half--r"><SealArt id={`${id}r`} /></div>
    </div>
  );
}
