/** Turns "/photos/x.jpg" from config.js into a path that also works when the
 *  site is hosted in a sub-folder (e.g. GitHub Pages: /365-days-of-us/). */
export default function asset(path) {
  if (!path || !path.startsWith("/") || path.startsWith("//")) return path;
  return import.meta.env.BASE_URL.replace(/\/$/, "") + path;
}
