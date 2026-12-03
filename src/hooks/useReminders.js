import { useEffect, useRef } from "react";
import { prayerTimeline } from "../lib/prayers.js";
import { fmtHM } from "../lib/time.js";
import { beep, systemNotify } from "../lib/notify.js";

/**
 * Picu peringatan X minit sebelum waktu dan (pilihan) bunyi semasa masuk waktu.
 * onAlert(title, body) dipanggil untuk memaparkan toast dalam halaman.
 */
export function useReminders({ days, now, remindMin, soundOn, onAlert, resetKey }) {
  const fired = useRef(new Set());

  useEffect(() => { fired.current.clear(); }, [resetKey, remindMin]);

  useEffect(() => {
    prayerTimeline(days, now).forEach((p) => {
      const diff = p.t - now;
      const kRem = `r:${p.iso}:${p.key}`, kAt = `a:${p.iso}:${p.key}`;
      if (remindMin > 0 && diff > 0 && diff <= remindMin * 60000 && !fired.current.has(kRem)) {
        fired.current.add(kRem);
        const title = `${p.name} dalam ${Math.ceil(diff / 60000)} minit`;
        const body = `Waktu ${p.name}: ${fmtHM(p.hms)}`;
        onAlert(title, body); systemNotify(title, body);
      }
      if (diff <= 0 && diff > -30000 && !fired.current.has(kAt)) {
        fired.current.add(kAt);
        const title = `Masuk waktu ${p.name}`;
        onAlert(title, fmtHM(p.hms)); systemNotify(title, fmtHM(p.hms));
        if (soundOn) beep();
      }
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [now]);
}
