// Chữ tiếng Nhật của tab Câu thông dụng: chạm từ xem nghĩa, bôi đen hiện nghĩa và tô vàng, từ gắn sao có màu.
// Bọc cả trang bằng <Bang>, mỗi câu là một <CauChu p={bài}>.
import { createContext, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { useStore } from '../store.jsx';
import { useSelect, WordSheet, SelSheet } from '../views/Reader.jsx';
import { Ruby } from './ui.jsx';
import { V } from '../lib/text.js';
import { JP, dungTam } from '../lib/cau.js';

const Ctx = createContext(null);
export const useBang = () => useContext(Ctx);
const dangBoi = () => { const s = getSelection(); return !!s && !s.isCollapsed; };

export function Bang({ className, children }) {
  const { S } = useStore();
  const [sheet, setSheet] = useState(null);
  const ref = useRef(null), box = useRef(null), vuaDong = useRef(false);
  ref.current = sheet;
  useEffect(() => {
    // Chạm ra ngoài để đóng bảng nghĩa thì không tính là chạm vào câu
    const down = (e) => { vuaDong.current = !!ref.current && !e.target.closest?.('.sheet'); };
    // Bôi đen chữ Nhật nằm ngoài câu (lời giải thích, mẫu câu): tra tạm, không lưu được
    let t = 0;
    const check = () => {
      const s = getSelection();
      if (!s.rangeCount) return;
      if (s.isCollapsed) { if (ref.current?.tam) setSheet(null); return; }
      const r = s.getRangeAt(0), n = r.commonAncestorContainer, el = n.nodeType === 1 ? n : n.parentElement;
      if (!box.current?.contains(el) || el.closest('.sheet,[data-g],.cau-chu') || el.querySelector('[data-g]')) return;
      const f = r.cloneContents(); f.querySelectorAll('rt').forEach((x) => x.remove());
      const text = f.textContent.replace(/[^ぁ-ヿ一-鿿々ー]/g, '');
      if (!JP.test(text) || text.length > 60 || ref.current?.tam === text) return;
      setSheet({ type: 'sel', ...dungTam(text), tam: text });
    };
    const on = () => { clearTimeout(t); t = setTimeout(check, 320); };
    document.addEventListener('pointerdown', down, true);
    document.addEventListener('selectionchange', on);
    return () => { document.removeEventListener('pointerdown', down, true); document.removeEventListener('selectionchange', on); clearTimeout(t); };
  }, []);
  const p = sheet?.p, close = () => setSheet(null);
  const h = sheet?.type === 'word' && p && S.hls.find((x) => x.pid === p.id && sheet.g >= x.a && sheet.g <= x.b);
  const api = useMemo(() => ({ ref, setSheet, boQua: () => vuaDong.current || dangBoi(), tu: (k) => V[k] && setSheet({ type: 'word', k }) }), []);
  return <Ctx.Provider value={api}><div className={className} ref={box}>{children}
    {sheet?.type === 'word' && <WordSheet k={sheet.k} r={p?.toks[sheet.g]?.r} h={h} pid={p?.id} onClose={close} onHl={(x) => setSheet({ type: 'sel', p, a: x.a, b: x.b })} />}
    {sheet?.type === 'sel' && <SelSheet p={p} a={sheet.a} b={sheet.b} luu={!sheet.tam} onClose={close} />}
  </div></Ctx.Provider>;
}

// tu, den: chỉ hiện các mảnh trong khoảng này (một vế). dam: [a, b] đoạn chứa cụm chính
export default function CauChu({ p, tu = 0, den = p.toks.length, dam, className = '' }) {
  const { S } = useStore();
  const B = useBang(), box = useRef(null);
  // Bảng nghĩa dùng chung cho nhiều câu: đoạn đang chọn của câu khác thì coi như chưa chọn
  const ref = useMemo(() => ({ get current() { const s = B.ref.current; return s && s.p !== p ? { fromSel: s.fromSel } : s; } }), [p]);
  const dat = useMemo(() => (s) => B.setSheet(s && { ...s, p }), [p]);
  useSelect(box, p, ref, dat);
  const hls = S.hls.filter((h) => h.pid === p.id);
  const cls = (t) => {
    const h = hls.filter((x) => t.g >= x.a && t.g <= x.b);
    return [t.v && V[t.v] ? 'w' : '', h.some((x) => x.st === 'learn') ? 'hl' : h.length ? 'hl-done' : '', t.v && S.words[t.v]?.st === 'learn' ? 'starred' : '',
      dam && t.g >= dam[0] && t.g <= dam[1] ? 'dam' : ''].filter(Boolean).join(' ') || undefined;
  };
  const cham = (e, t) => {
    if (B.boQua()) return;
    const h = hls.find((x) => t.g >= x.a && t.g <= x.b);
    if (t.v && V[t.v]) { e.stopPropagation(); dat({ type: 'word', k: t.v, g: t.g }); }
    else if (h) { e.stopPropagation(); dat({ type: 'sel', a: h.a, b: h.b }); }
  };
  return <span className={'cau-chu vw-ch-jp ' + className} lang="ja" ref={box}>{p.toks.slice(tu, den).map((t) => (
    <span key={t.g} data-g={t.g} className={cls(t)} onClick={(e) => cham(e, t)}>{/[一-鿿々]/.test(t.s) && t.r !== t.s ? <Ruby k={t.s} r={t.r} /> : t.s}</span>))}</span>;
}
