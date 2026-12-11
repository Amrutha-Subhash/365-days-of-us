import { useState } from "react";
import config from "../config.js";
import Modal from "./Modal.jsx";

/** A faint star in the hero sky. Click it to find a hidden note. */
export default function SecretStar() {
  const [open, setOpen] = useState(false);
  const { title, message, kicker, button } = config.hiddenSurprise;

  return (
    <>
      <div className="sky" aria-hidden="true">
        {Array.from({ length: 9 }, (_, i) => (
          <span key={i} className={`sky__star sky__star--${i}`}>✦</span>
        ))}
      </div>
      <button className="secret-star" onClick={() => setOpen(true)} aria-label="a little secret">
        ✦
      </button>
      {open && (
        <Modal onClose={() => setOpen(false)} className="secret-note">
          <p className="eyebrow">{kicker}</p>
          <h3 className="secret-note__title">{title}</h3>
          <p className="secret-note__msg">{message}</p>
          <button className="btn btn--ghost" onClick={() => setOpen(false)}>{button}</button>
        </Modal>
      )}
    </>
  );
}
