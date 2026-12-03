import { useState } from "react";

export default function SettingsPanel({ remindMin, setRemindMin, soundOn, setSoundOn, theme, setTheme }) {
  const supported = "Notification" in window;
  const [perm, setPerm] = useState(supported ? Notification.permission : "denied");

  async function enable() {
    if (!supported) return;
    setPerm(await Notification.requestPermission());
  }

  return (
    <section className="card panel">
      <label>
        Tema
        <select value={theme} onChange={(e) => setTheme(e.target.value)}>
          <option value="system">Ikut peranti</option>
          <option value="light">Cerah</option>
          <option value="dark">Gelap</option>
        </select>
      </label>
      <label>
        Peringatan sebelum waktu
        <select value={remindMin} onChange={(e) => setRemindMin(+e.target.value)}>
          <option value={0}>Tiada</option>
          <option value={5}>5 minit</option>
          <option value={10}>10 minit</option>
          <option value={15}>15 minit</option>
          <option value={30}>30 minit</option>
        </select>
      </label>
      <label>
        Bunyi pada masuk waktu
        <input type="checkbox" checked={soundOn} onChange={(e) => setSoundOn(e.target.checked)} />
      </label>
      <button className="icon-btn" style={{ width: "100%", marginTop: 6 }} onClick={enable} disabled={!supported}>
        {!supported ? "Notifikasi tidak disokong" : perm === "granted" ? "🔔 Notifikasi aktif" : "🔔 Aktifkan notifikasi"}
      </button>
      <div className="msg">Notifikasi hanya berfungsi semasa halaman ini dibuka (tab/PWA).</div>
    </section>
  );
}
