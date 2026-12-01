import { V } from '../data/vocab.js';
import { G } from '../data/grammar.js';
import { PASSAGES as BASE, SOON } from '../data/passages.js';

// Mỗi file trong data/bai là một bài: { passage, vocab, grammar }
const FILES = Object.values(import.meta.glob('../data/bai/*.js', { eager: true })).map((m) => m.default);
FILES.forEach((f) => {
  for (const k in f.vocab || {}) { const [r, hv, m, ex] = f.vocab[k]; V[k] = { r, hv, m, ex: ex || null }; }
  Object.assign(G, f.grammar || {});
});
export const LEVELS = ['N5', 'N4', 'N3', 'N2', 'N1'];
const ORDER = { N5: 0, N4: 1, N3: 2, N2: 3, N1: 4 }, DIFF = { 'Dễ': 0, 'Trung bình': 1, 'Khó': 2 };
const RAW = [...BASE, ...FILES.map((f) => f.passage)]
  .sort((x, y) => ORDER[x.lv] - ORDER[y.lv] || DIFF[x.diff] - DIFF[y.diff] || Number(x.id.slice(1)) - Number(y.id.slice(1)));

export const PUNCT = /[、。「」『』！？：…\s]/;

// Tách cú pháp bài đọc thành từng mảnh (token)
export function parse(m) {
  const out = [];
  let c = 0, i = 0;
  while (i < m.length) {
    const ch = m[i];
    if (ch === '/') { c++; i++; continue; }
    if (ch === '[' || ch === '{') {
      const j = m.indexOf(ch === '[' ? ']' : '}', i);
      const p = m.slice(i + 1, j).split(':');
      if (ch === '[') out.push({ s: p[0], r: p[1], v: p[2] || p[0], c });
      else out.push(p.length === 2 ? { s: p[0], r: p[0], gr: p[1], c } : { s: p[0], r: p[1], gr: p[2], c });
      i = j + 1; continue;
    }
    out.push({ s: ch, r: ch, c }); i++;
  }
  return out;
}

export const PASSAGES = RAW.map((raw) => {
  const p = { ...raw, toks: [], sents: [] };
  raw.paras.forEach((para, pi) => para.forEach((sd) => {
    const si = p.sents.length, start = p.toks.length;
    parse(sd.m).forEach((t) => { t.si = si; t.pi = pi; t.g = p.toks.length; p.toks.push(t); });
    p.sents.push({ c: sd.c, t: sd.t, pi, start, end: p.toks.length });
  }));
  return p;
});
export { SOON, V, G };
// Phụ đề video cũng được dựng thành dạng bài (mã bắt đầu bằng v-) để tô, gắn sao như bài đọc
export const EXTRA = new Map();
export const byId = (id) => PASSAGES.find((p) => p.id === id) || EXTRA.get(id);

// Nghĩa và cách đọc của đoạn được chọn (từ mảnh a đến b)
export function describe(p, a, b) {
  const ts = p.toks.slice(a, b + 1);
  const text = ts.map((t) => t.s).join('');
  const reading = ts.map((t) => t.r).join('');
  const sis = [...new Set(ts.map((t) => t.si))];
  if (sis.length > 1) return { text, reading, meaning: sis.map((i) => p.sents[i].t).join(' '), full: null };
  const s = p.sents[sis[0]];
  const core = p.toks.slice(s.start, s.end).filter((t) => !PUNCT.test(t.s));
  const sel = ts.filter((t) => !PUNCT.test(t.s));
  if (sel.length >= core.length) return { text, reading, meaning: s.t, full: null };
  if (sel.length === 1 && sel[0].v && V[sel[0].v]) return { text, reading, meaning: V[sel[0].v].m, full: s.t };
  if (sel.length === 1 && sel[0].gr) return { text, reading, meaning: G[sel[0].gr].m, full: s.t };
  const cs = [...new Set(sel.map((t) => t.c))];
  const part = cs.map((c) => s.c[c]).filter(Boolean).join(' ');
  if (part) return { text, reading, meaning: part, full: s.t };
  // Chưa có nghĩa từng cụm (phụ đề video mới): ghép nghĩa các từ có trong kho
  const ws = [...new Set(sel.filter((t) => t.v && V[t.v]).map((t) => t.v))].map((k) => `${k}: ${V[k].m}`);
  return { text, reading, meaning: ws.length ? ws.join(' · ') : 'Đoạn này chưa có nghĩa riêng, routine 6:00 sáng sẽ thêm.', full: s.t || null };
}

export function findRange(p, str) {
  const txt = p.toks.map((t) => t.s).join('');
  const at = txt.indexOf(str);
  if (at < 0) return null;
  let pos = 0, a = -1, b = -1;
  for (const t of p.toks) {
    const e = pos + t.s.length;
    if (a < 0 && e > at) a = t.g;
    if (e >= at + str.length) { b = t.g; break; }
    pos = e;
  }
  return [a, b];
}

// Câu trong bài có chứa mẫu ngữ pháp
export function grammarSentence(id) {
  for (const p of PASSAGES) {
    const t = p.toks.find((x) => x.gr === id);
    if (t) { const s = p.sents[t.si]; return { p, toks: p.toks.slice(s.start, s.end) }; }
  }
  return null;
}

export const norm = (s) => String(s || '').toLowerCase().normalize('NFC');
