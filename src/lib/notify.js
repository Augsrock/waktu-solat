let reminderAudio;

export function getReminderAudio() {
  if (!reminderAudio) {
    reminderAudio = new Audio(`${import.meta.env.BASE_URL}reminder.mp3`);
    reminderAudio.preload = "auto";
  }
  return reminderAudio;
}

export function playReminderSound() {
  const audio = getReminderAudio();
  audio.currentTime = 0;
  return audio.play();
}

export function stopReminderSound() {
  if (!reminderAudio) return;
  reminderAudio.pause();
  reminderAudio.currentTime = 0;
}

export function systemNotify(title, body) {
  if (navigator.vibrate) navigator.vibrate([200, 100, 200]);
  if ("Notification" in window && Notification.permission === "granted") {
    try { new Notification(title, { body, tag: title }); } catch { /* abaikan */ }
  }
}
