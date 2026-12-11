import { useMemo, useState } from "react";
import config from "../config.js";
import SectionHeader from "./SectionHeader.jsx";
import Reveal from "./Reveal.jsx";
import useLocalStorage from "../hooks/useLocalStorage.js";
import { HeartLine } from "./Floral.jsx";
import { HiddenHeart } from "./Secrets.jsx";

const FILTER_KEYS = ["all", "todo", "done"];

export default function BucketList() {
  const s = config.bucketSection;
  // ticks are keyed by the activity text, so reordering the config keeps progress
  const [done, setDone] = useLocalStorage("365-bucket-done", {});
  const [custom, setCustom] = useLocalStorage("365-bucket-custom", []);
  const [filter, setFilter] = useState("all");
  const [draft, setDraft] = useState("");
  const [justChecked, setJustChecked] = useState(null);

  const items = useMemo(() => {
    const seen = new Set();
    const all = [];
    config.bucketList.forEach((text) => {
      if (!seen.has(text)) { seen.add(text); all.push({ text, custom: false }); }
    });
    custom.forEach((text) => {
      if (!seen.has(text)) { seen.add(text); all.push({ text, custom: true }); }
    });
    return all;
  }, [custom]);

  const completed = items.filter((i) => done[i.text]).length;
  const pct = items.length ? Math.round((completed / items.length) * 100) : 0;

  const toggle = (text) => {
    const wasDone = !!done[text];
    setDone((d) => {
      const next = { ...d };
      if (next[text]) delete next[text];
      else next[text] = true;
      return next;
    });
    if (!wasDone) {
      setJustChecked(text);
      setTimeout(() => setJustChecked((t) => (t === text ? null : t)), 1100);
    }
  };

  const add = (e) => {
    e.preventDefault();
    const text = draft.trim();
    if (!text || items.some((i) => i.text.toLowerCase() === text.toLowerCase())) return;
    setCustom((c) => [...c, text]);
    setDraft("");
    setFilter((f) => (f === "done" ? "all" : f));
  };

  const remove = (text) => {
    setCustom((c) => c.filter((t) => t !== text));
    setDone((d) => { const n = { ...d }; delete n[text]; return n; });
  };

  const visible = items.filter((i) => (filter === "all" ? true : filter === "done" ? done[i.text] : !done[i.text]));

  const R = 34;
  const C = 2 * Math.PI * R;

  return (
    <section id="bucket" className="section bucket-section">
      <SectionHeader {...s} />

      <Reveal className="vow-progress">
        <div className="vow-progress__ring">
          <svg className="ring" viewBox="0 0 80 80" aria-hidden="true">
            <circle cx="40" cy="40" r={R} className="ring__track" />
            <circle cx="40" cy="40" r={R} className="ring__fill" strokeDasharray={C} strokeDashoffset={C * (1 - pct / 100)} />
          </svg>
          <span className="vow-progress__pct">{pct}%</span>
        </div>
        <div>
          <p className="vow-progress__count">
            <b>{completed}</b> of {items.length} {s.progressLabel}
          </p>
          <p className="vow-progress__sub">
            {items.length < 100 ? `${items.length} ${s.writtenSoFar}` : s.stillDreaming}
            <HiddenHeart index={3} />
          </p>
        </div>
      </Reveal>

      <div className="filters" role="group" aria-label="Filter promises">
        {FILTER_KEYS.map((key, k) => [key, s.filters[k]]).map(([key, label]) => (
          <button key={key} aria-pressed={filter === key} className={`chip ${filter === key ? "is-active" : ""}`} onClick={() => setFilter(key)}>
            {label}
          </button>
        ))}
      </div>

      <ul className="vows">
        {visible.map((item) => {
          const n = items.indexOf(item) + 1;
          const isDone = !!done[item.text];
          return (
            <li
              key={item.text}
              className={`vow ${isDone ? "is-done" : ""} ${justChecked === item.text ? "is-celebrating" : ""}`}
              style={{ "--tilt": `${((n * 37) % 5) - 2}deg` }}
            >
              <button className="vow__btn" onClick={() => toggle(item.text)} aria-pressed={isDone}>
                <span className="vow__num">{s.numberLabel} {n}</span>
                <span className="vow__check" aria-hidden="true">
                  <svg viewBox="0 0 32 32">
                    <path className="vow__circle" d="M16 3.5 C 24 3, 29 9, 28.5 16.5 C 28 24, 22 29, 15 28.5 C 8 28, 3.2 22.5, 3.6 15.5 C 4 9, 9 4.5, 17.5 4.2" />
                    <path className="vow__tick" d="M10 16.5 L 14.5 21 L 23 11.5" />
                  </svg>
                </span>
                <span className="vow__text"><span>{item.text}</span></span>
                <span className="vow__stamp" aria-hidden="true">{s.keptStamp}</span>
                <span className="burst" aria-hidden="true">
                  {Array.from({ length: 6 }, (_, k) => <HeartLine key={k} filled />)}
                </span>
              </button>
              {item.custom && (
                <button className="vow__remove" onClick={() => remove(item.text)} aria-label={`Remove ${item.text}`}>×</button>
              )}
            </li>
          );
        })}
        {visible.length === 0 && (
          <li className="vows__empty">{filter === "done" ? s.emptyDone : s.emptyTodo}</li>
        )}
      </ul>

      <form className="vow-add" onSubmit={add}>
        <input value={draft} onChange={(e) => setDraft(e.target.value)} placeholder={s.addPlaceholder} maxLength={120} aria-label="New promise" />
        <button className="btn btn--primary" type="submit" disabled={!draft.trim()}>{s.addButton}</button>
      </form>
    </section>
  );
}
