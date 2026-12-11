import { useEffect, useState } from "react";
import config from "../config.js";
import asset from "../asset.js";

/*
 * Background music. One shared <audio> element for the whole page.
 * Browsers only allow sound after a tap, so it starts when the envelope is
 * opened ("Open our little world") and fades in gently. A little record
 * button in the corner pauses / resumes it. If the song file isn't in
 * /public/music yet, nothing shows and nothing breaks.
 */
const music = config.music || {};
let audio = null;
let fadeTimer = null;

function getAudio() {
  if (!audio && music.src && typeof Audio !== "undefined") {
    audio = new Audio(asset(music.src));
    audio.loop = true;
    audio.preload = "auto";
    audio.volume = 0;
  }
  return audio;
}

function fadeTo(target, ms = 2500, then) {
  const a = getAudio();
  if (!a) return;
  clearInterval(fadeTimer);
  const start = a.volume, steps = 25;
  let i = 0;
  fadeTimer = setInterval(() => {
    i += 1;
    a.volume = Math.min(1, Math.max(0, start + ((target - start) * i) / steps));
    if (i >= steps) { clearInterval(fadeTimer); then && then(); }
  }, ms / steps);
}

/** Call from a click handler (the welcome button) so the browser allows sound. */
export function startMusic() {
  const a = getAudio();
  if (!a) return;
  a.volume = 0;
  a.play().then(() => fadeTo(music.volume ?? 0.4)).catch(() => {});
}

export default function MusicToggle() {
  const [playing, setPlaying] = useState(false);
  const [available, setAvailable] = useState(true);

  useEffect(() => {
    const a = getAudio();
    if (!a) { setAvailable(false); return; }
    const on = () => setPlaying(true);
    const off = () => setPlaying(false);
    const fail = () => setAvailable(false);
    a.addEventListener("play", on);
    a.addEventListener("pause", off);
    a.addEventListener("error", fail);
    setPlaying(!a.paused);
    if (a.error) setAvailable(false);
    return () => { a.removeEventListener("play", on); a.removeEventListener("pause", off); a.removeEventListener("error", fail); };
  }, []);

  if (!available) return null;

  const toggle = () => {
    const a = getAudio();
    if (a.paused) { a.volume = 0; a.play().then(() => fadeTo(music.volume ?? 0.4, 1200)).catch(() => {}); }
    else fadeTo(0, 600, () => a.pause());
  };

  return (
    <div className={`music ${playing ? "is-playing" : ""}`}>
      <button className="music__btn" onClick={toggle} aria-label={playing ? `Pause ${music.title}` : `Play ${music.title}`}>
        <span className="music__disc" aria-hidden="true"><span className="music__label">♡</span></span>
        <span className="music__icon" aria-hidden="true">{playing ? "❚❚" : "▶"}</span>
      </button>
      <span className="music__text" aria-hidden="true">
        <small>{playing ? music.playingLabel : music.pausedLabel}</small>
        {music.title}
      </span>
    </div>
  );
}
