import { useStore } from './store.jsx';
import { G } from './lib/text.js';

// Các thao tác lưu, gỡ, bỏ; câu thông báo nào cũng đi kèm nút Hoàn tác
export function useActions() {
  const { act } = useStore();
  const now = () => Date.now();
  return {
    wordLearn: (k, pid) => act((d) => { d.words[k] = { ...(d.words[k] || {}), st: 'learn', ts: now(), pid: d.words[k]?.pid || pid, due: 0 }; }, `Đã lưu 「${k}」 vào tab Từ`),
    wordDone: (k) => act((d) => { d.words[k].st = 'done'; d.words[k].ts = now(); }, `Đã chuyển 「${k}」 sang Đã thuộc`),
    wordRemove: (k) => act((d) => { delete d.words[k]; }, `Đã bỏ sao 「${k}」`),
    hlAdd: (h) => act((d) => { d.hls.push({ ...h, id: now(), st: 'learn', ts: now(), due: 0 }); }, 'Đã tô vàng và lưu vào tab Câu'),
    hlSet: (id, st) => act((d) => { const h = d.hls.find((x) => x.id === id); if (h) { h.st = st; h.ts = now(); if (st === 'learn') h.due = 0; } },
      st === 'done' ? 'Đã chuyển câu sang Đã thuộc' : 'Đã đưa câu về tab Câu'),
    hlRemove: (id) => act((d) => { d.hls = d.hls.filter((x) => x.id !== id); }, 'Đã bỏ tô'),
    gramLearn: (id) => act((d) => { d.gram[id] = { ...(d.gram[id] || {}), st: 'learn', ts: now(), due: 0 }; }, `Đã lưu ${G[id].p}`),
    gramDone: (id) => act((d) => { d.gram[id].st = 'done'; d.gram[id].ts = now(); }, `Đã chuyển ${G[id].p} sang Đã thuộc`),
    gramRemove: (id) => act((d) => { delete d.gram[id]; }, `Đã bỏ lưu ${G[id].p}`),
    markRead: (pid, on) => act((d) => { if (on) d.read[pid] = now(); else delete d.read[pid]; }, on ? 'Đã đánh dấu đọc xong' : 'Đã bỏ dấu đọc xong'),
    // Lịch sử tra từ: found = từ có trong kho hay chưa
    lookAdd: (w, found) => act((d) => { d.look = { ...(d.look || {}), [w]: { ts: now(), n: (d.look?.[w]?.n || 0) + 1, found } }; }),
    lookRemove: (w) => act((d) => { d.look = { ...(d.look || {}) }; delete d.look[w]; }, `Đã xoá 「${w}」 khỏi lịch sử tra`),
    lookClear: () => act((d) => { d.look = {}; }, 'Đã xoá lịch sử tra'),
    setSetting: (k, v) => act((d) => { d.settings = { ...d.settings, [k]: v }; }),
    review: (kind, key, item) => act((d) => {
      if (kind === 'w') d.words[key] = item;
      if (kind === 'g') d.gram[key] = item;
      if (kind === 'h') { const i = d.hls.findIndex((x) => x.id === key); if (i >= 0) d.hls[i] = item; }
    }),
  };
}
