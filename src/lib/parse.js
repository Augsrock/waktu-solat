const pad = (n) => String(n).padStart(2, "0");

// JAKIM menghantar nama bulan dalam Bahasa Melayu (lang "ms_my"): Mac, Mei, Ogo, Okt, Dis ...
const MONTHS = {
  jan: 1, feb: 2, mar: 3, mac: 3, apr: 4, may: 5, mei: 5, jun: 6, jul: 7,
  aug: 8, ogo: 8, sep: 9, oct: 10, okt: 10, nov: 11, dec: 12, dis: 12,
};

function toIso(dateStr) {
  const s = String(dateStr || "").trim();
  let m = /^(\d{1,2})-([A-Za-z]{3,})-(\d{4})$/.exec(s); // 03-Dis-2026 / 03-Dec-2026
  if (m) {
    const mo = MONTHS[m[2].slice(0, 3).toLowerCase()];
    return mo ? `${m[3]}-${pad(mo)}-${pad(m[1])}` : null;
  }
  if (/^\d{4}-\d{2}-\d{2}$/.test(s)) return s; // 2026-12-03
  m = /^(\d{1,2})\/(\d{1,2})\/(\d{4})$/.exec(s); // 03/12/2026
  return m ? `${m[3]}-${pad(m[2])}-${pad(m[1])}` : null;
}

function toHms(t) {
  if (!t) return null;
  const [h, m, s] = String(t).trim().split(":");
  return `${pad(h)}:${pad(m)}:${pad(s || "00")}`;
}

/** Tukar respons JAKIM kepada { "YYYY-MM-DD": { imsak, fajr, syuruk, dhuhr, asr, maghrib, isha } } */
export function parseRows(json) {
  const out = {};
  ((json && json.prayerTime) || []).forEach((r) => {
    const iso = toIso(r.date);
    if (!iso) return;
    out[iso] = {
      imsak: toHms(r.imsak), fajr: toHms(r.fajr), syuruk: toHms(r.syuruk),
      dhuhr: toHms(r.dhuhr), asr: toHms(r.asr), maghrib: toHms(r.maghrib), isha: toHms(r.isha),
    };
  });
  return out;
}
