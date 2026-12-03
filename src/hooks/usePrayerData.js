import { useState, useEffect } from "react";
import { fetchPeriod } from "../lib/api.js";
import { addDays, myDate } from "../lib/time.js";

const readCache = (key) => {
  try { return JSON.parse(localStorage.getItem(key)); } catch { return null; }
};
const writeCache = (key, v) => {
  try { localStorage.setItem(key, JSON.stringify(v)); } catch { /* abaikan */ }
};

/** Ambil waktu solat JAKIM bagi satu zon (dengan cache luar talian) */
export function usePrayerData(zone) {
  const [days, setDays] = useState({});
  const [status, setStatus] = useState({ loading: true, error: null, offline: false });

  useEffect(() => {
    let alive = true;
    const key = "ws.data." + zone;
    const first = readCache(key);
    setDays(first ? first.days : {});

    async function load() {
      const today = myDate(), tomorrow = addDays(today, 1);
      const c = readCache(key);
      // data cache masih mencukupi (hari ini + esok, kurang 6 jam)
      if (c && c.days[today] && c.days[tomorrow] && Date.now() - c.at < 6 * 3600e3) {
        if (alive) setStatus({ loading: false, error: null, offline: false });
        return;
      }
      if (alive) setStatus((s) => ({ ...s, loading: true }));
      try {
        const fresh = await fetchPeriod(zone);
        const merged = { ...(c ? c.days : {}), ...fresh };
        writeCache(key, { days: merged, at: Date.now() });
        if (alive) { setDays(merged); setStatus({ loading: false, error: null, offline: false }); }
      } catch (e) {
        if (!alive) return;
        if (c && c.days[today]) setStatus({ loading: false, error: null, offline: true });
        else setStatus({ loading: false, error: e.message, offline: false });
      }
    }
    load();
    const id = setInterval(load, 3600e3);
    return () => { alive = false; clearInterval(id); };
  }, [zone]);

  return { days, ...status };
}
