// Server Node.js tunggal (tanpa pakej tambahan): hidangkan React (folder dist/) + /api/solat ke JAKIM.
// Jalankan: npm run build && node server.js   ->  http://localhost:3000
import http from "node:http";
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DIST = path.join(__dirname, "dist");
const PORT = Number(process.env.PORT) || 3000;

const JAKIM = "https://www.e-solat.gov.my/index.php?r=esolatApi/takwimsolat";
const TTL = 30 * 60 * 1000; // cache 30 minit
const cache = new Map();

const TYPES = {
  ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8", ".svg": "image/svg+xml", ".png": "image/png", ".ico": "image/x-icon",
  ".woff2": "font/woff2", ".txt": "text/plain; charset=utf-8",
};

function send(res, code, body, headers = {}) {
  res.writeHead(code, { "Content-Type": "application/json; charset=utf-8", ...headers });
  res.end(typeof body === "string" ? body : JSON.stringify(body));
}

async function solat(u, res) {
  const zone = u.searchParams.get("zone") || "";
  const period = u.searchParams.get("period") || "week";
  const ds = u.searchParams.get("datestart") || "";
  const de = u.searchParams.get("dateend") || "";
  const duration = period === "duration";
  if (!/^[A-Z]{3}\d{2}$/.test(zone) || !/^(today|week|month|year|duration)$/.test(period))
    return send(res, 400, { error: "parameter tidak sah" });
  if (duration && (!/^\d{4}-\d{2}-\d{2}$/.test(ds) || !/^\d{4}-\d{2}-\d{2}$/.test(de)))
    return send(res, 400, { error: "datestart/dateend tidak sah" });

  const key = [zone, period, ds, de].join("|");
  const hit = cache.get(key);
  if (hit && Date.now() - hit.at < TTL) return send(res, 200, hit.body);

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
      cache.set(key, { body: text, at: Date.now() });
      return send(res, 200, text);
    }
    if (hit) return send(res, 200, hit.body); // guna data lama jika JAKIM bermasalah
    return send(res, 502, { error: `JAKIM ${r.status}` });
  } catch (e) {
    if (hit) return send(res, 200, hit.body);
    const cause = e && e.cause ? ` (${e.cause.code || e.cause.message})` : "";
    return send(res, 502, { error: `proxy gagal: ${e.message}${cause}` });
  }
}

async function serveStatic(pathname, res) {
  let file = path.normalize(path.join(DIST, decodeURIComponent(pathname)));
  if (!file.startsWith(DIST)) return send(res, 403, { error: "forbidden" });
  let data;
  try {
    data = await fs.readFile(file);
  } catch {
    file = path.join(DIST, "index.html"); // sandaran SPA
    try { data = await fs.readFile(file); } catch { return send(res, 500, { error: "dist/ tiada — jalankan npm run build" }); }
  }
  const cacheCtl = file.includes(`${path.sep}assets${path.sep}`) ? "public, max-age=31536000, immutable" : "no-cache";
  res.writeHead(200, { "Content-Type": TYPES[path.extname(file)] || "application/octet-stream", "Cache-Control": cacheCtl });
  res.end(data);
}

http.createServer((req, res) => {
  const u = new URL(req.url, "http://localhost");
  if (req.method !== "GET" && req.method !== "HEAD") return send(res, 405, { error: "method not allowed" });
  if (u.pathname === "/api/solat") return solat(u, res);
  return serveStatic(u.pathname === "/" ? "/index.html" : u.pathname, res);
}).listen(PORT, "0.0.0.0", () => console.log(`Waktu Solat berjalan di http://localhost:${PORT}`));
