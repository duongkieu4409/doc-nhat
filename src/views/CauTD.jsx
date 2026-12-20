// Tab "Câu thông dụng": câu luyện shadowing tầm N2, N1, chia 2 tab nhỏ: Phản xạ & sắc thái (t=1), Cụm từ cố định (t=2).
// Kho do Gemini soạn (scripts/shadow.py → src/data/shadow.json). Kho câu ngắn cũ (src/data/cau.json) mở bằng nút cuối danh sách (t=0).
// Câu đã lưu của cả 2 kho ôn chung theo lịch Leitner (S.cau).
import { useEffect, useMemo, useState } from 'react';
import { useStore } from '../store.jsx';
import { Icon } from '../components/ui.jsx';
import { F, Tu, useDoc } from '../components/Furi.jsx';
import { review, isDue } from '../lib/srs.js';
import { tachVe } from '../lib/ve.js';

let cache = null;
const taiKho = () => (cache ||= Promise.all([import('../data/shadow.json'), import('../data/cau.json')])
  .then(([a, b]) => [...(a.default.cau || []), ...(b.default.cau || []).map((c) => ({ ...c, t: 0 }))]));
const TABS = [[1, 'Phản xạ & sắc thái'], [2, 'Cụm từ cố định']];
const GIONG = { casual: 'Thân mật', polite: 'Lịch sự' };
const SEG = [['moi', 'Học mới'], ['luu', 'Đã lưu'], ['on', 'Ôn thẻ']];

// Câu có tô đậm đoạn chứa cụm chính (c.d là một đoạn của c.j)
function Cau({ c }) {
  const i = c.d ? c.j.indexOf(c.d) : -1;
  if (i < 0) return <F j={c.j} />;
  return <><F j={c.j.slice(0, i)} /><mark><F j={c.d} /></mark><F j={c.j.slice(i + c.d.length)} /></>;
}
const Nhan = ({ c }) => (c.t ? <><span className="ct-tag">{GIONG[c.g]}</span><span className="ct-ai">{c.ai}</span></> : <span className="ct-tag">{c.cd}{c.ai ? ` · ${c.ai}` : ''}</span>);

