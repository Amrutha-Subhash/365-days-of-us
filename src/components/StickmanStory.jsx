import { useCallback, useEffect, useRef, useState } from "react";
import config from "../config.js";
import SectionHeader from "./SectionHeader.jsx";
import Reveal from "./Reveal.jsx";

/* ───────────────────────────────────────────────────────────────
   A little stickman film: friends → us → (someday) our family.
   One SVG stage (800 × 440). Each scene only describes *where things
   are*; CSS transitions do the moving.
   ─────────────────────────────────────────────────────────────── */

const G = 372; // ground line

const SCENES = [
  { key: "talk", ms: 4200, sky: "day", him: [150, "phone"], her: [650, "phone"], on: ["phones", "bubbles", "labels"] },
  { key: "talks", ms: 4200, sky: "dusk", him: [150, "phone"], her: [650, "phone"], on: ["phones", "bubbles", "labels"] },
  { key: "years", ms: 5600, sky: "day", him: [150, "phone"], her: [650, "phone"], on: ["phones", "bubbles", "calendar"] },
  { key: "special", ms: 4200, sky: "dusk", him: [175, "phone"], her: [625, "phone"], on: ["phones", "bubbles", "special"] },
  { key: "us", ms: 4800, sky: "night", him: [175, "phone"], her: [625, "phone"], on: ["phones", "moon", "clock", "bigheart"] },
  { key: "meet", ms: 5200, sky: "day", him: [378, "hug"], her: [422, "hug"], walk: true, on: ["hugheart"] },
  { key: "year", ms: 4400, sky: "day", him: [368, "hold"], her: [432, "hold"], on: ["cake"] },
  { key: "home", ms: 4800, sky: "dusk", him: [468, "hold"], her: [532, "hold"], walk: true, on: ["house"] },
  { key: "cat", ms: 4200, sky: "dusk", him: [468, "stand"], her: [532, "stand"], on: ["house", "cat"], cat: [432, G] },
  { key: "dog", ms: 4200, sky: "dusk", him: [468, "stand"], her: [532, "stand"], on: ["house", "cat", "dog"], cat: [432, G], dog: [575, G] },
  { key: "sit", ms: 4600, sky: "evening", him: [480, "sit"], her: [524, "sit"], on: ["house", "bench", "cat", "dog"], cat: [452, G - 30], dog: [582, G] },
  { key: "portrait", ms: 0, sky: "evening", him: [480, "sit"], her: [524, "sit"], on: ["house", "bench", "cat", "dog", "frame"], cat: [452, G - 30], dog: [582, G] },
];

const CAT_HIDDEN = [-70, G];
const DOG_HIDDEN = [678, G];

const HEART = "M0 6 C 0 6, -9 0.5, -9 -5 C -9 -8.5, -6.5 -10.5, -4 -10.5 C -2 -10.5, -0.6 -9.3, 0 -8 C 0.6 -9.3, 2 -10.5, 4 -10.5 C 6.5 -10.5, 9 -8.5, 9 -5 C 9 0.5, 0 6, 0 6 Z";

/* arms per pose, drawn facing right; shoulder at (0,-58) */
const ARMS = {
  stand: ["M0 -58 L -9 -38", "M0 -58 L 9 -38"],
  phone: ["M0 -58 L -9 -38", "M0 -58 L 11 -47 L 10 -62"],
  hug: ["M0 -58 L 14 -56 L 22 -50", "M0 -58 L 12 -52 L 22 -46"],
  hold: ["M0 -58 L -9 -38", "M0 -58 L 18 -46 L 32 -40"],
  sit: ["M0 -58 L 8 -44 L 18 -36", "M0 -58 L -4 -44 L 6 -36"],
};

