// Dữ liệu cho tab Từ vựng PDF: danh sách JLPT N1, N2 (tải khi mở tab), ví dụ kaiwa, lịch học theo ngày
import { useEffect, useState } from 'react';
import { review } from './srs.js';

export const BAI = 26; // số từ mỗi bài (đúng một tờ luyện viết)
export const BO = 52; // số từ mỗi bộ in (đúng một tờ từ vựng)
const KJ = /[一-龯々]/;

let cache = null;
export function loadJlpt() {
  if (!cache) cache = Promise.all([import('../data/jlpt/n2.json'), import('../data/jlpt/n1.json'), import('../data/jlpt/vd.json'), import('../data/jlpt/noi.json'), import('../data/jlpt/noi-gemini.json')])
    .then(([a, b, c, d, e]) => {
      NOI = d.default; GEM = e.default;
      const n2 = a.default.map(tu), n1 = b.default.map(tu);
      const cap = {};
      n2.forEach((x) => { cap[x.w] = 'N2'; }); n1.forEach((x) => { cap[x.w] = 'N1'; });
      return { n2, n1, vd: c.default, cap };
    });
  return cache;
}
// Mục trong file: [từ, cách đọc, Hán Việt, nghĩa Việt, nghĩa Anh]
const tu = ([w, r, hv, vi, en]) => ({ w, r: r || '', hv, m: vi || en, chuaDich: !vi, noi: hayNoi(w) });

// Từ hay dùng khi nói chuyện: xuất hiện từ 100 lần trở lên trong phụ đề phim, phim truyền hình (noi.json).
// Danh sách gốc tách đuôi động từ (呆れる → 呆れ) nên tra thêm dạng bỏ một chữ kana cuối.
// Từ N1, N2 do Gemini chấm (noi-gemini.json): 2 rất hay nói hằng ngày thì có ★, 1 hoặc 0 thì không.
// Từ ngoài danh sách JLPT (từ đã lưu, tự tạo) chưa được chấm thì xét theo phụ đề phim.
let NOI = {}, GEM = {};
export function hayNoi(w) {
  if (!w) return false;
  if (GEM[w] !== undefined) return GEM[w] === 2;
  if (w[0] === '～' || w.length < 2) return false;
  if (NOI[w]) return true;
  return /[ぁ-ん]$/.test(w) && w.length > 2 && !!NOI[w.slice(0, -1)];
}
// Câu hay dùng khi nói: phần lớn từ có chữ Hán, Katakana trong câu là từ hay nói
export function cauHayNoi(toks) {
  const ds = toks.map((t) => t.v || t.s).filter((s) => /[一-龯々ァ-ヶ]/.test(s) && s.length >= 2);
  return ds.length > 0 && ds.filter(hayNoi).length / ds.length >= 0.75;
}

export function useJlpt() {
  const [d, setD] = useState(null);
  useEffect(() => { let ok = true; loadJlpt().then((x) => ok && setD(x)); return () => { ok = false; }; }, []);
  return d;
}

export const chia = (a, n) => Array.from({ length: Math.ceil(a.length / n) }, (_, i) => a.slice(i * n, i * n + n));
export const baiCua = (L, i) => L.slice(i * BAI, i * BAI + BAI);

/* ---------- Lịch học: chu kỳ 7 ngày ----------
   Ngày 1-3: bài mới (1 bài N2 + 1 bài N1 = 52 từ) · Ngày 4: kiểm tra lại 3 ngày trước
   Ngày 5-6: bài mới · Ngày 7: tổng ôn cả tuần. Từ làm sai thì ôn lại theo lịch Leitner. */
const LOAI = ['moi', 'moi', 'moi', 'on3', 'moi', 'moi', 'tuan'];
const TRUOC = [0, 1, 2, 3, 3, 4, 5]; // số ngày học bài mới đã qua trong tuần, tính trước ngày này
export const ngayStr = (t = Date.now()) => { const d = new Date(t); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
const soNgay = (a, b) => Math.round((new Date(b + 'T00:00') - new Date(a + 'T00:00')) / 86400000);

export function homNay(hoc, hom = ngayStr()) {
  const bd = hoc?.bd || hom;
  const d = Math.max(0, soNgay(bd, hom));
  const c = d % 7, tuan = Math.floor(d / 7);
  const bai = tuan * 5 + TRUOC[c]; // chỉ số bài mới hôm nay (nếu là ngày bài mới)
  return { d, c, tuan, bai, loai: LOAI[c], ngayThu: c + 1 };
}

// Danh sách từ cần học / kiểm tra trong ngày
export function viecHomNay(J, hoc) {
  const h = homNay(hoc);
  const lay = (i) => [...baiCua(J.n2, i), ...baiCua(J.n1, i)];
  let moi = [], kt = [];
  if (h.loai === 'moi') { moi = lay(h.bai); kt = moi; }
  else if (h.loai === 'on3') { for (let i = h.bai - 3; i < h.bai; i++) if (i >= 0) kt.push(...lay(i)); }
  else { for (let i = h.bai - 5; i < h.bai; i++) if (i >= 0) kt.push(...lay(i)); kt = kt.filter((x) => (hoc?.tu?.[x.w]?.box || 0) < 2); } // ngày 7: chỉ từ chưa chắc
  const tt = hoc?.tu || {}, now = Date.now();
  const all = [...J.n2, ...J.n1];
  const on = all.filter((x) => tt[x.w] && tt[x.w].box === 0 && tt[x.w].due <= now + 12 * 3600e3 && !kt.includes(x));
  return { ...h, moi, kt, on };
}

export const daThuoc = (hoc, w) => (hoc?.tu?.[w]?.box || 0) >= 3;
export function ghiKetQua(d, w, dung) {
  d.hoc = d.hoc || {}; d.hoc.tu = d.hoc.tu || {};
  d.hoc.tu[w] = review(d.hoc.tu[w] || {}, dung);
}

/* ---------- Chữ có furigana ---------- */
// Cú pháp [漢字:かんじ] trong câu ví dụ → các mảnh { s, r }
export function manh(m) {
  const out = []; let i = 0;
  const re = /\[([^:\]]+):([^\]]*)\]/g; let x;
  while ((x = re.exec(m))) { if (x.index > i) out.push({ s: m.slice(i, x.index) }); out.push({ s: x[1], r: x[2] }); i = re.lastIndex; }
  if (i < m.length) out.push({ s: m.slice(i) });
  return out;
}
export const coKanji = (s) => KJ.test(s);
