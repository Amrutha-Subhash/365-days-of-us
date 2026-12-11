import config from "../config.js";
import { renderTitle } from "./Welcome.jsx";
import SecretStar from "./SecretStar.jsx";
import Counter from "./Counter.jsx";
import { Sprig, HeartLine } from "./Floral.jsx";
import { HiddenHeart } from "./Secrets.jsx";

export default function Hero() {
  const h = config.hero;

  return (
    <header id="home" className="hero">
      <SecretStar />
      <Sprig className="hero__sprig hero__sprig--l" />
      <Sprig className="hero__sprig hero__sprig--r" />

      <div className="hero__inner">
        <p className="eyebrow">
          {h.eyebrow} <span className="hand">{config.recipientName}</span>
        </p>
        <h1 className="hero__title">{renderTitle(h.title)}</h1>
        <p className="hero__line">{h.line}</p>

        <div className="hero__counter-wrap">
          <Counter />
          {h.note && (
            <p className="hero__note">
              {h.note}
              <svg className="hero__note-arrow" viewBox="0 0 60 40" aria-hidden="true">
                <path d="M4 4 C 18 6, 34 16, 46 32 M46 32 L 37 30 M46 32 L 46 23" />
              </svg>
            </p>
          )}
        </div>

        <div className="distance" aria-label={`From ${config.places.mine} to ${config.places.yours}`}>
          <span className="distance__place">{config.places.mine}</span>
          <span className="distance__line">
            <HeartLine className="distance__heart" filled />
          </span>
          <span className="distance__place">{config.places.yours}</span>
        </div>

        <a href="#story" className="scroll-cue">
          <span>{h.scrollCue}</span>
          <span className="scroll-cue__arrow" aria-hidden="true">↓</span>
        </a>
      </div>
      <HiddenHeart index={0} className="hero__hidden" />
    </header>
  );
}
