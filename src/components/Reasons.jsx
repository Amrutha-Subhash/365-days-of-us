import { useRef, useState } from "react";
import config from "../config.js";
import SectionHeader from "./SectionHeader.jsx";
import Reveal from "./Reveal.jsx";
import { Sprig, HeartLine, Rose } from "./Floral.jsx";

/** A deck of cards. Tap to draw a random reason; never the same one twice in a row. */
export default function Reasons() {
  const s = config.reasonsSection;
  const reasons = config.reasons;
  const [drawn, setDrawn] = useState(null); // { idx, key }
  const bag = useRef([]);

  if (!reasons?.length) return null;

  const draw = () => {
    if (!bag.current.length) {
      // shuffle a fresh bag so every reason appears before any repeats
      bag.current = reasons.map((_, i) => i).sort(() => Math.random() - 0.5);
      if (drawn && bag.current[bag.current.length - 1] === drawn.idx && reasons.length > 1) {
        bag.current.unshift(bag.current.pop());
      }
    }
    const idx = bag.current.pop();
    setDrawn({ idx, key: Date.now() });
  };

  return (
    <section id="reasons" className="section reasons-section">
      <SectionHeader {...s} />

      <Reveal className="deck-of-cards">
        <Rose className="deck-of-cards__rose" />
        <div className="deck-of-cards__stack" aria-hidden="true">
          <span /><span />
        </div>

        <button
          key={drawn ? drawn.key : "closed"}
          className={`reason-card ${drawn ? "is-drawn" : ""}`}
          onClick={draw}
          aria-live="polite"
          aria-label={drawn ? `Reason: ${reasons[drawn.idx]}. Tap for another.` : s.prompt}
        >
          <span className="reason-card__inner">
            <span className="reason-card__face reason-card__face--front">
              <Sprig className="reason-card__sprig" />
              <HeartLine className="reason-card__heart" />
              <span className="reason-card__prompt">{s.prompt}</span>
            </span>
            <span className="reason-card__face reason-card__face--back">
              <span className="reason-card__no">reason no. {drawn ? drawn.idx + 1 : ""}</span>
              <span className="reason-card__text">{drawn ? reasons[drawn.idx] : ""}</span>
              <HeartLine className="reason-card__heart reason-card__heart--small" filled />
            </span>
          </span>
        </button>
      </Reveal>

      {drawn && (
        <div className="reasons-again">
          <button className="btn btn--ghost" onClick={draw}>{s.button}</button>
        </div>
      )}
    </section>
  );
}
