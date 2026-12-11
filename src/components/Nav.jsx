import { useEffect, useState } from "react";
import config from "../config.js";

const LINKS = [
  ["home", "home"],
  ["story", "story"],
  ["memories", "memories"],
  ["bucket", "bucket"],
  ["reasons", "reasons"],
  ["film", "film"],
  ["letter", "letter"],
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("home");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    LINKS.forEach(([id]) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => {
      window.removeEventListener("scroll", onScroll);
      io.disconnect();
    };
  }, []);

  return (
    <nav className={`nav ${scrolled ? "nav--scrolled" : ""}`} aria-label="Sections">
      <ul>
        {LINKS.map(([id, key]) => (
          <li key={id}>
            <a href={`#${id}`} className={active === id ? "is-active" : ""}>
              {config.nav[key]}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
