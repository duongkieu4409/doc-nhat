// Trang in A4 cho tab Từ vựng PDF: tờ từ vựng, tờ luyện viết, tờ ví dụ kaiwa, tờ câu đã lưu.
// "Tải PDF" mở hộp in của trình duyệt: trên iPhone chọn Lưu vào Tệp, trên máy tính chọn Lưu thành PDF.
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Icon } from '../components/ui.jsx';
import { chia, manh, coKanji, BAI, hayNoi, cauHayNoi } from '../lib/jlpt.js';

const Sao = ({ w }) => (hayNoi(w) ? <b className="sao">★</b> : null);
const GHI_SAO = <span className="ghi-sao"><b className="sao">★</b> hay dùng khi nói chuyện</span>;

// Furigana chỉ đặt trên phần chữ Hán: bỏ phần kana giống nhau ở đầu và cuối từ (呆れる/あきれる → 呆[あき]れる)
const KANA = /[ぁ-んァ-ヶー]/;
function R({ w, r }) {
  if (!r || !coKanji(w)) return <>{w}</>;
  let a = 0, b = 0;
  while (a < w.length && a < r.length && KANA.test(w[a]) && w[a] === r[a]) a++;
  while (b < w.length - a && b < r.length - a && KANA.test(w[w.length - 1 - b]) && w[w.length - 1 - b] === r[r.length - 1 - b]) b++;
  return <>{w.slice(0, a)}<ruby>{w.slice(a, w.length - b)}<rt>{r.slice(a, r.length - b)}</rt></ruby>{w.slice(w.length - b)}</>;
}
const ngan = (m) => (m || '').split(/[,;、]/).map((x) => x.trim()).filter(Boolean).slice(0, 3).join(', ');

// Câu có furigana; tô vàng phần là từ đang học
function Cau({ m, w }) {
  const kj = new Set([...w].filter(coKanji));
  const goc = coKanji(w) ? null : w.length > 2 ? w.slice(0, -1) : w;
  return manh(m).map((x, i) => {
    if (x.r !== undefined && coKanji(x.s)) {
      const hl = [...x.s].filter(coKanji).every((c) => kj.has(c));
      const el = <ruby>{x.s}<rt>{x.r}</rt></ruby>;
      return hl ? <u key={i} className="hl">{el}</u> : <span key={i}>{el}</span>;
    }
    if (goc && x.s.includes(goc)) { const [a, ...b] = x.s.split(goc); return <span key={i}>{a}<u className="hl">{goc}</u>{b.join(goc)}</span>; }
    return <span key={i}>{x.s}</span>;
  });
}
// Cụm đi kèm: gạch chân trợ từ đứng ngay trước từ đang học
function Cum({ c: c0, w }) {
  const c = c0.replace(/\[([^:\]]+):[^\]]*\]/g, '$1');
  const dau = w.replace(/^～/, '')[0];
  const i = c.indexOf(dau);
  if (i > 0 && /[をにがでとへ]/.test(c[i - 1])) return <>{c.slice(0, i - 1)}<b>{c[i - 1]}</b>{c.slice(i)}</>;
  return <>{c}</>;
}

function Dau({ t, sub, so }) {
  return <header className="a4h"><div><b>{t}</b><span>{sub}</span></div><em>{so}</em></header>;
}

// Từ đầu vào: { w, r, m, hv }
function ToTuVung({ ds, t, so, bd }) {
  const L = ds.slice(0, BAI), P = ds.slice(BAI, BAI * 2);
  return (
    <section className="a4 tv">
      <Dau t={t} sub={`${ds.length} từ · Bản từ vựng`} so={so} />
      <table><colgroup><col className="k" /><col className="n" /><col className="k" /><col className="n" /></colgroup><tbody>
        {Array.from({ length: BAI }, (_, i) => (
          <tr key={i}>
            {[L[i], P[i]].map((x, j) => x ? [
              <td key={'k' + j} className="k"><i>{bd + i + j * BAI + 1}<Sao w={x.w} /></i><R w={x.w} r={x.r} /></td>,
              <td key={'n' + j} className="n">{ngan(x.m)}</td>] : [<td key={'k' + j} className="k" />, <td key={'n' + j} className="n" />])}
          </tr>
        ))}
      </tbody></table>
      <footer>{GHI_SAO}Đọc Nhật · bản từ vựng</footer>
    </section>
  );
}

