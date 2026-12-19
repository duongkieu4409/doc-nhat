// Tab "BJT": luyện thi tiếng Nhật thương mại BJT tầm J2 (N2) và J1 (N1), 3 phần như đề thật.
// Kho câu hỏi do Gemini soạn (scripts/cau-bjt.py → src/data/bjt.json). Kết quả từng câu lưu ở S.bjt.kq.
import { useEffect, useState } from 'react';
import { useStore } from '../store.jsx';
import { Icon } from '../components/ui.jsx';
import { F, Tu, useDoc } from '../components/Furi.jsx';
import { stopSpeak } from '../lib/speech.js';

let cache = null;
const taiKho = () => (cache ||= import('../data/bjt.json').then((m) => m.default.q || []));
const PHAN = [
  ['nghe', '聴', 'Nghe hiểu 聴解', 'Hội thoại ở công ty, điện thoại với khách'],
  ['nghedoc', '聴読', 'Nghe đọc 聴読解', 'Nghe kèm bảng số liệu, lịch, tài liệu'],
  ['doc', '読', 'Đọc hiểu 読解', 'Kính ngữ, email, thông báo, tài liệu'],
];
const CAP = { J2: ['Tầm N2', '320 đến 419 điểm'], J1: ['Tầm N1', '420 đến 529 điểm'] };
const xao = (a) => [...a].sort(() => Math.random() - 0.5);

