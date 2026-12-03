import { prayerTimeline } from "../lib/prayers.js";
import { fmtCountdown, fmtHM, myDate } from "../lib/time.js";

export default function NextPrayerCard({ days, now }) {
  const today = myDate(now);
  const timeline = prayerTimeline(days, now);
  const next = timeline.find((p) => p.t > now);
  const cur = [...timeline].reverse().find((p) => p.t <= now);

  return (
    <section className="hero">
      <div className="label">Waktu solat seterusnya</div>
      <div className="name">{next ? next.name : "—"}</div>
      <div className="time">{next ? fmtHM(next.hms) + (next.iso !== today ? " (esok)" : "") : "—"}</div>
      <div className="count">{next ? fmtCountdown(next.t - now) : "--:--:--"}</div>
      <div className="cur">{cur ? `Waktu semasa: ${cur.name}` : ""}</div>
    </section>
  );
}
