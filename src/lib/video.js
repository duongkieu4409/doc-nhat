// Video học tiếng Nhật: mỗi file data/video/*.json do GitHub Actions làm từ link trong nguon/
import { parse, PUNCT } from './text.js';
import { romaji } from './romaji.js';

// Một câu phụ đề thành các cụm: mỗi cụm có các mảnh chữ (để gắn furigana) và romaji của cả cụm
export function chunks(m) {
  const out = [];
  parse(m).forEach((t) => { (out[t.c] ||= { toks: [] }).toks.push(t); });
  return out.filter(Boolean).map((c) => ({ ...c, ro: romaji(c.toks.filter((t) => !PUNCT.test(t.s)).map((t) => t.r).join('')) }));
}

const prep = (v) => ({ ...v, segs: (v.segs || []).map((g) => ({ ...g, ch: chunks(g.m) })) });
const FILES = import.meta.glob('../data/video/*.json', { eager: true, import: 'default' });
export const VIDEOS = Object.values(FILES).map(prep).sort((a, b) => b.id.localeCompare(a.id));
export const videoById = (id) => VIDEOS.find((v) => v.id === id);
export { prep };
