import { useEffect, useMemo, useRef, useState } from "react";
import config from "../config.js";
import Envelope from "./Envelope.jsx";
import Reveal from "./Reveal.jsx";
import { PetalShower } from "./Petals.jsx";
import { Sprig, HeartLine } from "./Floral.jsx";

const reduceMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const STEP = 0.85; // seconds between paragraphs appearing

// a softly irregular (deckled) paper edge
const DECKLE = (() => {
  const pts = [];
  const n = 60;
  // gentle, smooth wobble (a few px) rather than sharp teeth
  const w = (i, k) => (1 + Math.sin(i * 0.9 + k) * 0.6 + Math.sin(i * 2.3 + k * 2) * 0.4) * 1.4;
  const px = (v) => `${v.toFixed(2)}px`;
  for (let i = 0; i <= n; i++) pts.push(`${(i / n) * 100}% ${px(w(i, 1))}`);
  for (let i = 0; i <= n; i++) pts.push(`calc(100% - ${px(w(i, 2))}) ${(i / n) * 100}%`);
  for (let i = n; i >= 0; i--) pts.push(`${(i / n) * 100}% calc(100% - ${px(w(i, 3))})`);
  for (let i = n; i >= 0; i--) pts.push(`${px(w(i, 4))} ${(i / n) * 100}%`);
  return `polygon(${pts.join(", ")})`;
})();

export default function FinalLetter() {
  const s = config.letterSection;
  const [stage, setStage] = useState("sealed"); // sealed → opening → open → closing → sealed
  const [finale, setFinale] = useState(false);
  const paperRef = useRef(null);
  const timers = useRef([]);

  const paragraphs = useMemo(
    () => config.letter.split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean),
    []
  );

  const later = (fn, ms) => timers.current.push(setTimeout(fn, ms));
  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  const open = () => {
    if (stage !== "sealed") return;
    const fast = reduceMotion();
    setStage("opening");
    later(() => {
      setStage("open");
      later(() => paperRef.current?.scrollIntoView({ behavior: fast ? "auto" : "smooth", block: "start" }), 120);
      // the finale plays once the signature has been written
      later(() => setFinale(true), fast ? 50 : (1.4 + paragraphs.length * STEP + 1.6) * 1000);
    }, fast ? 50 : 2900);
  };

  const close = () => {
    setFinale(false);
    setStage("closing");
    later(() => {
      setStage("sealed");
      document.getElementById("letter")?.scrollIntoView({ behavior: "smooth" });
    }, reduceMotion() ? 50 : 1000);
  };

  const showPaper = stage === "open" || stage === "closing";

  return (
    <section id="letter" className={`letter-section letter-section--${stage} ${finale ? "has-finale" : ""}`}>
      <div className="candle-dust" aria-hidden="true">
        {Array.from({ length: 16 }, (_, i) => <span key={i} />)}
      </div>

      <div className="letter-inner">
        {!showPaper ? (
          <Reveal className="letter-stage">
            <p className="letter-intro">{s.intro}</p>
            <div className="letter-envelope">
              <div className="letter-envelope__glow" aria-hidden="true" />
              <button className="envelope-hit" onClick={open} disabled={stage !== "sealed"} aria-label={s.button} tabIndex={-1}>
                <Envelope open={stage === "opening"} glow className="envelope--large">
                  <span className="envelope__note">{config.recipientName}</span>
                </Envelope>
              </button>
            </div>
            <button className="btn btn--ivory" onClick={open} disabled={stage !== "sealed"}>
              {s.button}
            </button>
          </Reveal>
        ) : (
          <div className={`paper-wrap ${stage === "closing" ? "is-closing" : ""}`} ref={paperRef}>
            <article className="paper" style={{ clipPath: DECKLE }}>
              <Sprig className="paper__sprig paper__sprig--tl" />
              <Sprig className="paper__sprig paper__sprig--br" />
              {s.heading && <p className="paper__heading">{s.heading}</p>}
              <div className="paper__body">
                {paragraphs.map((p, i) => (
                  <p key={i} className={`paper__p ${i === 0 ? "paper__greeting" : ""}`} style={{ animationDelay: `${1.2 + i * STEP}s` }}>
                    {p}
                  </p>
                ))}
                <p className="paper__signature" style={{ animationDelay: `${1.4 + paragraphs.length * STEP}s` }}>
                  {config.signature}
                </p>
              </div>
            </article>
          </div>
        )}

        {finale && stage === "open" && (
          <div className="finale">
            <PetalShower />
            <svg className="finale__heart" viewBox="0 0 24 24" aria-hidden="true">
              <path pathLength="1" d="M12 20.2s-7.2-4.5-7.2-9.8C4.8 7.6 6.8 5.8 9 5.8c1.4 0 2.4.7 3 1.6.6-.9 1.6-1.6 3-1.6 2.2 0 4.2 1.8 4.2 4.6 0 5.3-7.2 9.8-7.2 9.8z" />
            </svg>
            {s.afterword && <p className="finale__line">{s.afterword}</p>}
            <button className="btn btn--ghost-light" onClick={close}>{s.closeButton}</button>
          </div>
        )}
      </div>
    </section>
  );
}
