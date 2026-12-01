import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import { cloudOn, watchUser, loadCloud, saveCloud } from './lib/firebase.js';

const EMPTY = { words: {}, hls: [], gram: {}, read: {}, look: {}, settings: { palette: 'washi', mode: 'auto' } };
const keyFor = (uid) => `docnhat-v1-${uid || 'local'}`;

function readLocal(uid) {
  try { const raw = localStorage.getItem(keyFor(uid)); if (raw) return { ...EMPTY, ...JSON.parse(raw) }; } catch (e) { /* bỏ qua */ }
  return structuredClone(EMPTY);
}
function writeLocal(uid, s) { try { localStorage.setItem(keyFor(uid), JSON.stringify(s)); } catch (e) { /* bỏ qua */ } }

const Ctx = createContext(null);

export function StoreProvider({ children }) {
  const [user, setUser] = useState(undefined); // undefined = đang kiểm tra, null = chưa đăng nhập
  const [S, setS] = useState(() => readLocal(null));
  const [ready, setReady] = useState(!cloudOn);
  const [syncErr, setSyncErr] = useState(false);
  const [toast, setToast] = useState(null);
  const uidRef = useRef(null);
  const saveT = useRef(0);

  useEffect(() => watchUser(async (u) => {
    setUser(u);
    if (!u) { uidRef.current = null; if (cloudOn) setReady(false); return; }
    uidRef.current = u.uid;
    const local = readLocal(u.uid);
    setS(local); setReady(true);
    try {
      const cloud = await loadCloud(u.uid);
      if (cloud) { const merged = { ...EMPTY, ...cloud }; setS(merged); writeLocal(u.uid, merged); }
      else await saveCloud(u.uid, local);
      setSyncErr(false);
    } catch (e) { setSyncErr(true); }
  }), []);

  // Lưu trên máy ngay, lưu lên tài khoản sau 0,8 giây
  const persist = useCallback((next) => {
    const uid = uidRef.current;
    writeLocal(uid, next);
    if (!cloudOn || !uid) return;
    clearTimeout(saveT.current);
    saveT.current = setTimeout(() => {
      saveCloud(uid, next).then(() => setSyncErr(false), () => setSyncErr(true));
    }, 800);
  }, []);

  // Mọi thay đổi đi qua act(); có msg thì hiện thông báo kèm nút Hoàn tác
  const act = useCallback((fn, msg) => {
    setS((prev) => {
      const next = structuredClone(prev);
      fn(next);
      persist(next);
      if (msg) setToast({ id: Date.now(), msg, prev });
      return next;
    });
  }, [persist]);

  const undo = useCallback(() => {
    setToast((t) => {
      if (t?.prev) { setS(t.prev); persist(t.prev); }
      return null;
    });
  }, [persist]);

  const value = { S, act, user, ready, syncErr, toast, setToast, undo };
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export const useStore = () => useContext(Ctx);
