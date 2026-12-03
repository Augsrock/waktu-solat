import { addDays, myDate } from "./time.js";
import { parseRows } from "./parse.js";

// Endpoint proxy di server anda. Relatif = ikut lokasi halaman.
const API_BASE = import.meta.env.VITE_API_BASE || "api/solat";

async function get(url) {
  const r = await fetch(url);
  if (!r.ok) {
    let msg = "HTTP " + r.status;
    try { const j = await r.json(); if (j.error) msg += " – " + j.error; } catch { /* abaikan */ }
    throw new Error(msg);
  }
  const json = await r.json();
  const days = parseRows(json);
  if (!Object.keys(days).length) throw new Error("Format data JAKIM tidak dikenali");
  return days;
}

export async function fetchPeriod(zone) {
  const today = myDate();
  // 1) julat tarikh 8 hari supaya Subuh esok sentiasa ada
  try {
    return await get(`${API_BASE}?period=duration&zone=${zone}&datestart=${today}&dateend=${addDays(today, 7)}`);
  } catch (e) { /* sandaran di bawah */ }
  // 2) sandaran: seminggu
  return get(`${API_BASE}?period=week&zone=${zone}`);
}
