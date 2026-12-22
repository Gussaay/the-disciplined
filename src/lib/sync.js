// Cloud backup: each saved key is mirrored to users/<uid>/data/<key> as
// { json, t }. The newer side wins per key, so two devices converge on the
// last change. Values travel as JSON text because the Realtime Database drops
// empty arrays and refuses some key characters (dates with dots, etc.).
import { onValue, ref, set } from 'firebase/database';
import { db } from '../firebase';
import { SYNC_KEYS, changedAt, claimFor, onLocalChange, read, resolve, write } from './store';
import { convertGymStoreValue } from './dumbbellWeights';

export function startSync(uid) {
  if (!db || !uid) return () => {};
  // Another account's records left on this device are cleared before anything
  // is compared, so they are never uploaded into this account.
  claimFor(uid);
  const node = (key) => ref(db, `users/${uid}/data/${key}`);
  const push = (key, value, t) =>
    set(node(key), value === undefined ? null : { json: JSON.stringify(value), t }).catch(() => {});

  const stops = SYNC_KEYS.map((key) =>
    onValue(node(key), (snap) => {
      const remote = snap.val();
      const action = resolve(changedAt(key), read(key) !== undefined, remote);
      if (action === 'pull') {
        try {
          const incoming = JSON.parse(remote.json);
          const converted = convertGymStoreValue(key, incoming);
          // An old combined-dumbbell record arriving from another device is
          // converted and written locally at once, so sync pushes the
          // per-dumbbell version back instead of restoring the old total.
          if (converted !== incoming) write(key, converted);
          else write(key, incoming, Number(remote.t));
        } catch { /* a damaged record is ignored; the local copy stays */ }
      } else if (action === 'push') {
        push(key, read(key), changedAt(key));
      }
    }, () => {}),
  );
  const stopLocal = onLocalChange((key, value, t) => {
    if (SYNC_KEYS.includes(key)) push(key, value, t);
  });
  return () => {
    stops.forEach((stop) => stop());
    stopLocal();
  };
}
