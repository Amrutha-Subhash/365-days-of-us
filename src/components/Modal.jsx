import { useEffect } from "react";
import { createPortal } from "react-dom";

export default function Modal({ onClose, children, className = "", label = "dialog" }) {
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [onClose]);

  return createPortal(
    <div className="modal" onClick={onClose} role="dialog" aria-modal="true" aria-label={label}>
      <div className={`modal__card ${className}`} onClick={(e) => e.stopPropagation()}>
        {children}
      </div>
    </div>,
    document.body
  );
}
