// Kho câu của tab Câu thông dụng. Mỗi câu được dựng thành dạng bài (mã c-<mã câu>) như phụ đề video,
// nên chạm từ, bôi đen, tô vàng, gắn sao, thẻ lật dùng chung với các tab khác.
import { useEffect, useState } from 'react';
import { V } from './text.js';
import { prep } from './video.js';
import TU from '../data/tu-cau.json';

// Từ và cụm cố định chỉ có trong tab này (scripts/tach.py): [cách đọc, Hán Việt, nghĩa]
for (const k in TU) if (!V[k]) { const [r, hv, m] = TU[k]; V[k] = { r, hv, m, ex: null }; }

export const JP = /[ぁ-ヿ一-鿿々]/;
const SURF = {}; // dạng chia trong câu → { r, v }, để tra chữ Nhật trong lời giải thích
let KHO = null, dang = null;

const dung = (ma, m, t) => {
  const v = prep({ id: ma, title: 'Câu thông dụng', segs: [{ m, t, c: [] }] }, 'c-' + ma);
  v.p.toks.forEach((x) => { if (x.v) SURF[x.s] ||= { r: x.r, v: x.v }; });
  return { p: v.p, seg: v.segs[0] };
};

export function taiKhoCau() {
  return (dang ||= Promise.all([import('../data/shadow.json'), import('../data/cau.json'), import('../data/cau-tach.json')]).then(([a, b, t]) => {
    const T = t.default;
    KHO = [...(a.default.cau || []), ...(b.default.cau || []).map((c) => ({ ...c, t: 0 }))].map((c) => ({
      ...c, ...dung(c.id, T[c.id] || c.j, c.vn),
      pTh: c.th ? dung(c.id + '-th', T[c.id + '-th'] || c.th, '').p : null,
      pDap: c.dap ? dung(c.id + '-dap', T[c.id + '-dap'] || c.dap.j, c.dap.vn).p : null,
    }));
    return KHO;
  }));
}
export function useKhoCau() {
  const [k, setK] = useState(KHO);
  useEffect(() => { let ok = true; taiKhoCau().then((x) => ok && setK(x)); return () => { ok = false; }; }, []);
  return k;
}

// Dựng tạm một đoạn chữ Nhật bất kỳ để tra nghĩa: lấy từ dài nhất có trong kho, còn lại tách từng chữ
export function dungTam(text) {
  const toks = [];
  for (let i = 0; i < text.length;) {
    let n = Math.min(12, text.length - i), hit = null;
    for (; n > 0 && !hit; n--) {
      const s = text.slice(i, i + n);
      if (V[s] && (n > 1 || /[一-鿿]/.test(s))) hit = { s, r: V[s].r, v: s };
      else if (SURF[s] && n > 1) hit = { s, ...SURF[s] };
    }
    hit ||= { s: text[i], r: text[i] };
    toks.push({ ...hit, c: 0, si: 0, pi: 0, g: toks.length }); i += hit.s.length;
  }
  const b = toks.length - 1;
  toks.push({ s: '〓', r: '', c: 0, si: 0, pi: 0, g: b + 1 }); // mảnh thừa, để describe() không coi là cả câu
  return { p: { id: 'tam', toks, sents: [{ c: [], t: '', pi: 0, start: 0, end: toks.length }] }, a: 0, b };
}