function ToLuyenViet({ ds, t, so, bd }) {
  return (
    <section className="a4 lv">
      <Dau t={t} sub={`Bản luyện viết · từ ${bd + 1} đến ${bd + ds.length}`} so={so} />
      <table><colgroup><col className="k" /><col /><col /><col /></colgroup><tbody>
        {Array.from({ length: BAI }, (_, i) => <tr key={i}><td className="k">{ds[i] && <><i>{bd + i + 1}<Sao w={ds[i].w} /></i>{ds[i].w}</>}</td><td /><td /><td /></tr>)}
      </tbody></table>
      <footer>{GHI_SAO}Đọc Nhật · bản luyện viết</footer>
    </section>
  );
}

function ToKaiwa({ ds, vd, t, so, thuoc }) {
  return (
    <section className="a4 kw">
      <Dau t={t} sub="Mỗi nghĩa một câu hay dùng khi nói chuyện thật" so={so} />
      <table><colgroup><col className="w" /><col className="m" /><col className="j" /><col /></colgroup>
        <thead><tr><th>Từ</th><th>Nghĩa</th><th>Câu ví dụ</th><th>Hay đi kèm</th></tr></thead>
        <tbody>
          {ds.map(({ x, so: n }) => vd[x.w].map(([nghia, j, v, g, k], i) => (
            <tr key={x.w + i}>
              {i === 0 && <td className="w" rowSpan={vd[x.w].length}><i>{n}<Sao w={x.w} /></i><span className={'tw l' + Math.min(4, Math.max(0, x.w.length - 3))}><R w={x.w} r={x.r} /></span><small>{x.hv}</small></td>}
              <td className="m"><b>{i + 1}</b> {nghia}</td>
              <td className="j"><div lang="ja"><Cau m={j} w={x.w} /></div><p>{v}{g && <span> · {g}</span>}</p></td>
              <td className="c"><span className={'ck' + (thuoc?.(x.w) ? ' on' : '')} />{k.map((c) => <div key={c} lang="ja"><Cum c={c} w={x.w} /></div>)}</td>
            </tr>
          )))}
        </tbody>
      </table>
      <p className="lg"><span><u className="hl">Tô vàng</u>: từ đang học</span><span><b>を, に</b> gạch chân: trợ từ đi kèm</span><span>□ đánh dấu khi đã thuộc</span>{GHI_SAO}</p>
      <footer>Đọc Nhật · bản ví dụ kaiwa</footer>
    </section>
  );
}

// Câu đã lưu: { toks: [{s,r}], m }
function ToCau({ ds, t, so, bd }) {
  return (
    <section className="a4 cau">
      <Dau t={t} sub={`Bản câu · câu ${bd + 1} đến ${bd + ds.length}`} so={so} />
      <table><colgroup><col style={{ width: '60%' }} /><col /></colgroup><tbody>
        {ds.map((c, i) => <tr key={i}><td className="j"><i>{bd + i + 1}{cauHayNoi(c.toks) && <b className="sao">★</b>}</i><span lang="ja">{c.toks.map((x, k) => (x.r && x.r !== x.s && coKanji(x.s) ? <ruby key={k}>{x.s}<rt>{x.r}</rt></ruby> : <span key={k}>{x.s}</span>))}</span></td><td className="t">{c.m}</td></tr>)}
      </tbody></table>
      <footer>{GHI_SAO}Đọc Nhật · bản câu</footer>
    </section>
  );
}

