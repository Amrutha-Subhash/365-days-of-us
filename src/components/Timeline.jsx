import { useEffect, useRef } from "react";
import config from "../config.js";
import SectionHeader from "./SectionHeader.jsx";
import Reveal from "./Reveal.jsx";
import Photo from "./Photo.jsx";
import { HeartLine, Sprig, Rose } from "./Floral.jsx";
import { HiddenHeart } from "./Secrets.jsx";
import useReveal from "../hooks/useReveal.js";

// friendship first, then the relationship (entries without a chapter go under "us")
const CHAPTERS = [
  ["friendship", "friendshipTitle", "friendshipNote"],
  ["us", "usTitle", "usNote"],
];

function Entry({ m, i }) {
  const [ref, seen] = useReveal(0.35);
  return (
    <li ref={ref} className={`entry ${i % 2 ? "entry--alt" : ""} ${seen ? "is-visible" : ""} ${m.photo ? "has-photo" : ""}`}>
      <span className="entry__marker" aria-hidden="true">
        <HeartLine filled={seen} />
      </span>
      <div className="entry__text">
        <p className="entry__date">{m.date}</p>
        <h3 className="entry__title">{m.title}</h3>
        <p className="entry__desc">{m.description}</p>
      </div>
      {m.photo && (
        <figure className="entry__photo polaroid" style={{ "--rot": `${i % 2 ? 3 : -2.5}deg` }}>
          <span className="photo-corner photo-corner--tl" />
          <span className="photo-corner photo-corner--br" />
          <Photo src={m.photo} alt={m.title} index={i} />
        </figure>
      )}
    </li>
  );
}

export default function Timeline() {
  const s = config.timelineSection;
  const listRef = useRef(null);

  // the thread in the margin "fills" with ink as you read down
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const el = listRef.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, (window.innerHeight * 0.6 - r.top) / r.height));
      el.style.setProperty("--progress", p.toFixed(4));
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section id="story" className="section timeline-section">
      <SectionHeader {...s} />

      <Reveal page className="diary">
        <span className="diary__ribbon" aria-hidden="true" />
        <Sprig className="diary__sprig" />
        <header className="diary__head">
          <p className="diary__dear">{s.diaryHeading}</p>
          {s.diarySubheading && <p className="diary__sub">{s.diarySubheading}</p>}
        </header>

        <ol className="diary__entries" ref={listRef}>
          {CHAPTERS.map(([key, title, note]) => {
            const entries = config.timeline
              .map((m, i) => ({ m, i }))
              .filter(({ m }) => (m.chapter || "us") === key);
            if (!entries.length) return null;
            return [
              <li key={`ch-${key}`} className="diary__chapter">
                <span className="diary__chapter-title">{s[title]}</span>
                {key === "us" && <Rose className="diary__rose" />}
                {s[note] && <span className="diary__chapter-note">{s[note]}</span>}
              </li>,
              ...entries.map(({ m, i }) => <Entry key={i} m={m} i={i} />),
            ];
          })}
        </ol>

        <p className="diary__ending">
          {s.ending}
          <HiddenHeart index={1} />
        </p>
      </Reveal>
    </section>
  );
}
