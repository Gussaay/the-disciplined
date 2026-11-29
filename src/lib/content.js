// Shared app content in the Realtime Database, node `content/<key>`.
//
// Content (the shadow-video library today; lessons, gym tools and foods
// follow the same road) is DATA, not code: it is read by every install
// straight from the database, cached on the device, and can be updated
// from the in-app admin page — no app release needed. The bundled copy
// is only the fallback for a first run or an offline start.
//
// Rules (database.rules.json): `content` is world-readable and writable
// only by accounts listed under `admins/<uid>`; the first admin claims
// the seat from the admin page while no admin exists yet.
import { useEffect, useState } from 'react';
import { onValue, ref, set } from 'firebase/database';
import { db } from '../firebase';

const cacheKey = (key) => `td:content:${key}`;

export function cachedContent(key) {
  try {
    const raw = localStorage.getItem(cacheKey(key));
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function storeCache(key, value) {
  try {
    localStorage.setItem(cacheKey(key), JSON.stringify(value));
  } catch { /* a full cache must never break content */ }
}

/** Firebase returns dense arrays as arrays and sparse ones as objects;
 *  normalise anything list-shaped into a real array. */
export const asArray = (v) => (Array.isArray(v) ? v : v && typeof v === 'object' ? Object.values(v) : []);

/** Live content for `key`: cached value first, then the database value
 *  whenever it changes; `fallback` until either exists. */
export function useContent(key, fallback) {
  const [value, setValue] = useState(() => cachedContent(key) ?? fallback);
  useEffect(() => {
    if (!db) return undefined;
    const stop = onValue(
      ref(db, `content/${key}`),
      (snap) => {
        const v = snap.val();
        if (v != null) {
          storeCache(key, v);
          setValue(v);
        }
      },
      () => {},
    );
    return () => stop();
  }, [key]);
  return value;
}

/** Publish a whole content node. Admin accounts only — the database
 *  rules refuse anyone else, and the refusal surfaces as a rejection. */
export async function publishContent(key, value) {
  if (!db) throw new Error('Cloud is not configured in this build');
  await set(ref(db, `content/${key}`), value);
}

/** True while the signed-in account is listed under `admins/<uid>`. */
export function useIsAdmin(uid) {
  const [admin, setAdmin] = useState(false);
  useEffect(() => {
    if (!db || !uid) {
      setAdmin(false);
      return undefined;
    }
    const stop = onValue(
      ref(db, `admins/${uid}`),
      (snap) => setAdmin(snap.val() === true),
      () => setAdmin(false),
    );
    return () => stop();
  }, [uid]);
  return admin;
}

/** Claim the admin seat. The rules allow this only for your own uid and
 *  only while no admin exists yet (or when an admin adds you). */
export async function claimAdmin(uid) {
  if (!db || !uid) throw new Error('Not signed in');
  await set(ref(db, `admins/${uid}`), true);
}
