import WaxSeal from "./WaxSeal.jsx";

/**
 * A paper envelope. When `open` becomes true:
 * the wax seal cracks → the flap lifts (showing its lining) → the letter slides up.
 */
export default function Envelope({ open, glow = false, children, className = "" }) {
  return (
    <div className={`envelope ${open ? "is-open" : ""} ${glow ? "envelope--glow" : ""} ${className}`}>
      <div className="envelope__back" />
      <div className="envelope__letter">{children}</div>
      <div className="envelope__pocket" />
      <div className="envelope__flap">
        <div className="envelope__flap-front" />
        <div className="envelope__flap-back" />
      </div>
      <WaxSeal broken={open} className="envelope__seal" />
    </div>
  );
}
