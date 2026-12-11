import Reveal from "./Reveal.jsx";
import { Divider } from "./Floral.jsx";

/** A handwritten line that sits between two "pages" of the site. */
export default function Interlude({ text }) {
  if (!text) return null;
  return (
    <Reveal className="interlude">
      <p className="interlude__text">{text}</p>
      <Divider className="interlude__divider" />
    </Reveal>
  );
}
