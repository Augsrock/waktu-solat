export function beep() {
  try {
    const c = new (window.AudioContext || window.webkitAudioContext)();
    [0, 0.35, 0.7].forEach((o) => {
      const s = c.createOscillator(), g = c.createGain();
      s.frequency.value = 660;
      s.connect(g); g.connect(c.destination);
      g.gain.setValueAtTime(0.2, c.currentTime + o);
      g.gain.exponentialRampToValueAtTime(0.001, c.currentTime + o + 0.3);
      s.start(c.currentTime + o); s.stop(c.currentTime + o + 0.3);
    });
  } catch { /* abaikan */ }
}

export function systemNotify(title, body) {
  if (navigator.vibrate) navigator.vibrate([200, 100, 200]);
  if ("Notification" in window && Notification.permission === "granted") {
    try { new Notification(title, { body, tag: title }); } catch { /* abaikan */ }
  }
}
