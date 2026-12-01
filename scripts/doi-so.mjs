// Đổi số chữ Hán sang chữ số trong mọi file bài: node scripts/doi-so.mjs
// Đổi chữ hiển thị trong [chữ:cách đọc:từ gốc], từ gốc, khoá vocab, câu ví dụ và tên bài; cách đọc giữ nguyên
import fs from 'fs';
import path from 'path';
import { fileURLToPath, pathToFileURL } from 'url';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const { kanjiSo } = await import(pathToFileURL(path.join(root, 'src/lib/so.js')).href);
const files = [...fs.readdirSync(path.join(root, 'src/data/bai')).map((f) => 'src/data/bai/' + f), 'src/data/vocab.js', 'src/data/grammar.js', 'src/data/passages.js'];
let n = 0;
for (const f of files) {
  const fp = path.join(root, f), src = fs.readFileSync(fp, 'utf8');
  // Khoá vocab: 'từ': ['cách đọc', ...] đổi theo cách đọc của chính nó (一時 いちじ, 十分 じゅうぶn giữ nguyên)
  const keyed = src.replace(/(['"])((?:(?!\1)[^\\\n]|\\.)*)\1(\s*:\s*\[\s*)(['"])([^'"]*)\4/g, (all, q, key, mid, q2, r) => {
    const k2 = kanjiSo(key, r);
    if (k2 !== key) n++;
    return `${q}${k2}${q}${mid}${q2}${r}${q2}`;
  });
  const out = keyed.replace(/(['"])((?:(?!\1)[^\\\n]|\\.)*)\1/g, (all, q, str, off, whole) => {
    if (/^\s*:/.test(whole.slice(off + all.length))) return all; // khoá đã xử lý ở trên
    let t;
    if (str.includes('[') || str.includes('{')) {
      // Câu bài đọc: chỉ đổi trong các mảnh [chữ:đọc] và [chữ:đọc:gốc]
      t = str.replace(/\[([^\]\[:]+):([^\]\[:]+)(?::([^\]\[:]+))?\]/g, (m, a, r, v) => {
        const a2 = kanjiSo(a, r), v2 = v ? kanjiSo(v, r) : null;
        if (a2 === a && (!v || v2 === v)) return m;
        return v ? `[${a2}:${r}:${v2}]` : `[${a2}:${r}]`;
      });
    } else t = kanjiSo(str);
    if (t !== str) n++;
    return `${q}${t}${q}`;
  });
  if (out !== src) fs.writeFileSync(fp, out);
}
console.log('đã đổi', n, 'chuỗi');
