// Cloudflare Worker: hidangkan React (dist/ melalui binding ASSETS) + /api/solat (proxy ke JAKIM).
const JAKIM = "https://www.e-solat.gov.my/index.php?r=esolatApi/takwimsolat";
const TTL = 1800; // saat (30 minit)

const json = (body, status = 200, extra = {}) =>
  new Response(typeof body === "string" ? body : JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json; charset=utf-8", ...extra },
  });

async function solat(request, u, ctx) {
  const zone = u.searchParams.get("zone") || "";
  const period = u.searchParams.get("period") || "week";
  const ds = u.searchParams.get("datestart") || "";
  const de = u.searchParams.get("dateend") || "";
  const duration = period === "duration";

  if (!/^[A-Z]{3}\d{2}$/.test(zone) || !/^(today|week|month|year|duration)$/.test(period))
    return json({ error: "parameter tidak sah" }, 400);
  if (duration && (!/^\d{4}-\d{2}-\d{2}$/.test(ds) || !/^\d{4}-\d{2}-\d{2}$/.test(de)))
    return json({ error: "datestart/dateend tidak sah" }, 400);

  const cache = typeof caches !== "undefined" ? caches.default : null;
  const cacheKey = new Request(u.toString(), { method: "GET" });
  try {
    if (cache) {
      const hit = await cache.match(cacheKey);
      if (hit) return hit;
    }
  } catch { /* abaikan */ }

  try {
    const init = { headers: { "User-Agent": "Mozilla/5.0 (WaktuSolatPortal)", Accept: "application/json" } };
    if (duration) {
      init.method = "POST";
      init.headers["Content-Type"] = "application/x-www-form-urlencoded";
      init.body = `datestart=${ds}&dateend=${de}`;
    }
    const r = await fetch(`${JAKIM}&period=${period}&zone=${zone}`, init);
    const text = await r.text();
    if (r.ok && text.includes("prayerTime")) {
      const res = json(text, 200, { "Cache-Control": `public, max-age=${TTL}` });
      if (cache) ctx.waitUntil(cache.put(cacheKey, res.clone()));
      return res;
    }
    return json({ error: "JAKIM " + r.status }, 502);
  } catch (e) {
    return json({ error: "proxy gagal: " + (e && e.message) }, 502);
  }
}

export default {
  async fetch(request, env, ctx) {
    const u = new URL(request.url);
    if (u.pathname === "/api/solat") {
      if (request.method !== "GET" && request.method !== "HEAD") return json({ error: "method not allowed" }, 405);
      return solat(request, u, ctx);
    }
    return env.ASSETS.fetch(request);
  },
};
