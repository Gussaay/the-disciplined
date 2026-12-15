// Board-of-directors message notifications (2026-12-14): poll the office
// signal while the app runs (foreground or background) and notify for
// every new message, native local notification on Android, web
// Notification otherwise.
import { isNative } from './native';
import { read } from './store';

const SERVER = 'https://us-central1-disciplined-3e309.cloudfunctions.net/office';
let lastLatest = null;
let timer = null;

async function notify(title, body) {
  if (isNative) {
    try {
      const { LocalNotifications } = await import('@capacitor/local-notifications');
      let p = await LocalNotifications.checkPermissions();
      if (p.display !== 'granted') p = await LocalNotifications.requestPermissions();
      if (p.display !== 'granted') return;
      await LocalNotifications.schedule({
        notifications: [{
          id: 9000 + Math.floor(Math.random() * 900),
          title, body,
          schedule: { at: new Date(Date.now() + 500) },
          channelId: 'alert',
        }],
      });
      return;
    } catch { /* fall through to web */ }
  }
  if ('Notification' in window && Notification.permission === 'granted') {
    new Notification(title, { body });
  }
}

async function check() {
  try {
    const signal = await (await fetch(`${SERVER}/signal`)).json();
    if (!signal.latest) return;
    if (lastLatest === null) { lastLatest = signal.latest; return; }
    if (signal.latest === lastLatest) return;
    lastLatest = signal.latest;
    const secret = read('officeSecret');
    let body = 'رسالة جديدة في اجتماع مجلس الإدارة';
    if (secret) {
      const j = await (await fetch(`${SERVER}/replies`, {
        headers: { 'x-office-secret': secret },
      })).json();
      const last = (j.replies || []).slice(-1)[0];
      if (last?.text) body = String(last.text).slice(0, 140);
    }
    await notify('👑 اجتماع مجلس الإدارة', body);
  } catch { /* offline: next tick */ }
}

export function startBoardNotifications() {
  if (timer) return;
  if ('Notification' in window && Notification.permission === 'default') {
    Notification.requestPermission();
  }
  check();
  timer = setInterval(check, 30000);
}
