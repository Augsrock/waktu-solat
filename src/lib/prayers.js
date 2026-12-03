import { addDays, at, myDate } from "./time.js";

/** 5 waktu fardhu (untuk kiraan detik & peringatan) */
export const PRAYERS = [
  ["fajr", "Subuh"], ["dhuhr", "Zohor"], ["asr", "Asar"], ["maghrib", "Maghrib"], ["isha", "Isyak"],
];
/** Semua waktu yang dipaparkan dalam senarai */
export const ROWS = [
  ["imsak", "Imsak"], ["fajr", "Subuh"], ["syuruk", "Syuruk"], ["dhuhr", "Zohor"],
  ["asr", "Asar"], ["maghrib", "Maghrib"], ["isha", "Isyak"],
];

/** Senarai waktu solat (semalam-lusa) disusun mengikut masa */
export function prayerTimeline(days, now) {
  const list = [];
  for (let i = -1; i <= 2; i++) {
    const iso = addDays(myDate(now), i);
    const d = days[iso];
    if (!d) continue;
    PRAYERS.forEach(([key, name]) => d[key] && list.push({ key, name, iso, hms: d[key], t: at(iso, d[key]) }));
  }
  return list.sort((a, b) => a.t - b.t);
}