// Dựng danh sách tờ cho một bộ từ: tờ từ vựng (52 từ), 2 tờ luyện viết, rồi các tờ kaiwa (nếu có ví dụ)
export function toBoTu({ ds, t, bd = 0, vd = {}, kaiwa = true }) {
  const out = [{ k: 'tv', ds, t, bd }];
  chia(ds, BAI).forEach((p, i) => out.push({ k: 'lv', ds: p, t, bd: bd + i * BAI }));
  if (kaiwa) {
    const co = ds.map((x, i) => ({ x, so: bd + i + 1 })).filter(({ x }) => vd[x.w]?.length);
    let trang = [], dong = 0;
    // Ước sơ bộ khoảng 15 dòng nghĩa mỗi tờ; khi hiện ra, tờ nào tràn thì InA4 tự đẩy từ cuối sang tờ sau
    const cao = () => 15.5;
    co.forEach((y) => { const n = vd[y.x.w].reduce((a, v) => a + cao(v), 0); if (dong + n > 245 && trang.length) { out.push({ k: 'kw', ds: trang, t }); trang = []; dong = 0; } trang.push(y); dong += n; });
    if (trang.length) out.push({ k: 'kw', ds: trang, t });
  }
  return out;
}
export const toCau = (cau, t) => chia(cau, 16).map((p, i) => ({ k: 'cau', ds: p, t, bd: i * 16 }));

export default function InA4({ trang: trang0, ten, vd, thuoc, inNgay, onClose, onDaIn }) {
  const [z, setZ] = useState(0.45);
  const box = useRef(null);
  const [trang, setTrang] = useState(trang0);
  // Đo tờ kaiwa thật: tờ nào tràn thì chuyển từ cuối của tờ đó sang đầu tờ sau (tạo tờ mới nếu cần)
  useLayoutEffect(() => {
    const ds = box.current.querySelectorAll('.a4');
    const i = trang.findIndex((p, k) => p.k === 'kw' && p.ds.length > 1 && ds[k] && ds[k].scrollHeight > ds[k].clientHeight + 1);
    if (i < 0) return;
    const p = trang[i], cuoi = p.ds[p.ds.length - 1], sau = trang[i + 1];
    const moi = [...trang];
    moi[i] = { ...p, ds: p.ds.slice(0, -1) };
    if (sau && sau.k === 'kw' && sau.t === p.t) moi[i + 1] = { ...sau, ds: [cuoi, ...sau.ds] };
    else moi.splice(i + 1, 0, { k: 'kw', ds: [cuoi], t: p.t });
    setTrang(moi);
  }, [trang]);
  useLayoutEffect(() => {
    const fit = () => setZ(Math.min(1, (box.current.clientWidth - 24) / 794));
    fit(); addEventListener('resize', fit); return () => removeEventListener('resize', fit);
  }, []);
  useEffect(() => {
    document.body.classList.add('dang-in');
    const t0 = document.title; document.title = ten;
    const esc = (e) => e.key === 'Escape' && onClose();
    addEventListener('keydown', esc);
    const t = inNgay ? setTimeout(() => { onDaIn?.(); print(); }, 600) : 0;
    return () => { document.body.classList.remove('dang-in'); document.title = t0; removeEventListener('keydown', esc); clearTimeout(t); };
  }, []);
  const n = trang.length;
  return createPortal(
    <div className="in-a4" role="dialog" aria-label={'Xem trước ' + ten}>
      <div className="in-bar">
        <button className="icon-btn" onClick={onClose} aria-label="Đóng"><Icon n="x" /></button>
        <span><b>{ten}</b><small>{n} tờ A4</small></span>
        <button className="btn accent" onClick={() => { onDaIn?.(); print(); }}><Icon n="down" />Tải PDF</button>
      </div>
      <div className="in-giay" ref={box} style={{ '--z': z }}>
        {trang.map((p, i) => {
          const so = `Tờ ${i + 1}/${n}`;
          if (p.k === 'tv') return <ToTuVung key={i} {...p} so={so} />;
          if (p.k === 'lv') return <ToLuyenViet key={i} {...p} so={so} />;
          if (p.k === 'kw') return <ToKaiwa key={i} {...p} vd={vd} so={so} thuoc={thuoc} />;
          return <ToCau key={i} {...p} so={so} />;
        })}
      </div>
    </div>, document.body);
}
