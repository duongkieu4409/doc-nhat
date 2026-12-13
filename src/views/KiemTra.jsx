// Kiểm tra từ vựng sau khi học bằng giấy: 3 kiểu câu hỏi luân phiên
//  1. Nhìn từ, chọn nghĩa đúng (4 lựa chọn)  2. Nhìn từ, gõ cách đọc  3. Nhìn nghĩa, viết từ ra giấy rồi tự chấm
// Từ sai được ôn lại hôm sau, rồi 3 ngày, 7 ngày (lịch Leitner trong srs.js).
import { useMemo, useRef, useState } from 'react';
import { useStore } from '../store.jsx';
import { Icon } from '../components/ui.jsx';
import { ghiKetQua, coKanji } from '../lib/jlpt.js';
import { toHira } from '../lib/romaji.js';

const tron = (a) => { const b = [...a]; for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
const ngan = (m) => (m || '').split(/[,;、]/).map((x) => x.trim()).filter(Boolean).slice(0, 2).join(', ');
const sach = (s) => toHira(s || '').replace(/[\s・.。～〜]/g, '');

export default function KiemTra({ ds, kho, ten, onClose }) {
  const { act } = useStore();
  const cau = useMemo(() => tron(ds).map((x, i) => {
    const kieu = !x.r || !coKanji(x.w) ? (i % 2 ? 'viet' : 'chon') : ['chon', 'doc', 'viet'][i % 3];
    const sai = tron(kho.filter((y) => y.w !== x.w && !y.chuaDich && y.m && ngan(y.m) !== ngan(x.m))).slice(0, 3);
    return { x, kieu, chon: tron([x, ...sai]) };
  }), [ds]);
  const [i, setI] = useState(0);
  const [kq, setKq] = useState([]); // [{w, dung}]
  const [tl, setTl] = useState(null); // câu trả lời của câu hiện tại
  const [go, setGo] = useState('');
  const inp = useRef(null);

  const xong = i >= cau.length;
  const c = cau[i];
  const cham = (dung, val) => {
    setTl({ dung, val });
    setKq((k) => [...k, { w: c.x.w, dung }]);
    act((d) => ghiKetQua(d, c.x.w, dung));
  };
  const tiep = () => { setTl(null); setGo(''); setI(i + 1); setTimeout(() => inp.current?.focus(), 50); };

  if (xong) {
    const sai = kq.filter((k) => !k.dung);
    return (
      <div className="kt-quiz">
        <div className="kq-dau"><b>{kq.length - sai.length} / {kq.length} đúng</b><span>{sai.length ? `${sai.length} từ sai sẽ được ôn lại từ ngày mai` : 'Đúng hết, từ đã thuộc sẽ ôn lại sau 3 và 7 ngày'}</span></div>
        {sai.length > 0 && <ul className="kq-sai">{sai.map((k) => { const x = ds.find((y) => y.w === k.w); return <li key={k.w}><b lang="ja">{x.w}</b><span>{x.r}</span><em>{ngan(x.m)}</em></li>; })}</ul>}
        <button className="btn accent" onClick={() => onClose(true)}>Xong</button>
      </div>
    );
  }
  return (
    <div className="kt-quiz">
      <div className="kq-top"><button className="icon-btn" onClick={() => onClose(false)} aria-label="Thoát kiểm tra"><Icon n="x" /></button><span>{ten} · {i + 1} / {cau.length}</span></div>
      <div className="kq-bar"><i style={{ width: (i / cau.length) * 100 + '%' }} /></div>
      {c.kieu === 'viet' ? <div className="kq-hoi"><small>Viết từ này ra giấy</small><b className="vi">{ngan(c.x.m)}</b></div>
        : <div className="kq-hoi"><small>{c.kieu === 'chon' ? 'Chọn nghĩa đúng' : 'Gõ cách đọc (hiragana)'}</small><b lang="ja">{c.x.w}</b></div>}

      {c.kieu === 'chon' && <div className="kq-chon">{c.chon.map((y) => {
        const cls = !tl ? '' : y.w === c.x.w ? ' dung' : tl.val === y.w ? ' sai' : '';
        return <button key={y.w} className={'kq-o' + cls} disabled={!!tl} onClick={() => cham(y.w === c.x.w, y.w)}>{ngan(y.m)}</button>;
      })}</div>}

      {c.kieu === 'doc' && <form className="kq-doc" onSubmit={(e) => { e.preventDefault(); if (!tl && go.trim()) cham(sach(go) === sach(c.x.r), go); else if (tl) tiep(); }}>
        <input ref={inp} lang="ja" value={go} onChange={(e) => setGo(e.target.value)} disabled={!!tl} placeholder="ví dụ: よやく" autoFocus aria-label="Cách đọc" />
        {!tl && <button className="btn accent" type="submit">Kiểm tra</button>}
      </form>}

      {c.kieu === 'viet' && !tl && <div className="kq-tu"><button className="btn soft" onClick={() => setTl({ hien: true })}>Hiện đáp án</button></div>}
      {c.kieu === 'viet' && tl?.hien && <div className="kq-tu"><p className="kq-dap" lang="ja"><ruby>{c.x.w}<rt>{c.x.r}</rt></ruby></p><span>Bạn viết đúng không?</span>
        <div className="row2"><button className="btn soft" onClick={() => { cham(false); tiep(); }}>Sai</button><button className="btn accent" onClick={() => { cham(true); tiep(); }}>Đúng</button></div></div>}

      {tl && !tl.hien && <div className={'kq-kq ' + (tl.dung ? 'dung' : 'sai')}>
        <b>{tl.dung ? 'Đúng' : 'Chưa đúng'}</b>
        <span lang="ja">{c.x.w}{c.x.r && c.x.r !== c.x.w ? ` · ${c.x.r}` : ''}</span><em>{ngan(c.x.m)}</em>
        <button className="btn accent" onClick={tiep} autoFocus>Câu tiếp</button>
      </div>}
    </div>
  );
}
