import { PRAYERS, ROWS, prayerTimeline } from "../lib/prayers.js";
import { at, fmtHM, myDate } from "../lib/time.js";

export default function PrayerList({ days, now }) {
  const today = myDate(now);
  const d = days[today];
  if (!d) return null;
  const next = prayerTimeline(days, now).find((p) => p.t > now);

  return (
    <section className="card">
      {ROWS.map(([key, name]) => {
        const isNext = next && next.iso === today && next.key === key && PRAYERS.some(([k]) => k === key);
        const past = at(today, d[key]) <= now;
        return (
          <div key={key} className={"row" + (isNext ? " next" : past ? " past" : "")}>
            <span>{name}</span>
            <span className="t">{fmtHM(d[key])}</span>
          </div>
        );
      })}
    </section>
  );
}
