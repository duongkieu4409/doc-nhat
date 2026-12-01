// Video trong máy: giữ file và phụ đề trong IndexedDB của trình duyệt, không gửi đi đâu
const open = () => new Promise((ok, no) => {
  const r = indexedDB.open('docnhat-video', 1);
  r.onupgradeneeded = () => r.result.createObjectStore('v', { keyPath: 'id' });
  r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error);
});
const tx = async (mode, fn) => {
  const db = await open();
  return new Promise((ok, no) => {
    const t = db.transaction('v', mode), req = fn(t.objectStore('v'));
    t.oncomplete = () => ok(req?.result); t.onerror = () => no(t.error);
  });
};
export const vidList = () => tx('readonly', (s) => s.getAll()).catch(() => []);
export const vidGet = (id) => tx('readonly', (s) => s.get(id));
export const vidPut = (v) => tx('readwrite', (s) => s.put(v));
export const vidDel = (id) => tx('readwrite', (s) => s.delete(id));
