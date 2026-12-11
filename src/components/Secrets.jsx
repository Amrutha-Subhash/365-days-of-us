import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import config from "../config.js";
import { HeartLine } from "./Floral.jsx";

const SecretsCtx = createContext(null);

/** Tracks which hidden hearts have been found and shows a small toast. */
export function SecretsProvider({ children }) {
  const [found, setFound] = useState(() => new Set());
  const [toast, setToast] = useState(null);
  const timer = useRef(0);

  const discover = useCallback((i) => {
    setFound((prev) => {
      if (prev.has(i)) return prev;
      const next = new Set(prev);
      next.add(i);
      const total = config.secrets.length;
      setToast({
        key: Date.now(),
        text: next.size === total ? config.secretsCompleteMessage : `${next.size} of ${total} ${config.secretsFoundLabel}`,
      });
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setToast(null), 3400);
      return next;
    });
  }, []);

  useEffect(() => () => clearTimeout(timer.current), []);

  return (
    <SecretsCtx.Provider value={{ found, discover }}>
      {children}
      {toast && (
        <div key={toast.key} className="secret-toast" role="status">
          <HeartLine filled /> {toast.text}
        </div>
      )}
    </SecretsCtx.Provider>
  );
}

/** A tiny, faint heart. Click it to reveal one of the secret messages. */
export function HiddenHeart({ index, className = "", side = "up" }) {
  const ctx = useContext(SecretsCtx);
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const message = config.secrets[index];

  useEffect(() => {
    if (!open) return;
    const close = (e) => { if (!ref.current?.contains(e.target)) setOpen(false); };
    const t = setTimeout(() => setOpen(false), 7000);
    document.addEventListener("pointerdown", close);
    return () => { clearTimeout(t); document.removeEventListener("pointerdown", close); };
  }, [open]);

  if (!message) return null;
  const isFound = ctx?.found.has(index);

  return (
    <span ref={ref} className={`hidden-heart hidden-heart--${side} ${isFound ? "is-found" : ""} ${className}`}>
      <button
        type="button"
        className="hidden-heart__btn"
        aria-label="a hidden heart"
        aria-expanded={open}
        onClick={() => { setOpen((o) => !o); ctx?.discover(index); }}
      >
        <HeartLine filled={isFound} />
      </button>
      {open && (
        <span className="hidden-heart__note" role="note">
          {message}
        </span>
      )}
    </span>
  );
}
