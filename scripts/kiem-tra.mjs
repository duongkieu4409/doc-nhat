// Kiểm tra dữ liệu bài đọc: node scripts/kiem-tra.mjs
// Báo lỗi nếu thiếu từ, thiếu ngữ pháp, lệch số cụm, trùng mã bài, trùng mã ngữ pháp, định nghĩa lại từ đã có.
import fs from 'fs';
import path from 'path';
import { fileURLToPath, pathToFileURL } from 'url';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const imp = (p) => import(pathToFileURL(path.join(root, p)).href);
const { V } = await imp('src/data/vocab.js');
const { kanjiSo } = await imp('src/lib/so.js');
const { G } = await imp('src/data/grammar.js');
const { PASSAGES } = await imp('src/data/passages.js');
let err = 0;
// --ci: chỉ dừng khi lỗi làm hỏng web; từ hoặc mã ngữ pháp trùng giữa các bài chỉ cảnh báo (bài sau ghi đè)
const CI = process.argv.includes('--ci');
const bad = (...a) => { err++; console.log('LỖI', ...a); };
const dup = (...a) => { if (CI) console.log('CẢNH BÁO', ...a); else bad(...a); };
const vFrom = Object.fromEntries(Object.keys(V).map((k) => [k, 'vocab.js']));
const gFrom = Object.fromEntries(Object.keys(G).map((k) => [k, 'grammar.js']));
const all = PASSAGES.map((p) => ({ p, f: 'passages.js' }));
const files = fs.readdirSync(path.join(root, 'src/data/bai')).filter((f) => f.endsWith('.js')).sort();
for (const f of files) {
  const m = (await imp('src/data/bai/' + f)).default;
  if (!m?.passage) { bad(f, 'không có passage'); continue; }
  for (const k in m.vocab || {}) {
    if (vFrom[k]) dup(f, `từ "${k}" đã có trong ${vFrom[k]}, xoá định nghĩa trùng`);
    vFrom[k] = f;
    const [r, hv, mm, ex] = m.vocab[k];
    if (!r || !hv || !mm) bad(f, `từ "${k}" thiếu cách đọc, Hán Việt hoặc nghĩa`);
    if (ex && (!Array.isArray(ex) || ex.some((e) => e.length !== 2))) bad(f, `từ "${k}" sai dạng câu ví dụ`);
    V[k] = { r };
  }
  for (const g in m.grammar || {}) { if (gFrom[g]) dup(f, `mã ngữ pháp ${g} đã dùng ở ${gFrom[g]}`); gFrom[g] = f; G[g] = m.grammar[g]; }
  all.push({ p: m.passage, f });
}
const ids = {};
let n = 0;
for (const { p, f } of all) {
  if (ids[p.id]) bad(f, `mã bài ${p.id} trùng với ${ids[p.id]}`);
  ids[p.id] = f;
  // Bài đọc hiểu: mỗi câu hỏi có q, qv, 4 lựa chọn [tiếng Nhật, dịch], đáp án 0-3, giải thích
  (p.qs || []).forEach((q, i) => {
    if (!q.q || !q.qv || !q.why || q.o?.length !== 4 || q.o.some((o) => o.length !== 2 || !o[0] || !o[1]) || !(q.a >= 0 && q.a <= 3)) bad(f, `câu hỏi ${i + 1} thiếu phần hoặc sai dạng`);
  });
  if (!['N5', 'N4', 'N3', 'N2', 'N1'].includes(p.lv) || !['Dễ', 'Trung bình', 'Khó'].includes(p.diff)) bad(f, 'lv hoặc diff sai');
  for (const para of p.paras) for (const s of para) {
    n++;
    let c = 0;
    for (const t of s.m.matchAll(/\[([^\]]+)\]|\{([^}]+)\}|\//g)) {
      if (t[0] === '/') { c++; continue; }
      if (t[1]) { const q = t[1].split(':'); if (q.length < 2) bad(f, 'thiếu cách đọc', t[0]); const key = q[2] || q[0]; if (!V[key]) bad(f, 'thiếu từ', key); }
      if (t[1]) { const q = t[1].split(':'); const so = kanjiSo(q[0], q[1]); if (so !== q[0]) bad(f, `số viết bằng chữ số: ${q[0]} thành ${so}`); }
      if (t[2]) { const q = t[2].split(':'); if (!G[q[q.length - 1]]) bad(f, 'thiếu ngữ pháp', t[0]); }
    }
    if (/[[\]{}]/.test(s.m.replace(/\[[^\]]+\]|\{[^}]+\}/g, ''))) bad(f, 'ngoặc không khớp', s.m.slice(0, 20));
    const naked = s.m.replace(/\[[^\]]+\]|\{[^}]+\}/g, '').match(/[\u4e00-\u9fff々]+/g);
    if (naked) bad(f, 'kanji chưa có cách đọc:', naked.join(' '), '|', s.t.slice(0, 30));
    if (c + 1 !== s.c.length) bad(f, `lệch cụm: ${c + 1} cụm nhưng ${s.c.length} nghĩa`, s.t.slice(0, 30));
    if (!s.t) bad(f, 'thiếu bản dịch câu');
  }
}
const count = {};
all.forEach(({ p }) => { const k = `${p.lv} ${p.diff}`; count[k] = (count[k] || 0) + 1; });
console.log(`${all.length} bài, ${n} câu, ${Object.keys(V).length} từ, ${Object.keys(G).length} ngữ pháp`);
console.log('Số bài theo mức:', JSON.stringify(count));
console.log('Mã bài lớn nhất:', Math.max(...all.map(({ p }) => +p.id.slice(1))), '· Mã ngữ pháp lớn nhất:', Math.max(...Object.keys(G).map((g) => +g.slice(1))));
if (err) { console.log(`${err} lỗi`); process.exit(1); }
console.log('0 lỗi');
