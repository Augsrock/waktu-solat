package com.service.web;   // ubah mengikut package projek anda

import java.io.ByteArrayOutputStream;
import java.io.InputStream;
import java.io.OutputStream;
import java.net.HttpURLConnection;
import java.net.URL;
import java.net.URLEncoder;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.ConcurrentMap;
import java.util.regex.Pattern;

import javax.net.ssl.HttpsURLConnection;
import javax.net.ssl.SSLContext;

import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.RequestParam;

/**
 * Proxy untuk JAKIM e-Solat API supaya pelayar tidak terkena sekatan CORS.
 * Java 7 / Spring MVC. Endpoint: GET /api/solat?zone=SGR01&period=week
 *                                GET /api/solat?zone=SGR01&period=duration&datestart=2026-12-03&dateend=2026-12-10
 */
@Controller
public class SolatProxyController {

    private static final String JAKIM =
            "https://www.e-solat.gov.my/index.php?r=esolatApi/takwimsolat";
    private static final Pattern ZONE = Pattern.compile("^[A-Z]{3}\\d{2}$");
    private static final Pattern PERIOD = Pattern.compile("^(today|week|month|year|duration)$");
    private static final Pattern DATE = Pattern.compile("^\\d{4}-\\d{2}-\\d{2}$");
    private static final long CACHE_MS = 30 * 60 * 1000L;

    private static final class Entry {
        final String body; final long at;
        Entry(String body, long at) { this.body = body; this.at = at; }
    }
    private final ConcurrentMap<String, Entry> cache = new ConcurrentHashMap<String, Entry>();

    @RequestMapping(value = "/api/solat", method = RequestMethod.GET)
    public ResponseEntity<String> solat(
            @RequestParam("zone") String zone,
            @RequestParam(value = "period", defaultValue = "week") String period,
            @RequestParam(value = "datestart", required = false) String dateStart,
            @RequestParam(value = "dateend", required = false) String dateEnd) {

        org.springframework.http.HttpHeaders h = new org.springframework.http.HttpHeaders();
        h.setContentType(new MediaType("application", "json", java.nio.charset.Charset.forName("UTF-8")));

        if (!ZONE.matcher(zone).matches() || !PERIOD.matcher(period).matches()) {
            return new ResponseEntity<String>("{\"error\":\"parameter tidak sah\"}", h, HttpStatus.BAD_REQUEST);
        }
        boolean duration = "duration".equals(period);
        if (duration && (dateStart == null || dateEnd == null
                || !DATE.matcher(dateStart).matches() || !DATE.matcher(dateEnd).matches())) {
            return new ResponseEntity<String>("{\"error\":\"datestart/dateend tidak sah\"}", h, HttpStatus.BAD_REQUEST);
        }

        String key = zone + "|" + period + "|" + dateStart + "|" + dateEnd;
        Entry e = cache.get(key);
        if (e != null && System.currentTimeMillis() - e.at < CACHE_MS) {
            return new ResponseEntity<String>(e.body, h, HttpStatus.OK);
        }

        try {
            String url = JAKIM + "&period=" + period + "&zone=" + URLEncoder.encode(zone, "UTF-8");
            HttpURLConnection c = (HttpURLConnection) new URL(url).openConnection();
            if (c instanceof HttpsURLConnection) {
                // Java 7 tidak aktifkan TLS 1.2 secara lalai untuk klien
                SSLContext ctx = SSLContext.getInstance("TLSv1.2");
                ctx.init(null, null, null);
                ((HttpsURLConnection) c).setSSLSocketFactory(ctx.getSocketFactory());
            }
            c.setConnectTimeout(8000);
            c.setReadTimeout(15000);
            c.setRequestProperty("User-Agent", "Mozilla/5.0 (WaktuSolatPortal)");
            c.setRequestProperty("Accept", "application/json");

            if (duration) {
                String form = "datestart=" + dateStart + "&dateend=" + dateEnd;
                c.setRequestMethod("POST");
                c.setDoOutput(true);
                c.setRequestProperty("Content-Type", "application/x-www-form-urlencoded");
                OutputStream os = c.getOutputStream();
                try { os.write(form.getBytes("UTF-8")); } finally { os.close(); }
            } else {
                c.setRequestMethod("GET");
            }

            int code = c.getResponseCode();
            InputStream in = code >= 400 ? c.getErrorStream() : c.getInputStream();
            ByteArrayOutputStream out = new ByteArrayOutputStream();
            if (in != null) {
                try {
                    byte[] buf = new byte[4096]; int n;
                    while ((n = in.read(buf)) != -1) out.write(buf, 0, n);
                } finally { in.close(); }
            }
            String body = out.toString("UTF-8");
            if (code == 200 && body.contains("prayerTime")) {
                cache.put(key, new Entry(body, System.currentTimeMillis()));
                return new ResponseEntity<String>(body, h, HttpStatus.OK);
            }
            // guna data lama jika JAKIM bermasalah
            if (e != null) return new ResponseEntity<String>(e.body, h, HttpStatus.OK);
            return new ResponseEntity<String>("{\"error\":\"JAKIM " + code + "\"}", h, HttpStatus.BAD_GATEWAY);
        } catch (Exception ex) {
            if (e != null) return new ResponseEntity<String>(e.body, h, HttpStatus.OK);
            return new ResponseEntity<String>("{\"error\":\"proxy gagal\"}", h, HttpStatus.BAD_GATEWAY);
        }
    }
}
