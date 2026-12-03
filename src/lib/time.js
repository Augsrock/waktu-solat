export const TZ_OFFSET = "+08:00"; // Waktu Malaysia
const pad = (n) => String(n).padStart(2, "0");

/** Tarikh semasa (YYYY-MM-DD) mengikut waktu Malaysia, tanpa mengira zon peranti */
export function myDate(d = new Date()) {
  const t = new Date(d.getTime() + 8 * 3600 * 1000);
  return `${t.getUTCFullYear()}-${pad(t.getUTCMonth() + 1)}-${pad(t.getUTCDate())}`;
}

export function addDays(iso, n) {
  const d = new Date(iso + "T00:00:00Z");
  d.setUTCDate(d.getUTCDate() + n);
  return d.toISOString().slice(0, 10);
}

/** Tukar tarikh + "HH:MM:SS" (waktu Malaysia) kepada objek Date */
export function at(iso, hms) {
  return new Date(`${iso}T${hms.length === 5 ? hms + ":00" : hms}${TZ_OFFSET}`);
}

export function fmtHM(hms) {
  let [h, m] = hms.split(":").map(Number);
  const ap = h >= 12 ? "PM" : "AM";
  h = h % 12 || 12;
  return `${h}:${pad(m)} ${ap}`;
}

export function fmtCountdown(ms) {
  const s = Math.max(0, Math.floor(ms / 1000));
  return `${pad(Math.floor(s / 3600))}:${pad(Math.floor((s % 3600) / 60))}:${pad(s % 60)}`;
}
