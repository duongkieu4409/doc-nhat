// Video học tiếng Nhật: mỗi file data/video/*.json do GitHub Actions làm từ link trong nguon/
import { parse, PUNCT, V } from './text.js';
import { romaji } from './romaji.js';

// Một câu phụ đề thành các cụm: mỗi cụm có các mảnh chữ (để gắn furigana) và romaji của cả cụm
export function chunks(m) {
  const out = [];
  parse(m).forEach((t) => { (out[t.c] ||= { toks: [] }).toks.push(t); });
  return out.filter(Boolean).map((c) => {
    const ts = c.toks.filter((t) => !PUNCT.test(t.s));
    let r = ts.map((t) => t.r).join('');
    // Trợ từ は, へ ở cuối cụm đọc là wa, e
    if (ts.length > 1 && ts[ts.length - 1].s === 'は') r = r.slice(0, -1) + 'わ';
    if (ts.length > 1 && ts[ts.length - 1].s === 'へ') r = r.slice(0, -1) + 'え';
    return { ...c, ro: romaji(r) };
  });
}

const prep = (v) => ({ ...v, segs: (v.segs || []).map((g) => ({ ...g, ch: chunks(g.m) })) });
const FILES = import.meta.glob('../data/video/*.json', { eager: true, import: 'default' });
// Từ mới routine thêm cho video: { từ: [cách đọc, Hán Việt, nghĩa] }
Object.values(FILES).forEach((f) => { for (const k in f.vocab || {}) if (!V[k]) { const [r, hv, m] = f.vocab[k]; V[k] = { r, hv, m, ex: null }; } });
export const VIDEOS = Object.values(FILES).map(prep).sort((a, b) => b.id.localeCompare(a.id));
export const videoById = (id) => VIDEOS.find((v) => v.id === id);
export { prep };