function Stick({ who, x, pose, walking, flip, label }) {
  const her = who === "her";
  const sitting = pose === "sit";
  return (
    <g className={`stick stick--${who} ${walking ? "is-walking" : ""}`} style={{ transform: `translate(${x}px, ${G}px)` }}>
      <g transform={flip ? "scale(-1 1)" : undefined}>
        {/* legs */}
        {sitting ? (
          <>
            <path className="stick__line" d="M0 -30 L 17 -30 L 17 0" />
            <path className="stick__line" d="M0 -30 L 14 -29 L 13 0" />
          </>
        ) : (
          <>
            <line className="stick__line stick__leg stick__leg--a" x1="0" y1="-30" x2="0" y2="0" />
            <line className="stick__line stick__leg stick__leg--b" x1="0" y1="-30" x2="0" y2="0" />
          </>
        )}
        {/* body */}
        <line className="stick__line" x1="0" y1="-67" x2="0" y2="-30" />
        {her && <path className="stick__dress" d="M0 -48 L -10 -28 L 10 -28 Z" />}
        {/* arms */}
        {(ARMS[pose] || ARMS.stand).map((d, i) => <path key={i} className="stick__line" d={d} />)}
        {pose === "phone" && <rect className="stick__phone" x="6" y="-73" width="8" height="12" rx="1.5" />}
        {/* head + hair */}
        <circle className="stick__head" cx="0" cy="-78" r="11" />
        {her ? (
          <path className="stick__hair" d="M-11 -80 C -12 -92, 10 -95, 12 -82 M-11 -80 C -14 -66, -12 -60, -6 -56 M11 -79 C 13 -68, 11 -62, 7 -58" />
        ) : (
          <path className="stick__hair" d="M-11 -81 C -10 -92, 9 -93, 11 -82" />
        )}
        <circle className="stick__eye" cx="5" cy="-80" r="1.2" />
        <path className="stick__smile" d="M3 -73 Q 6 -71 8.5 -74" />
      </g>
      {label && <text className="stick__label" x="0" y="24" textAnchor="middle">{label}</text>}
    </g>
  );
}

function Cat({ pos, on, walking, label }) {
  return (
    <g className={`pet pet--cat ${on ? "is-on" : ""} ${walking ? "is-walking" : ""}`} style={{ transform: `translate(${pos[0]}px, ${pos[1]}px)` }}>
      <path className="pet__tail" d="M-13 -11 C -24 -14, -24 -28, -17 -30" />
      <line className="pet__leg" x1="-8" y1="-6" x2="-8" y2="0" />
      <line className="pet__leg" x1="7" y1="-6" x2="7" y2="0" />
      <ellipse className="pet__body" cx="0" cy="-11" rx="14" ry="7.5" />
      <path className="pet__body" d="M9 -21 L 10 -30 L 14 -24 L 18 -30 L 20 -21 Z" />
      <circle className="pet__body" cx="15" cy="-18" r="6.5" />
      <circle className="pet__eye" cx="17.5" cy="-19" r="1" />
      {label && <text className="pet__label" x="-24" y="-4" textAnchor="end">{label}</text>}
    </g>
  );
}

function Dog({ pos, on, walking, label }) {
  return (
    <g className={`pet pet--dog ${on ? "is-on" : ""} ${walking ? "is-walking" : ""}`} style={{ transform: `translate(${pos[0]}px, ${pos[1]}px)` }}>
      <g transform="scale(-1 1)">
        <path className="pet__tail pet__tail--wag" d="M-15 -18 C -22 -22, -24 -30, -20 -34" />
        <line className="pet__leg" x1="-10" y1="-10" x2="-10" y2="0" />
        <line className="pet__leg" x1="-4" y1="-10" x2="-4" y2="0" />
        <line className="pet__leg" x1="7" y1="-10" x2="7" y2="0" />
        <line className="pet__leg" x1="12" y1="-10" x2="12" y2="0" />
        <ellipse className="pet__body" cx="0" cy="-16" rx="16" ry="8.5" />
        <circle className="pet__body" cx="17" cy="-27" r="8" />
        <ellipse className="pet__body" cx="24" cy="-24" rx="5" ry="3.6" />
        <ellipse className="pet__ear" cx="12.5" cy="-25" rx="3.4" ry="6.5" transform="rotate(15 12.5 -25)" />
        <circle className="pet__eye" cx="19" cy="-29" r="1.1" />
        <circle className="pet__eye" cx="28.5" cy="-24.5" r="1.4" />
      </g>
      {label && <text className="pet__label" x="-6" y="-44" textAnchor="middle">{label}</text>}
    </g>
  );
}

