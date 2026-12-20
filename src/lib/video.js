// Video học tiếng Nhật: mỗi file data/video/*.json do GitHub Actions làm từ link trong nguon/
// Phụ đề được dựng thành dạng bài đọc (mã v-...) để tô, gắn sao, ghi chú giống phần Đọc
import { parse, PUNCT, V, EXTRA } from './text.js';
import { romaji } from './romaji.js';
import { vidList } from './vidstore.js';

// Từ mới routine thêm cho video: { từ: [cách đọc, Hán Việt, nghĩa] }
const FILES = import.meta.glob('../data/video/*.json', { eager: true, import: 'default' });
Object.values(FILES).forEach((f) => { for (const k in f.vocab || {}) if (!V[k]) { const [r, hv, m] = f.vocab[k]; V[k] = { r, hv, m, ex: null }; } });

const KANJI = /[一-鿿々]/;
// Gộp các mảnh liền nhau thành từ có trong kho (容疑 + 者 = 容疑者), lấy từ dài nhất trước
function merge(ts) {
  const out = [];
  for (let i = 0; i < ts.length;) {
    let hit = null;
    for (let j = ts.length; j > i + 1 && !hit; j--) {
      const part = ts.slice(i, j);
      if (part.some((x) => x.c !== ts[i].c || x.gr) || !part.some((x) => KANJI.test(x.s))) continue;
      const head = part.slice(0, -1).map((x) => x.s).join(''), last = part[part.length - 1];
      const k = [head + last.s, head + (last.v || last.s)].find((x) => V[x]);
      if (k) hit = { s: part.map((x) => x.s).join(''), r: part.map((x) => x.r).join(''), v: k, c: ts[i].c, n: part.length };
    }
    if (hit) { out.push(hit); i += hit.n; } else { out.push(ts[i]); i++; }
  }
  return out;
}

// Romaji cho một cụm; trợ từ は, へ ở cuối cụm đọc là wa, e
function ro(toks) {
  const ts = toks.filter((t) => !PUNCT.test(t.s));
  let r = ts.map((t) => t.r).join('');
  if (ts.length > 1 && ts[ts.length - 1].s === 'は') r = r.slice(0, -1) + 'わ';
  if (ts.length > 1 && ts[ts.length - 1].s === 'へ') r = r.slice(0, -1) + 'え';
  return romaji(r);
}

// ma: mã bài dựng ra, mặc định v-<mã video>; tab Câu thông dụng dùng c-<mã câu>
export function prep(v, ma = 'v-' + v.id) {
  const p = { id: ma, vid: v.id, title: v.title || v.name || '', vt: '', lv: 'Video', diff: '', genre: 'Video', paras: [], toks: [], sents: [] };
  const segs = (v.segs || []).map((g, si) => {
    const start = p.toks.length;
    merge(parse(g.m)).forEach((t) => { t.si = si; t.pi = si; t.g = p.toks.length; p.toks.push(t); });
    p.sents.push({ c: g.c || [], t: g.t, pi: si, start, end: p.toks.length });
    p.paras.push([g]);
    const ch = [];
    p.toks.slice(start).forEach((t) => { (ch[t.c] ||= { toks: [] }).toks.push(t); });
    return { ...g, ch: ch.filter(Boolean).map((c) => ({ ...c, ro: ro(c.toks) })) };
  });
  EXTRA.set(p.id, p);
  return { ...v, segs, p };
}

export const VIDEOS = Object.values(FILES).map(prep).sort((a, b) => b.id.localeCompare(a.id));
export const videoById = (id) => VIDEOS.find((v) => v.id === id);

// Video trong máy: dựng sẵn để tab Câu, Từ tìm được đoạn đã tô trong các video này
if (typeof indexedDB !== 'undefined') vidList().then((a) => a.forEach((m) => { if (!videoById(m.id)) prep({ id: m.id, name: m.name, segs: m.segs }); }));
