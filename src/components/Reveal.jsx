import useReveal from "../hooks/useReveal.js";

/** Fades its children in (like a page settling) when they scroll into view. */
export default function Reveal({ as: Tag = "div", delay = 0, page = false, className = "", children, style, ...rest }) {
  const [ref, visible] = useReveal();
  return (
    <Tag
      ref={ref}
      className={`reveal ${page ? "reveal--page" : ""} ${visible ? "is-visible" : ""} ${className}`}
      style={{ transitionDelay: `${delay}ms`, ...style }}
      {...rest}
    >
      {children}
    </Tag>
  );
}