export default function Bjt() {
  const { S, act } = useStore();
  const doc = useDoc();
  const [kho, setKho] = useState(null);
  const [lam, setLam] = useState(null); // { ds: [id], i, chon, dung }
  useEffect(() => { taiKho().then(setKho); }, []);
  useEffect(() => { scrollTo(0, 0); stopSpeak(); }, [lam?.i, !!lam]);
  if (!kho) return <p className="muted">Đang tải...</p>;
  if (!kho.length) return <div className="tv-card"><b>Kho đề BJT đang được soạn</b><p>Gemini soạn câu hỏi mới mỗi ngày, quay lại sau nhé.</p></div>;

  const bj = S.bjt || {};
  const cap = bj.cap || 'J2';
  const kq = bj.kq || {};
  const cua = kho.filter((q) => q.cap === cap);
  const sai = cua.filter((q) => kq[q.id] && !kq[q.id].ok);
  const chuaLam = (p) => cua.filter((q) => !kq[q.id] && (!p || q.phan === p));
  const batDau = (ds) => ds.length && setLam({ ds: ds.map((q) => q.id), i: 0, chon: null, dung: 0 });
  const doiCap = (c) => act((d) => { d.bjt = { ...(d.bjt || {}), cap: c }; });

  if (lam) {
    const q = kho.find((x) => x.id === lam.ds[lam.i]);
    if (!q) return <div className="tv-card"><b>Xong {lam.ds.length} câu</b><p>Đúng {lam.dung} câu. Câu sai được lưu ở mục Ôn câu sai.</p><button className="btn accent wide" onClick={() => setLam(null)}>Về trang BJT</button></div>;
    const xong = lam.chon !== null;
    const chon = (k) => { if (xong) return; const ok = k === q.dap; act((d) => { d.bjt = d.bjt || {}; d.bjt.kq = { ...(d.bjt.kq || {}), [q.id]: { ok, t: Date.now() } }; }); setLam({ ...lam, chon: k, dung: lam.dung + (ok ? 1 : 0) }); };
    const ph = PHAN.find((p) => p[0] === q.phan);
    const nghe = q.phan !== 'doc';
    return <div className="bj">
      <div className="bj-top"><button className="tv-link" onClick={() => setLam(null)}><Icon n="back" />{ph[2].split(' ')[0]} {ph[2].split(' ')[1]} {q.cap}</button><span className="muted">Câu {lam.i + 1} / {lam.ds.length}</span></div>
      <p className="bj-sec"><span>{q.dang}</span>{q.tieu}</p>
      {q.bang && <table className="bj-bang"><caption><F j={q.bang.tieu} /></caption>{q.bang.cot?.length > 0 && <thead><tr>{q.bang.cot.map((c, i) => <th key={i}><F j={c} /></th>)}</tr></thead>}
        <tbody>{q.bang.dong.map((d, i) => <tr key={i}>{d.map((c, k) => <td key={k}><F j={c} /></td>)}</tr>)}</tbody></table>}
      {nghe ? <button className="bj-play" onClick={() => doc(q.bai)}><span><Icon n="play" /></span><b>Nghe {q.phan === 'nghe' ? 'câu người kia nói' : 'đoạn nói'}</b><small>Bấm để nghe lại</small></button>
        : <div className="bj-giay"><F j={q.bai} /></div>}
      {q.phan === 'nghe' && !q.hoi && <p className="muted">Nghe câu người kia nói, chọn câu bạn nên đáp lại.</p>}
      {q.phan === 'doc' && !q.hoi && <p className="muted">Chọn từ đúng điền vào chỗ trống.</p>}
      {q.hoi && <p className="bj-hoi"><F j={q.hoi} /></p>}
      <div className="bj-chon">{q.chon.map((c, k) => <button key={k} disabled={xong} className={xong ? (k === q.dap ? 'dung' : k === lam.chon ? 'sai' : '') : ''} onClick={() => chon(k)}><i>{k + 1}</i><F j={c} /></button>)}</div>
      {xong && <>
        {nghe && <div className="tv-card"><h3 className="ct-h">{q.phan === 'nghe' ? 'Người kia nói' : 'Bài nghe'}</h3><p className="bj-kb"><F j={q.bai} /></p>{q.bai_vn && <p className="muted">{q.bai_vn}</p>}</div>}
        {!nghe && q.bai_vn && <div className="tv-card"><h3 className="ct-h">Nghĩa đoạn văn</h3><p className="muted">{q.bai_vn}</p></div>}
        <div className="tv-card bj-giai"><h3 className="ct-h">{lam.chon === q.dap ? 'Đúng rồi' : `Chưa đúng, đáp án là ${q.dap + 1}`}</h3><p>{q.giai}</p>
          {q.tu?.length > 0 && <p className="muted">Từ mới: {q.tu.map((t, i) => <span key={i}>{i ? ', ' : ''}<Tu x={t} /> ({t.m})</span>)}</p>}</div>
        <button className="btn accent wide" onClick={() => setLam({ ...lam, i: lam.i + 1, chon: null })}>{lam.i + 1 < lam.ds.length ? 'Câu tiếp' : 'Xem kết quả'}<Icon n="next" /></button>
      </>}
    </div>;
  }

  return <div className="bj">
    <div className="bj-cap">{Object.entries(CAP).map(([c, [a, b]]) => <button key={c} className={'tv-card' + (cap === c ? ' on' : '')} onClick={() => doiCap(c)} aria-pressed={cap === c}><span className="muted">{a}</span><b>{c}</b><span className="muted">{b}</span></button>)}</div>
    {PHAN.map(([p, so, ten, mo]) => { const tong = cua.filter((q) => q.phan === p).length; const da = tong - chuaLam(p).length;
      return <button key={p} className="tv-card bj-phan" onClick={() => batDau(xao(chuaLam(p)).slice(0, 10))} disabled={!chuaLam(p).length}>
        <span className="bj-so" lang="ja">{so}</span><span className="t"><b>{ten}</b><span className="muted">{mo} · đã làm {da}/{tong}</span><span className="bj-bar"><i style={{ width: `${tong ? (da / tong) * 100 : 0}%` }} /></span></span><Icon n="next" /></button>; })}
    <div className="tv-card"><b>Hôm nay</b><p>Làm 10 câu trộn cả 3 phần {cap}. Câu làm sai được lưu để ôn lại.</p>
      <div className="row2"><button className="btn accent" disabled={!chuaLam().length} onClick={() => batDau(xao(chuaLam()).slice(0, 10))}>Làm 10 câu</button>
        <button className="btn soft" disabled={!sai.length} onClick={() => batDau(xao(sai).slice(0, 10))}>Ôn câu sai ({sai.length})</button></div></div>
    <p className="muted">Kho {cap}: {cua.length} câu. Gemini soạn thêm mỗi ngày.</p>
  </div>;
}
