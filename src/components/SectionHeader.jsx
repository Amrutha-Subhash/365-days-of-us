import Reveal from "./Reveal.jsx";
import { Divider } from "./Floral.jsx";

export default function SectionHeader({ eyebrow, title, intro, watermark, light = false }) {
  return (
    <Reveal className={`section-header ${light ? "section-header--light" : ""}`}>
      {watermark && <span className="section-header__wm" aria-hidden="true">{watermark}</span>}
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2 className="section-title">{title}</h2>
      <Divider />
      {intro && <p className="section-intro">{intro}</p>}
    </Reveal>
  );
}
