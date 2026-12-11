import { useCallback, useEffect, useState } from "react";
import config from "../config.js";
import SectionHeader from "./SectionHeader.jsx";
import Reveal from "./Reveal.jsx";
import Photo from "./Photo.jsx";
import Modal from "./Modal.jsx";
import { PressedFlower, Sprig } from "./Floral.jsx";
import { HiddenHeart } from "./Secrets.jsx";

const ROTATIONS = [-4, 3, -2, 4.5, -3, 2.5, -4.5, 3.5, -1.5, 4];
const TAPES = ["rose", "stripe", "dots", "plain", "grid"];

/** Interleave photos with little scrapbook extras (note, scribbles, pressed flower). */
function buildCells(photos, scribbles) {
  const cells = [{ type: "note" }];
  photos.forEach((p, i) => {
    cells.push({ type: "photo", p, i });
    if (i === 2 && scribbles[0]) cells.push({ type: "scribble", text: scribbles[0], n: 0 });
    if (i === 4) cells.push({ type: "flower" });
    if (i === 6 && scribbles[1]) cells.push({ type: "scribble", text: scribbles[1], n: 1 });
  });
  return cells;
}

export default function Gallery() {
  const s = config.gallerySection;
  const photos = config.gallery;
  const [openIdx, setOpenIdx] = useState(null);

  const close = useCallback(() => setOpenIdx(null), []);
  const step = useCallback(
    (d) => setOpenIdx((i) => (i === null ? i : (i + d + photos.length) % photos.length)),
    [photos.length]
  );

  useEffect(() => {
    if (openIdx === null) return;
    const onKey = (e) => {
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [openIdx, step]);

  const current = openIdx !== null ? photos[openIdx] : null;
  const cells = buildCells(photos, s.scribbles || []);

  return (
    <section id="memories" className="section gallery-section">
      <SectionHeader {...s} />

      <Reveal page className="board">
        <Sprig className="board__sprig board__sprig--tl" />
        <Sprig className="board__sprig board__sprig--br" />
        <div className="scrapbook">
          {cells.map((c, k) => {
            if (c.type === "note") {
              return (
                <Reveal key={k} className="scrap scrap--note">
                  <span className="tape tape--plain" aria-hidden="true" />
                  <span>{s.stickyNote}</span>
                </Reveal>
              );
            }
            if (c.type === "scribble") {
              return (
                <Reveal key={k} className={`scrap scrap--scribble scrap--scribble-${c.n}`}>
                  <span>{c.text}</span>
                  <svg viewBox="0 0 70 30" aria-hidden="true">
                    <path d="M3 8 C 20 24, 42 26, 62 12 M62 12 L 53 11 M62 12 L 59 20" />
                  </svg>
                  {c.n === 0 && <HiddenHeart index={2} />}
                </Reveal>
              );
            }
            if (c.type === "flower") {
              return (
                <Reveal key={k} className="scrap scrap--flower">
                  <span className="tape tape--plain tape--small" aria-hidden="true" />
                  <PressedFlower />
                </Reveal>
              );
            }
            const { p, i } = c;
            return (
              <Reveal key={k} delay={(i % 3) * 90} className="scrap scrap--photo">
                <button
                  className="polaroid polaroid--gallery"
                  style={{ "--rot": `${p.rotate ?? ROTATIONS[i % ROTATIONS.length]}deg` }}
                  onClick={() => setOpenIdx(i)}
                  aria-label={`Open photo: ${p.caption}`}
                >
                  <span className={`tape tape--${TAPES[i % TAPES.length]}`} aria-hidden="true" />
                  <Photo src={p.src} alt={p.caption} index={i} />
                  <span className="polaroid__caption">{p.caption}</span>
                </button>
              </Reveal>
            );
          })}
        </div>
      </Reveal>

      {current && (
        <Modal onClose={close} className="lightbox" label="Photo">
          <button className="lightbox__close" onClick={close} aria-label="Close">×</button>
          <figure className="polaroid polaroid--large">
            <span className="tape tape--rose" aria-hidden="true" />
            <Photo key={current.src} src={current.src} alt={current.caption} index={openIdx} />
            <figcaption className="polaroid__caption">{current.caption}</figcaption>
          </figure>
          {current.note && <p className="lightbox__note">{current.note}</p>}
          {photos.length > 1 && (
            <div className="lightbox__nav">
              <button onClick={() => step(-1)} aria-label="Previous photo">←</button>
              <span>{openIdx + 1} / {photos.length}</span>
              <button onClick={() => step(1)} aria-label="Next photo">→</button>
            </div>
          )}
        </Modal>
      )}
    </section>
  );
}
