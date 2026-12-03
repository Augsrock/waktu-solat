// Cloudflare Pages Function: GET /api/solat?zone=SGR01&period=week
//                            GET /api/solat?zone=SGR01&period=duration&datestart=2026-12-03&dateend=2026-12-10
// Proxy ke JAKIM e-Solat supaya pelayar tidak terkena sekatan CORS.

const JAKIM = "https://www.e-solat.gov.my/index.php?r=esolatApi/takwimsolat";
const ZONE = /^[A-Z]{3}\d{2}$/;
const PERIOD = /^(today|week|month|year|duration)$/;
const DATE = /^\d{4}-\d{2}-\d{2}$/;
const TTL = 1800; // saat (30 minit)

const json = (body, status = 200, extra = {}) =>
  new Response(typeof body === "string" ? body : JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json; charset=utf-8", ...extra },
  });

export async function onRequestGet({ request, waitUntil }) {
  const u = new URL(request.url);
  const zone = u.searchParams.get("zone") || "";
  const period = u.searchParams.get("period") || "week";
  const ds = u.searchParams.get("datestart");
  const de = u.searchParams.get("dateend");
  const duration = period === "duration";

  if (!ZONE.test(zone) || !PERIOD.test(period)) return json({ error: "parameter tidak sah" }, 400);
  if (duration && (!DATE.test(ds || "") || !DATE.test(de || ""))) return json({ error: "datestart/dateend tidak sah" }, 400);

  // cache edge Cloudflare (jika tersedia)
  const cache = typeof caches !== "undefined" ? caches.default : null;
  const cacheKey = new Request(u.toString(), { method: "GET" });
  try {
    if (cache) {
      const hit = await cache.match(cacheKey);
      if (hit) return hit;
    }
  } catch { /* abaikan */ }

  try {
    const url = `${JAKIM}&period=${period}&zone=${zone}`;
    const init = {
      headers: { "User-Agent": "Mozilla/5.0 (WaktuSolatPortal)", Accept: "application/json" },
    };
    if (duration) {
      init.method = "POST";
      init.headers["Content-Type"] = "application/x-www-form-urlencoded";
      init.body = `datestart=${ds}&dateend=${de}`;
    }
    const r = await fetch(url, init);
    const text = await r.text();
    if (r.ok && text.includes("prayerTime")) {
      const res = json(text, 200, { "Cache-Control": `public, max-age=${TTL}` });
      if (cache) waitUntil(cache.put(cacheKey, res.clone()));
      return res;
    }
    return json({ error: "JAKIM " + r.status }, 502);
  } catch {
    return json({ error: "proxy gagal" }, 502);
  }
}
