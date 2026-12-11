import { useState } from "react";
import asset from "../asset.js";

const TINTS = [
  ["#fbe6dc", "#f2c8b8"],
  ["#f1e6d8", "#e0ccb6"],
  ["#fbe3da", "#ecbcaa"],
  ["#f5ebe0", "#e5d2bf"],
];

/**
 * An <img> that gracefully falls back to a soft painted placeholder
 * when the file doesn't exist yet — so the site looks lovely before
 * real photos are added.
 */
export default function Photo({ src, alt = "", index = 0, className = "", compact = false }) {
  const [failed, setFailed] = useState(false);
  const [shape, setShape] = useState("");

  if (!src || failed) {
    const [a, b] = TINTS[index % TINTS.length];
    return (
      <div
        className={`photo photo--placeholder ${className}`}
        style={{ background: `radial-gradient(circle at 30% 25%, #fff8 0, transparent 45%), linear-gradient(160deg, ${a}, ${b})` }}
        role="img"
        aria-label={alt || "photo placeholder"}
      >
        <span className="photo__heart" aria-hidden="true">♡</span>
        {!compact && <span className="photo__hint">our photo goes here</span>}
        {!compact && src && <span className="photo__file">{src}</span>}
      </div>
    );
  }

  return (
    <img
      className={`photo photo--real ${shape} ${className}`}
      src={asset(src)}
      alt={alt}
      loading="lazy"
      decoding="async"
      onError={() => setFailed(true)}
      onLoad={(e) => {
        const r = e.currentTarget.naturalWidth / e.currentTarget.naturalHeight;
        setShape(r > 1.6 ? "photo--wide" : r > 1.05 ? "photo--landscape" : "");
      }}
    />
  );
}