export default function StickmanStory() {
  const st = config.story;
  const [idx, setIdx] = useState(-1); // -1 = not started yet
  const [walking, setWalking] = useState(false);
  const [petWalk, setPetWalk] = useState(false);
  const [resetting, setResetting] = useState(false);
  const stageRef = useRef(null);
  const started = useRef(false);

  const play = useCallback(() => {
    started.current = true;
    // jump back to the first scene without everyone sliding across the stage
    setResetting(true);
    setIdx(0);
    requestAnimationFrame(() => requestAnimationFrame(() => setResetting(false)));
  }, []);

  // start the film the first time it comes into view
  useEffect(() => {
    const el = stageRef.current;
    if (!el || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting && !started.current) {
          play();
          io.disconnect();
        }
      },
      { threshold: 0.55 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [play]);

  // advance scenes
  useEffect(() => {
    if (idx < 0) return;
    const scene = SCENES[idx];
    const timers = [];
    setWalking(Boolean(scene.walk));
    if (scene.walk) timers.push(setTimeout(() => setWalking(false), 2700));
    const petArrives = scene.key === "cat" || scene.key === "dog";
    setPetWalk(petArrives);
    if (petArrives) timers.push(setTimeout(() => setPetWalk(false), 2400));
    if (scene.ms && idx < SCENES.length - 1) timers.push(setTimeout(() => setIdx(idx + 1), scene.ms));
    return () => timers.forEach(clearTimeout);
  }, [idx]);

  const scene = SCENES[Math.max(0, idx)];
  const on = (k) => idx >= 0 && scene.on.includes(k);
  const isFinal = idx === SCENES.length - 1;
  const caption = idx >= 0 && !isFinal ? st.captions[scene.key] : "";

  return (
    <section id="film" className="section story-section">
      <SectionHeader eyebrow={st.eyebrow} title={st.title} intro={st.intro} watermark={st.watermark} />

      <Reveal page className="film">
        <div ref={stageRef} className={`film__stage sky-${idx >= 0 ? scene.sky : "day"} ${isFinal ? "is-portrait" : ""} ${resetting ? "is-resetting" : ""}`}>
          <div className="film__sky film__sky--day" />
          <div className="film__sky film__sky--dusk" />
          <div className="film__sky film__sky--night" />
          <div className="film__sky film__sky--evening" />

          <svg className="film__svg" viewBox="0 0 800 440" role="img" aria-label={caption || st.finale.join(" ")}>
            <g className="film__world">
              {/* night sky details */}
              <g className={`film__moon ${on("moon") ? "is-on" : ""}`}>
                <circle cx="690" cy="78" r="26" className="moon" />
                <circle cx="702" cy="70" r="24" className="moon-cut" />
                {[[90, 60], [180, 110], [300, 50], [520, 90], [600, 40], [760, 150], [420, 120]].map(([x, y], i) => (
                  <text key={i} x={x} y={y} className="film__star" style={{ animationDelay: `${-i * 0.7}s` }}>✦</text>
                ))}
              </g>

              {/* ground */}
              <path className="film__ground" d={`M0 ${G} C 200 ${G - 8}, 600 ${G + 8}, 800 ${G - 2} L 800 440 L 0 440 Z`} />

              {/* the cozy home */}
              <g className={`film__house ${on("house") ? "is-on" : ""}`}>
                <rect x="725" y="214" width="15" height="40" className="house__chimney" />
                <g className="house__smoke">
                  <circle cx="732" cy="204" r="5" /><circle cx="738" cy="190" r="6.5" /><circle cx="730" cy="174" r="8" />
                </g>
                <rect x="612" y="272" width="138" height={G - 272} className="house__wall" />
                <path d="M596 276 L 681 206 L 766 276 Z" className="house__roof" />
                <rect x="626" y="292" width="30" height="26" rx="2" className="house__window" />
                <rect x="706" y="292" width="30" height="26" rx="2" className="house__window" />
                <path d="M641 292 V 318 M626 305 H 656 M721 292 V 318 M706 305 H 736" className="house__frame" />
                <rect x="668" y={G - 52} width="26" height="52" rx="12" className="house__door" />
                <circle cx="688" cy={G - 26} r="1.8" className="house__knob" />
                <path d="M681 238 m0 4 c0 0 -6 -3.6 -6 -7.4 c0 -2.4 1.7 -3.8 3.4 -3.8 c1.2 0 2.1 .7 2.6 1.5 c.5 -.8 1.4 -1.5 2.6 -1.5 c1.7 0 3.4 1.4 3.4 3.8 c0 3.8 -6 7.4 -6 7.4 z" className="house__heart" />
              </g>

              {/* bench */}
              <g className={`film__bench ${on("bench") ? "is-on" : ""}`}>
                <rect x="436" y={G - 32} width="128" height="6" rx="2" />
                <rect x="436" y={G - 62} width="128" height="5" rx="2" />
                <rect x="446" y={G - 62} width="4" height="62" />
                <rect x="550" y={G - 62} width="4" height="62" />
              </g>

              {/* messages flying between two phones */}
              <g className={`film__bubbles ${on("bubbles") ? "is-on" : ""} ${scene.key === "special" ? "is-special" : ""}`}>
                <g className="bubble bubble--right">
                  <rect x="-15" y="-10" width="30" height="20" rx="8" /><circle cx="-6" cy="0" r="1.8" /><circle cx="0" cy="0" r="1.8" /><circle cx="6" cy="0" r="1.8" />
                </g>
                <g className="bubble bubble--left">
                  <rect x="-15" y="-10" width="30" height="20" rx="8" /><circle cx="-6" cy="0" r="1.8" /><circle cx="0" cy="0" r="1.8" /><circle cx="6" cy="0" r="1.8" />
                </g>
                <g className="bubble bubble--right bubble--late">
                  <rect x="-15" y="-10" width="30" height="20" rx="8" /><circle cx="-6" cy="0" r="1.8" /><circle cx="0" cy="0" r="1.8" /><circle cx="6" cy="0" r="1.8" />
                </g>
              </g>

              {/* four years of friendship */}
              <g className={`film__calendar ${on("calendar") ? "is-on" : ""}`} transform="translate(400 170)">
                <rect x="-48" y="-40" width="96" height="84" rx="6" className="cal__page" />
                <rect x="-48" y="-40" width="96" height="20" rx="6" className="cal__top" />
                <circle cx="-26" cy="-40" r="3" className="cal__ring" /><circle cx="26" cy="-40" r="3" className="cal__ring" />
                <text y="20" textAnchor="middle" className="cal__year cal__year--1">year 1</text>
                <text y="20" textAnchor="middle" className="cal__year cal__year--2">year 2</text>
                <text y="20" textAnchor="middle" className="cal__year cal__year--3">year 3</text>
                <text y="20" textAnchor="middle" className="cal__year cal__year--4">year 4</text>
              </g>

              {/* it became something more */}
              <g className={`film__special ${on("special") ? "is-on" : ""}`} transform="translate(400 210)">
                <g className="pulse"><path d={HEART} className="heart-fill" transform="scale(2.2)" /></g>
              </g>

              {/* 13.12.2025 · 04:02 */}
              <g className={`film__clock ${on("clock") ? "is-on" : ""}`} transform="translate(400 120)">
                <rect x="-70" y="-34" width="140" height="52" rx="10" className="clock__face" />
                <text y="4" textAnchor="middle" className="clock__time">{st.clockTime}</text>
                <text y="40" textAnchor="middle" className="clock__date">{st.clockDate}</text>
              </g>
              <g className={`film__bigheart ${on("bigheart") ? "is-on" : ""}`} transform="translate(400 250)">
                <g className="pulse"><path d={HEART} className="heart-fill" transform="scale(4)" /></g>
                {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
                  <line key={a} x1="0" y1="-50" x2="0" y2="-62" className="ray" transform={`rotate(${a})`} />
                ))}
              </g>

              {/* little heart above a hug */}
              <g className={`film__hugheart ${on("hugheart") ? "is-on" : ""}`} transform="translate(400 262)">
                <g className="pulse"><path d={HEART} className="heart-fill" transform="scale(1.4)" /></g>
              </g>

              {/* one year */}
              <g className={`film__cake ${on("cake") ? "is-on" : ""}`} transform={`translate(400 ${G})`}>
                <rect x="-20" y="-22" width="40" height="22" rx="3" className="cake__base" />
                <path d="M-20 -16 q 5 5 10 0 q 5 5 10 0 q 5 5 10 0 q 5 5 10 0" className="cake__icing" />
                <rect x="-2" y="-36" width="4" height="14" className="cake__candle" />
                <ellipse cx="0" cy="-41" rx="3" ry="5" className="cake__flame" />
              </g>

              {/* the two of us */}
              <Stick who="him" x={scene.him[0]} pose={idx < 0 ? "phone" : scene.him[1]} walking={walking} label={on("labels") ? st.youLabel : ""} />
              <Stick who="her" x={scene.her[0]} pose={idx < 0 ? "phone" : scene.her[1]} walking={walking} flip label={on("labels") ? st.meLabel : ""} />
              <g className={`film__phoneglow ${on("phones") ? "is-on" : ""}`}>
                <circle cx={scene.him[0] + 10} cy={G - 67} r="12" />
                <circle cx={scene.her[0] - 10} cy={G - 67} r="12" />
              </g>

              {/* someday: a cat and a dog */}
              <Cat pos={on("cat") ? scene.cat : CAT_HIDDEN} on={on("cat")} walking={petWalk && scene.key === "cat"} label={st.catLabel} />
              <Dog pos={on("dog") ? scene.dog : DOG_HIDDEN} on={on("dog")} walking={petWalk && scene.key === "dog"} label={st.dogLabel} />
              {isFinal && (
                <g className="film__family-hearts">
                  <path d={HEART} transform="translate(468 270) scale(1)" className="heart-fill" />
                  <path d={HEART} transform="translate(502 252) scale(1.4)" className="heart-fill" />
                  <path d={HEART} transform="translate(536 270) scale(1)" className="heart-fill" />
                </g>
              )}
            </g>
          </svg>

          {/* the portrait frame */}
          <div className={`film__frame ${on("frame") ? "is-on" : ""}`} aria-hidden="true" />

          {idx < 0 && (
            <button className="film__play btn btn--primary" onClick={play}>{st.play}</button>
          )}
        </div>

        <div className="film__captions" aria-live="polite">
          {caption && <p key={scene.key} className="film__caption">{caption}</p>}
          {isFinal && (
            <div className="film__finale">
              <p className="film__finale-1">{st.finale[0]}</p>
              <p className="film__finale-2">{st.finale[1]}</p>
              <button className="btn btn--ghost film__replay" onClick={play}>{st.replay}</button>
            </div>
          )}
        </div>

        <div className="film__dots" aria-hidden="true">
          {SCENES.map((s, i) => (
            <span key={s.key} className={`${i === idx ? "is-current" : ""} ${i < idx ? "is-past" : ""}`} />
          ))}
        </div>
      </Reveal>
    </section>
  );
}