export default function CauTD() {
  const { S, act, setToast } = useStore();
  const doc = useDoc();
  const [tab, setTab] = useState(1);
  const [che, setChe] = useState(false); // che chữ để nghe rồi nhại lại
  const [kho, setKho] = useState(null);
  const [seg, setSeg] = useState('moi');
  const [cd, setCd] = useState('');
  const [mo, setMo] = useState(null);
  const [so, setSo] = useState(30);
  const [on, setOn] = useState(null); // { ds: [id], i, lat }
  useEffect(() => { taiKho().then(setKho); }, []);
  useEffect(() => { scrollTo(0, 0); }, [mo, seg, tab]);
  const luu = S.cau || {};
  const chuDe = useMemo(() => { const d = {}; for (const c of kho || []) if (c.t === tab) d[c.cd] = (d[c.cd] || 0) + 1; return Object.keys(d).sort((a, b) => d[b] - d[a]); }, [kho, tab]);
  if (!kho) return <p className="muted">Đang tải...</p>;
  if (!kho.length) return <div className="tv-card"><b>Kho câu đang được soạn</b><p>Gemini soạn câu mới mỗi ngày, quay lại sau nhé.</p></div>;

  const byId = (id) => kho.find((c) => c.id === id);
  const doiLuu = (id) => act((d) => { d.cau = d.cau || {}; if (d.cau[id]) delete d.cau[id]; else d.cau[id] = { box: 0, due: Date.now() }; }, luu[id] ? 'Đã bỏ lưu' : 'Đã lưu để ôn');
  const den = Object.keys(luu).filter((id) => byId(id) && isDue(luu[id]));

  // Xem 1 câu
  if (mo) {
    const c = byId(mo); const cung = kho.filter((x) => x.t === c.t); const k = cung.indexOf(c); const ve = c.t ? tachVe(c.j) : [];
    return <div className="ct">
      <button className="tv-link db-ve" onClick={() => setMo(null)}><Icon n="back" />Danh sách</button>
      <div className="tv-card ct-lon"><div className="ct-dau"><Nhan c={c} /></div>
        <p className={'ct-j' + (che && c.t ? ' che' : '')}><Cau c={c} /></p><p className="ct-vn">{c.vn}</p>
        <div className="row2"><button className="btn soft" onClick={() => doc(c.j)}><Icon n="play" />Nghe</button><button className="btn soft" onClick={() => doc(c.j, 1)}>Nghe chậm</button>
          <button className={'btn ' + (luu[c.id] ? 'soft' : 'accent')} onClick={() => doiLuu(c.id)}><Icon n={luu[c.id] ? 'check' : 'star'} />{luu[c.id] ? 'Đã lưu' : 'Lưu để ôn'}</button></div></div>
      {c.t > 0 && <>
        <div className="tv-card"><h3 className="ct-h">Luyện shadowing</h3>
          {ve.map((v, i) => <button key={i} className="ct-ve" onClick={() => doc(v)}><i>{i + 1}</i><span className={che ? 'che' : ''}><F j={v} /></span><Icon n="play" /></button>)}
          <div className="row2"><button className="btn soft" onClick={() => doc(c.j, 0, 3)}>Lặp 3 lần</button><button className="btn soft" aria-pressed={che} onClick={() => setChe(!che)}>{che ? 'Hiện chữ' : 'Che chữ'}</button></div></div>
        <div className="tv-card ct-gi"><h3 className="ct-h">{c.t === 1 ? 'Vì sao nói vậy' : 'Cụm cố định'}</h3>
          <p className="ct-k"><span className="jp" lang="ja">{c.k}</span>{c.m}</p>
          {c.ng && <p><b>Cách ghép</b><span className="jp" lang="ja">{c.ng}</span></p>}
          <p>{c.gi}</p>
          <p><b>{c.t === 1 ? 'Nói thẳng sẽ là' : 'Dễ nhầm với'}</b><span className="jp"><F j={c.th} /></span>{c.tv}</p></div>
      </>}
      {c.tk && <div className="tv-card"><h3 className="ct-h">Từ khoá</h3><p className="ct-tk"><span className="jp"><Tu x={c.tk} /></span> {c.tk.m}</p>
        {c.them?.map((t, i) => <p key={i} className="muted"><F j={t.j} />: {t.vn}</p>)}</div>}
      {c.tach?.length > 0 && <div className="tv-card"><h3 className="ct-h">Tách từng cụm</h3>{c.tach.map((t, i) => <p key={i} className="ct-tach"><span className="jp"><F j={t.j} /></span><span>{t.m}</span></p>)}</div>}
      {c.dap && <div className="tv-card"><h3 className="ct-h">Người kia hay nói lại</h3><p className="ct-j2"><F j={c.dap.j} /> <button className="db-nut" onClick={() => doc(c.dap.j)} aria-label="Nghe"><Icon n="play" /></button></p><p className="muted">{c.dap.vn}</p></div>}
      <div className="row2">{k > 0 && <button className="btn soft" onClick={() => setMo(cung[k - 1].id)}><Icon n="back" />Câu trước</button>}{k < cung.length - 1 && <button className="btn soft" onClick={() => setMo(cung[k + 1].id)}>Câu sau<Icon n="next" /></button>}</div>
    </div>;
  }

  // Ôn thẻ: mặt trước tiếng Việt, nghĩ cách nói rồi lật xem câu Nhật
  if (on) {
    const c = byId(on.ds[on.i]);
    if (!c) return <div className="tv-card"><b>Xong {on.ds.length} thẻ</b><p>Nhớ {on.nho} câu. Câu quên sẽ ôn lại sau 10 phút.</p><button className="btn accent" onClick={() => setOn(null)}>Về danh sách</button></div>;
    const tra = (nho) => { act((d) => { d.cau[c.id] = review(d.cau[c.id] || {}, nho); }); setOn({ ...on, i: on.i + 1, lat: false, nho: on.nho + (nho ? 1 : 0) }); };
    return <div className="ct">
      <button className="tv-link db-ve" onClick={() => setOn(null)}><Icon n="x" />Thôi ôn · {on.i + 1}/{on.ds.length}</button>
      <div className="tv-card ct-the"><div className="ct-dau"><Nhan c={c} /></div><p className="ct-vn ct-truoc">{c.vn}</p><p className="muted">Gợi ý: {c.tk ? c.tk.m : c.m}</p>
        {on.lat ? <><p className="ct-j"><Cau c={c} /></p><button className="db-nut" onClick={() => doc(c.j)}><Icon n="play" />Nghe</button></> : <button className="btn accent wide" onClick={() => { setOn({ ...on, lat: true }); doc(c.j); }}>Xem câu tiếng Nhật</button>}</div>
      {on.lat && <div className="row2 fc-btns"><button className="btn soft" onClick={() => tra(false)}>Quên</button><button className="btn accent" onClick={() => tra(true)}>Nhớ</button></div>}
    </div>;
  }

  const ds = seg === 'luu' ? kho.filter((c) => luu[c.id] && (c.t === tab || !c.t)) : kho.filter((c) => c.t === tab && !luu[c.id] && (!cd || c.cd === cd || c.g === cd));
  const doiTab = (t) => { setTab(t); setCd(''); setSo(30); setSeg('moi'); };
  return <div className="ct">
    {tab ? <div className="ct-tabs" role="tablist" aria-label="Loại câu">{TABS.map(([k, t]) => <button key={k} role="tab" aria-selected={tab === k} className={tab === k ? 'on' : ''} onClick={() => doiTab(k)}>{t}</button>)}</div>
      : <button className="tv-link db-ve" onClick={() => doiTab(1)}><Icon n="back" />Kho câu ngắn cũ</button>}
    <div className="kt-seg" role="tablist">{SEG.map(([k, t]) => <button key={k} role="tab" aria-selected={seg === k} className={seg === k ? 'on' : ''} onClick={() => setSeg(k)}>{t}{k === 'on' && den.length ? ` (${den.length})` : ''}</button>)}</div>
    {seg === 'on' ? <div className="tv-card"><b>{den.length ? `${den.length} câu đến hạn ôn` : 'Chưa có câu đến hạn'}</b>
      <p>Thẻ hiện nghĩa tiếng Việt, bạn thử nói bằng tiếng Nhật rồi lật xem. Đã lưu {Object.keys(luu).length} câu.</p>
      {den.length > 0 && <button className="btn accent wide" onClick={() => setOn({ ds: [...den].sort(() => Math.random() - 0.5), i: 0, lat: false, nho: 0 })}>Bắt đầu ôn</button>}</div>
      : <>
        {seg === 'moi' && <div className="ct-chips">{['', ...(tab ? ['casual', 'polite'] : []), ...chuDe].map((t) => <button key={t} className={cd === t ? 'on' : ''} onClick={() => { setCd(t); setSo(30); }}>{GIONG[t] || t || 'Tất cả'}</button>)}</div>}
        {ds.slice(0, so).map((c) => <button key={c.id} className="tv-card ct-cau" onClick={() => setMo(c.id)}>
          <span className="ct-j"><Cau c={c} /></span><span className="ct-vn">{!c.t && c.ai ? `(${c.ai}) ` : ''}{c.vn}</span>
          <span className="ct-m">{c.t ? <Nhan c={c} /> : <><span className="ct-tag">{c.cd}</span><span lang="ja">{c.tk.w}</span>: {c.tk.m}</>}</span></button>)}
        {ds.length > so && <button className="btn soft wide" onClick={() => setSo(so + 30)}>Xem thêm</button>}
        {!ds.length && <p className="muted">{seg === 'luu' ? 'Chưa lưu câu nào. Mở 1 câu rồi bấm Lưu để ôn.' : 'Đã lưu hết câu của mục này.'}</p>}
        {tab > 0 && seg === 'moi' && <button className="tv-link ct-cu" onClick={() => doiTab(0)}>Mở kho câu ngắn cũ ({kho.filter((c) => !c.t).length} câu)</button>}
      </>}
  </div>;
}
