import { useEffect, useState } from "react";
import { getReminderAudio, playReminderSound, stopReminderSound } from "../lib/notify.js";

export default function SettingsPanel({ remindMin, setRemindMin, soundOn, setSoundOn, theme, setTheme }) {
  const supported = "Notification" in window;
  const [perm, setPerm] = useState(supported ? Notification.permission : "denied");
  const [soundResult, setSoundResult] = useState(null);
  const [soundPlaying, setSoundPlaying] = useState(false);

  async function enable() {
    if (!supported) return;
    setPerm(await Notification.requestPermission());
  }

  useEffect(() => {
    const audio = getReminderAudio();
    const handlePlay = () => setSoundPlaying(true);
    const handleStop = () => setSoundPlaying(false);
    const handleEnded = () => {
      setSoundPlaying(false);
      setSoundResult({ error: false, text: "Bunyi selesai." });
    };
    setSoundPlaying(!audio.paused);
    audio.addEventListener("play", handlePlay);
    audio.addEventListener("pause", handleStop);
    audio.addEventListener("ended", handleEnded);
    return () => {
      audio.removeEventListener("play", handlePlay);
      audio.removeEventListener("pause", handleStop);
      audio.removeEventListener("ended", handleEnded);
    };
  }, []);

  async function toggleTestSound() {
    if (soundPlaying) {
      stopReminderSound();
      setSoundResult({ error: false, text: "Bunyi dihentikan." });
      return;
    }

    setSoundResult(null);
    try {
      await playReminderSound();
      setSoundResult({ error: false, text: "Bunyi sedang dimainkan. Tekan butang untuk menghentikan." });
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      setSoundResult({ error: true, text: `Gagal memainkan bunyi: ${message}` });
    }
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
        Bunyi peringatan dan masuk waktu
        <input type="checkbox" checked={soundOn} onChange={(e) => setSoundOn(e.target.checked)} />
      </label>
      <button
        className="icon-btn"
        style={{ width: "100%", marginTop: 6 }}
        onClick={toggleTestSound}
        aria-pressed={soundPlaying}
      >
        {soundPlaying ? "⏹️ Hentikan bunyi" : "🔊 Uji bunyi peringatan"}
      </button>
      {soundResult && <div className={`msg${soundResult.error ? " err" : ""}`}>{soundResult.text}</div>}
      <button className="icon-btn" style={{ width: "100%", marginTop: 6 }} onClick={enable} disabled={!supported}>
        {!supported ? "Notifikasi tidak disokong" : perm === "granted" ? "🔔 Notifikasi aktif" : "🔔 Aktifkan notifikasi"}
      </button>
      <div className="msg">Notifikasi hanya berfungsi semasa halaman ini dibuka (tab/PWA).</div>
    </section>
  );
}
