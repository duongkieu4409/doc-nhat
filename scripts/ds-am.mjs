// In danh sách câu và từ cần có file âm thanh: node scripts/ds-am.mjs > ds.json
// Mỗi dòng { h: mã file, t: chữ đưa cho giọng đọc }
import fs from 'fs';
import path from 'path';
import { fileURLToPath, pathToFileURL } from 'url';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const imp = (p) => import(pathToFileURL(path.join(root, p)).href);
const { amKey } = await imp('src/lib/amkey.js');
const { V } = await imp('src/data/vocab.js');
const { PASSAGES } = await imp('src/data/passages.js');
const vocab = { ...V }, paras = PASSAGES.map((p) => p.paras);
for (const f of fs.readdirSync(path.join(root, 'src/data/bai')).filter((f) => f.endsWith('.js'))) {
  const m = (await imp('src/data/bai/' + f)).default;
  Object.assign(vocab, m.vocab || {});
  paras.push(m.passage.paras);
}
// Chữ của câu đúng như web ghép từ các mảnh: bỏ cách đọc, mã ngữ pháp và dấu /
const plain = (m) => m.replace(/\[([^:\]]*)[^\]]*\]/g, '$1').replace(/\{([^:}]*)[^}]*\}/g, '$1').replace(/\//g, '');
const out = new Map();
// Câu hội thoại: không đọc tên người nói đứng trước dấu ：
const say = (t) => t.replace(/^[^「」：。]{1,12}：/, '');
for (const ps of paras) for (const para of ps) for (const s of para) { const t = plain(s.m).trim(); out.set(amKey(t), say(t)); }
// Từ: mã theo từ gốc, đọc theo cách đọc để giọng máy không đọc nhầm kanji
for (const k in vocab) { const r = Array.isArray(vocab[k]) ? vocab[k][0] : vocab[k].r; out.set(amKey(k), r || k); }
// Tab Luyện phát âm: câu mẫu trọng âm và từ trong các cặp âm dễ nhầm
const { ACCENT, PAIRS } = await imp('src/data/phat-am.js');
for (const g of ACCENT) for (const it of g.items) out.set(amKey(it.s), it.s);
for (const g of PAIRS) for (const pair of g.items) for (const it of pair) { const t = it.r || it.w; out.set(amKey(t), t); }
// Tab Câu thông dụng và BJT: đọc câu (bỏ cách đọc [漢字:よみ]), giống chữ web đưa cho speak()
const tran = (j) => j.replace(/\[([^:\]]+):[^\]]+\]/g, '$1');
const docJson = (p) => { try { return JSON.parse(fs.readFileSync(path.join(root, p), 'utf8')); } catch { return {}; } };
for (const c of docJson('src/data/cau.json').cau || []) for (const j of [c.j, c.dap?.j]) if (j) { const t = tran(j); out.set(amKey(t), t); }
const { tachVe } = await imp('src/lib/ve.js');
for (const c of docJson('src/data/shadow.json').cau || []) for (const j of [c.j, c.th, ...tachVe(c.j)]) { const t = tran(j); out.set(amKey(t), t); }
for (const q of docJson('src/data/bjt.json').q || []) if (q.phan !== 'doc') for (const j of [q.bai, ...(q.phan === 'nghe' ? q.chon : [])]) { const t = tran(j).replace(/\n/g, ''); out.set(amKey(t), t); }
process.stdout.write(JSON.stringify([...out].map(([h, t]) => ({ h, t }))));
