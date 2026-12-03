import { useCallback, useEffect, useLayoutEffect, useState } from "react";
import NextPrayerCard from "./components/NextPrayerCard.jsx";
import PrayerList from "./components/PrayerList.jsx";
import ZoneSelector from "./components/ZoneSelector.jsx";
import SettingsPanel from "./components/SettingsPanel.jsx";
import Toast from "./components/Toast.jsx";
import { useLocalStorage } from "./hooks/useLocalStorage.js";
import { useNow } from "./hooks/useNow.js";
import { usePrayerData } from "./hooks/usePrayerData.js";
import { useReminders } from "./hooks/useReminders.js";
import { detectZone } from "./lib/zones.js";

export default function App() {
  const [zone, setZone] = useLocalStorage("ws.zone", "SGR01");
  const [remindMin, setRemindMin] = useLocalStorage("ws.remind", 10);
  const [soundOn, setSoundOn] = useLocalStorage("ws.sound", false);
  const [asked, setAsked] = useLocalStorage("ws.zoneSet", false);
  const [theme, setTheme] = useLocalStorage("ws.theme", "system");
  const [showSettings, setShowSettings] = useState(false);
  const [locMsg, setLocMsg] = useState("");
  const [toast, setToast] = useState("");

  useLayoutEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  const now = useNow();
  const { days, loading, error, offline } = usePrayerData(zone);

  useReminders({
    days, now, remindMin, soundOn, resetKey: zone,
    onAlert: (title, body) => setToast(`${title} — ${body}`),
  });

  const detect = useCallback(async () => {
    setLocMsg("Mengesan lokasi…");
    try {
      const r = await detectZone();
      setZone(r.zone);
      setLocMsg(`Lokasi: ${r.place || "dikesan"} → ${r.zone} (${r.name})`);
    } catch (e) {
      setLocMsg(`Tidak dapat mengesan lokasi (${e.message}). Sila pilih zon secara manual.`);
    }
  }, [setZone]);

  // auto-kesan kali pertama
  useEffect(() => {
    if (!asked) { setAsked(true); detect(); }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const dateLine = now.toLocaleDateString("ms-MY", {
    weekday: "long", day: "numeric", month: "long", year: "numeric", timeZone: "Asia/Kuala_Lumpur",
  });

  return (
    <div className="wrap">
      <header>
        <div className="brand">
          <img className="logo" src="./logo.svg" alt="" />
          <div>
            <h1>Waktu Solat</h1>
            <div className="sub">{dateLine} • {zone}</div>
          </div>
        </div>
        <button className="icon-btn" onClick={() => setShowSettings((s) => !s)} aria-label="Tetapan">⚙️</button>
      </header>

      <NextPrayerCard days={days} now={now} />
      <ZoneSelector zone={zone} onChange={setZone} onDetect={detect} message={locMsg} />
      {showSettings && (
        <SettingsPanel
          remindMin={remindMin}
          setRemindMin={setRemindMin}
          soundOn={soundOn}
          setSoundOn={setSoundOn}
          theme={theme}
          setTheme={setTheme}
        />
      )}
      <PrayerList days={days} now={now} />

      {loading && <div className="msg">Memuat turun waktu solat…</div>}
      {offline && <div className="msg">Luar talian – menggunakan data tersimpan.</div>}
      {error && (
        <div className="msg err">
          Gagal mendapatkan data JAKIM ({error}). Pastikan proxy /api/solat berjalan.
        </div>
      )}
      <div className="msg">Sumber data: JAKIM (e-solat.gov.my)</div>
      <footer className="copyright">© {new Date().getFullYear()} Waktu Solat. Hak cipta terpelihara.</footer>
      <Toast text={toast} onClose={() => setToast("")} />
    </div>
  );
}
