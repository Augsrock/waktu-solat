import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

const JAKIM = "https://www.e-solat.gov.my/index.php?r=esolatApi/takwimsolat";

// Semasa `npm run dev`, Vite sendiri mengendalikan /api/solat (proxy ke JAKIM),
// jadi tidak perlu Wrangler/Spring untuk pembangunan. Logiknya sama dengan functions/api/solat.js.
function solatDevProxy() {
  return {
    name: "solat-dev-proxy",
    configureServer(server) {
      server.middlewares.use("/api/solat", async (req, res) => {
        const send = (code, body) => {
          res.statusCode = code;
          res.setHeader("Content-Type", "application/json; charset=utf-8");
          res.end(typeof body === "string" ? body : JSON.stringify(body));
        };
        try {
          const u = new URL(req.url, "http://localhost");
          const zone = u.searchParams.get("zone") || "";
          const period = u.searchParams.get("period") || "week";
          const ds = u.searchParams.get("datestart") || "";
          const de = u.searchParams.get("dateend") || "";
          const duration = period === "duration";
          if (!/^[A-Z]{3}\d{2}$/.test(zone) || !/^(today|week|month|year|duration)$/.test(period))
            return send(400, { error: "parameter tidak sah" });
          if (duration && (!/^\d{4}-\d{2}-\d{2}$/.test(ds) || !/^\d{4}-\d{2}-\d{2}$/.test(de)))
            return send(400, { error: "datestart/dateend tidak sah" });

          const init = { headers: { "User-Agent": "Mozilla/5.0 (WaktuSolatPortal)", Accept: "application/json" } };
          if (duration) {
            init.method = "POST";
            init.headers["Content-Type"] = "application/x-www-form-urlencoded";
            init.body = `datestart=${ds}&dateend=${de}`;
          }
          const r = await fetch(`${JAKIM}&period=${period}&zone=${zone}`, init);
          const text = await r.text();
          if (r.ok && text.includes("prayerTime")) return send(200, text);
          return send(502, { error: `JAKIM ${r.status}` });
        } catch (e) {
          const cause = e && e.cause ? ` (${e.cause.code || e.cause.message})` : "";
          return send(502, { error: `proxy gagal: ${e.message}${cause}` });
        }
      });
    },
  };
}

export default defineConfig({
  base: "./", // supaya boleh diletak dalam sebarang sub-folder
  plugins: [react(), solatDevProxy()],
});
