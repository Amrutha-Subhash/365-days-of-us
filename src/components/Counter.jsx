import { useEffect, useState } from "react";
import config from "../config.js";
import { Wreath } from "./Floral.jsx";

function parseDate(str) {
  const s = String(str);
  // full date-time (e.g. "2025-12-13T04:02:00+05:30") → that exact instant
  if (s.includes("T")) {
    const d = new Date(s);
    if (!isNaN(d)) return d;
  }
  // plain "YYYY-MM-DD" → local midnight
  const [y, m, d] = s.split("-").map(Number);
  return new Date(y || 2000, (m || 1) - 1, d || 1);
}

function diffYMD(start, now) {
  if (now < start) return { y: 0, m: 0, d: 0 };
  let y = now.getFullYear() - start.getFullYear();
  let m = now.getMonth() - start.getMonth();
  let d = now.getDate() - start.getDate();
  if (d < 0) {
    m -= 1;
    d += new Date(now.getFullYear(), now.getMonth(), 0).getDate();
  }
  if (m < 0) {
    y -= 1;
    m += 12;
  }
  return { y, m, d };
}

const pad = (n) => String(n).padStart(2, "0");
const plural = (n, w) => `${n} ${w}${n === 1 ? "" : "s"}`;

export default function Counter() {
  const h = config.hero;
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(t);
  }, []);

  const start = parseDate(config.startDate);
  const ms = Math.max(0, now - start);
  const days = Math.floor(ms / 86400000);
  const hours = Math.floor((ms / 3600000) % 24);
  const minutes = Math.floor((ms / 60000) % 60);
  const seconds = Math.floor((ms / 1000) % 60);
  const ymd = diffYMD(start, now);

  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  let next = new Date(today.getFullYear(), start.getMonth(), start.getDate());
  if (next < today) next = new Date(today.getFullYear() + 1, start.getMonth(), start.getDate());
  const untilNext = Math.round((next - today) / 86400000);
  const isAnniversary = untilNext === 0 && now > start;

  return (
    <div className="counter">
      <div className="counter__medallion">
        <Wreath className="counter__wreath" />
        <div className="counter__core">
          <span className="counter__title">{h.counterTitle}</span>
          <span className="counter__num">{days.toLocaleString()}</span>
          <span className="counter__label">{h.counterLabel}</span>
        </div>
      </div>

      <p className="counter__ymd">
        {plural(ymd.y, "year")} <i>·</i> {plural(ymd.m, "month")} <i>·</i> {plural(ymd.d, "day")}
      </p>
      <div className="counter__clock" aria-label="hours, minutes and seconds">
        <span><b>{pad(hours)}</b>hours</span>
        <span><b>{pad(minutes)}</b>minutes</span>
        <span><b>{pad(seconds)}</b>seconds</span>
      </div>
      <p className="counter__next">
        {isAnniversary ? h.anniversaryTodayLabel : <><b>{untilNext}</b> {h.nextAnniversaryLabel}</>}
      </p>
    </div>
  );
}
