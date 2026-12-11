import { useEffect, useRef, useState } from "react";
import config from "../config.js";
import { HeartLine } from "./Floral.jsx";

/** Floating heart, bottom-right. Each tap shows the next sweet message. */
export default function LoveHeart() {
  const msgs = config.sweetMessages;
  const [msg, setMsg] = useState(null);
  const [pops, setPops] = useState(0);
  const order = useRef(0);
  const hideTimer = useRef(0);

  useEffect(() => () => clearTimeout(hideTimer.current), []);
  if (!msgs?.length) return null;

  const click = () => {
    setMsg({ text: msgs[order.current % msgs.length], key: Date.now() });
    order.current += 1;
    setPops((p) => p + 1);
    clearTimeout(hideTimer.current);
    hideTimer.current = setTimeout(() => setMsg(null), 5200);
  };

  return (
    <div className="love-heart">
      {msg && (
        <div key={msg.key} className="love-heart__bubble" role="status">
          {msg.text}
        </div>
      )}
      <button className="love-heart__btn" onClick={click} aria-label="A little message for you">
        <HeartLine filled />
        {pops > 0 && (
          <span key={pops} className="love-heart__pop" aria-hidden="true">
            <HeartLine filled /><HeartLine filled /><HeartLine filled />
          </span>
        )}
      </button>
    </div>
  );
}
