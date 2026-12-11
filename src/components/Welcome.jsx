import { useState } from "react";
import config from "../config.js";
import Envelope from "./Envelope.jsx";
import { Sprig } from "./Floral.jsx";

const reduceMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export default function Welcome({ onEnter }) {
  const { title, subtitle, button, envelopeNote, eyebrow } = config.welcome;
  const [stage, setStage] = useState("idle"); // idle → opening → leaving

  const open = () => {
    if (stage !== "idle") return;
    const fast = reduceMotion();
    setStage("opening");
    setTimeout(() => setStage("leaving"), fast ? 50 : 2500);
    setTimeout(onEnter, fast ? 100 : 3500);
  };

  return (
    <div className={`welcome welcome--${stage}`}>
      <Sprig className="welcome__sprig welcome__sprig--tl" />
      <Sprig className="welcome__sprig welcome__sprig--br" />
      <div className="welcome__inner">
        <p className="eyebrow welcome__eyebrow">{eyebrow}</p>
        <h1 className="welcome__title">{renderTitle(title)}</h1>
        <p className="welcome__subtitle">{subtitle}</p>

        <div className="welcome__envelope">
          <button className="envelope-hit" onClick={open} disabled={stage !== "idle"} aria-label={button} tabIndex={-1}>
            <Envelope open={stage !== "idle"} glow>
              <span className="envelope__note">{envelopeNote}</span>
            </Envelope>
          </button>
        </div>

        <button className="btn btn--primary" onClick={open} disabled={stage !== "idle"}>
          {button}
        </button>
      </div>
      <div className="welcome__veil" aria-hidden="true" />
    </div>
  );
}

/** Puts the last word of the title in a flowing script face. */
export function renderTitle(title) {
  const words = title.trim().split(" ");
  const last = words.pop();
  return (
    <>
      {words.join(" ")} <span className="script">{last}</span>
    </>
  );
}
