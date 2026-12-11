import { useEffect, useRef, useState } from "react";

/** Returns [ref, visible] — visible flips true once the element scrolls into view. */
export default function useReveal(threshold = 0.15) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!("IntersectionObserver" in window)) {
      setVisible(true);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        // Reveal when enough of the element is on screen — or, for very tall
        // elements that can never be `threshold` visible, once a good chunk is.
        const tallEnough = entry.intersectionRect.height > window.innerHeight * 0.3;
        if (entry.isIntersecting && (entry.intersectionRatio >= threshold || tallEnough)) {
          setVisible(true);
          io.disconnect();
        }
      },
      { threshold: [0, 0.05, 0.1, 0.15, 0.2, 0.3, 0.4, 0.5, 0.75, 1], rootMargin: "0px 0px -40px 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);

  return [ref, visible];
}
