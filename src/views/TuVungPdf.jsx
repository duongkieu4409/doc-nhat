// Tab lớn "Từ vựng PDF": học theo lịch mỗi ngày, in bộ từ JLPT N1/N2, từ đã lưu, từ N1/N2 trong bài, câu đã lưu
import { useKhoCau } from '../lib/cau.js';
import { useMemo, useState } from 'react';
import { useStore } from '../store.jsx';
import { Icon } from '../components/ui.jsx';
import { V, byId } from '../lib/text.js';
import '../lib/video.js'; // dựng sẵn bài từ video để lấy câu đã lưu trong video
import { useJlpt, chia, BO, viecHomNay, ngayStr, daThuoc } from '../lib/jlpt.js';
import { hayNoi, cauHayNoi } from '../lib/jlpt.js';
import { hlMeaning } from './Lists.jsx';
import InA4, { toBoTu, toCau } from './InA4.jsx';
import KiemTra from './KiemTra.jsx';
import TuTao from './TuTao.jsx';

const TABS = [['nay', 'Hôm nay'], ['n1', 'JLPT N1'], ['n2', 'JLPT N2'], ['luu', 'Từ đã lưu'], ['bai', 'N1, N2 trong bài'], ['cau', 'Câu đã lưu'], ['tao', 'Tự tạo']];
const lsGet = (k, d) => { try { return localStorage.getItem(k) || d; } catch (e) { return d; } };
const lsSet = (k, v) => { try { localStorage.setItem(k, v); } catch (e) { /* bỏ qua */ } };

function Chips({ value, onChange, opts }) {
  return <div className="kt-tabs tv-tabs" role="tablist">{opts.map(([id, t, n]) => (
    <button key={id} role="tab" aria-selected={value === id} className={'kt-tb tv-tb' + (value === id ? ' on' : '')} onClick={() => onChange(id)}>{t}{n ? <em>{n}</em> : null}</button>
  ))}</div>;
}
function Loc({ value, onChange, opts }) {
  return <div className="kt-seg" role="tablist">{opts.map(([id, t]) => <button key={id} role="tab" aria-selected={value === id} className={value === id ? 'on' : ''} onClick={() => onChange(id)}>{t}</button>)}</div>;
}

// Thẻ một bộ in
function BoCard({ ten, sub, ds, daIn, thuoc, nKw, onIn, onXem, moi }) {
  const t = ds.length ? Math.round((ds.filter((x) => thuoc(x.w)).length / ds.length) * 100) : 0;
  return (
    <div className="tv-bo">
      <div className="r"><b>{ten}</b><span>{moi || (daIn ? 'đã in' : '')}</span></div>
      <p>{sub} · <span className="sao-w">★</span> {ds.filter((x) => hayNoi(x.w)).length} từ hay nói{nKw != null ? ` · ví dụ kaiwa ${nKw}/${ds.length}` : ''}</p>
      <div className="kt-bar" aria-label={`Đã thuộc ${t}%`}><i style={{ width: t + '%' }} /></div>
      <div className="row2"><button className="btn accent" onClick={onIn}><Icon n="down" />Tải PDF</button><button className="btn soft" onClick={onXem}>Xem trước</button></div>
    </div>
  );
}

export default function TuVungPdf() {
  const { S, act } = useStore();
  const J = useJlpt();
  const [tab, setTab0] = useState(() => lsGet('docnhat-pdf-tab', 'nay'));
  const setTab = (t) => { setTab0(t); lsSet('docnhat-pdf-tab', t); };
  const [loc, setLoc] = useState('tat');
  const [cap, setCap] = useState('N2');
  const [mo, setMo] = useState(null); // { trang, ten, inNgay, key }
  const [kt, setKt] = useState(null); // { ds, ten }
  const hoc = S.hoc || {};
  const daIn = hoc.in || {};
  const thuoc = (w) => daThuoc(hoc, w);
  const vd = J?.vd || {};
  const kho = useMemo(() => (J ? [...J.n2, ...J.n1] : []), [J]);

  const moIn = (key, ten, trang, inNgay) => setMo({ key, ten, trang, inNgay });
  const ghiIn = (key) => act((d) => { d.hoc = d.hoc || {}; d.hoc.in = { ...(d.hoc.in || {}), [key]: Date.now() }; });

  // Từ đã lưu (sao) có trong từ điển web
  const luu = useMemo(() => Object.keys(S.words).filter((k) => V[k]).sort((a, b) => S.words[a].ts - S.words[b].ts)
    .map((k) => ({ w: k, r: V[k].r, hv: V[k].hv, m: V[k].m, st: S.words[k].st })), [S.words]);
  // Từ N1, N2 xuất hiện trong các bài đọc và video của web
  const trongBai = useMemo(() => {
    if (!J) return { N2: [], N1: [] };
    const o = { N2: [], N1: [] };
    for (const k in V) { const c = J.cap[k]; if (c) o[c].push({ w: k, r: V[k].r, hv: V[k].hv, m: V[k].m }); }
    return o;
  }, [J]);
  const khoCau = useKhoCau();
  const cau = useMemo(() => S.hls.filter((h) => byId(h.pid)).sort((a, b) => a.ts - b.ts).map((h) => {
    const p = byId(h.pid);
    return { id: h.id, st: h.st, toks: p.toks.slice(h.a, h.b + 1).map((t) => ({ s: t.s, r: t.r })), m: hlMeaning(h) };
  }), [S.hls, khoCau]);

  if (!J) return <p className="muted" style={{ padding: 20 }}>Đang tải danh sách từ…</p>;

  const dsBo = (L, prefix, tenBo) => chia(L, BO).map((ds, i) => ({ key: `${prefix}-${i}`, ten: `${tenBo} · Bộ ${i + 1}`, sub: `Từ ${i * BO + 1} đến ${i * BO + ds.length}`, ds, bd: i * BO }));
  const listBo = (bos) => {
    const hien = bos.filter((b) => loc === 'tat' || (loc === 'chua' ? !daIn[b.key] : b.ds.some((x) => !thuoc(x.w))));
    return <>
      {hien.slice(0, 60).map((b) => (
        <BoCard key={b.key} ten={b.ten} sub={b.sub} ds={b.ds} daIn={daIn[b.key]} thuoc={thuoc} nKw={b.ds.filter((x) => vd[x.w]).length}
          onIn={() => moIn(b.key, b.ten, toBoTu({ ds: b.ds, t: b.ten, bd: b.bd, vd }), true)}
          onXem={() => moIn(b.key, b.ten, toBoTu({ ds: b.ds, t: b.ten, bd: b.bd, vd }), false)} />
      ))}
      {hien.length > 60 && <p className="muted tv-note">Còn {hien.length - 60} bộ nữa. Chọn "Chưa in" để thấy các bộ tiếp theo.</p>}
      {!hien.length && <div className="empty"><b>Không có bộ nào</b>Đổi bộ lọc để xem.</div>}
    </>;
  };
  const LOC = [['tat', 'Tất cả'], ['chua', 'Chưa in'], ['hoc', 'Chưa thuộc']];

  let body;
  if (tab === 'nay') body = <HomNay J={J} hoc={hoc} vd={vd} kho={kho} thuoc={thuoc} daIn={daIn} moIn={moIn} setKt={setKt} act={act} />;
  else if (tab === 'n1' || tab === 'n2') {
    const L = tab === 'n1' ? J.n1 : J.n2, lv = tab.toUpperCase();
    const chua = L.filter((x) => x.chuaDich).length;
    body = <>
      <div className="tv-card"><b>Từ {lv} theo danh sách JLPT</b>
        <p>{L.length} từ {lv} (đã bỏ từ trùng với cấp thấp hơn), chia thành {Math.ceil(L.length / BO)} bộ 52 từ. Từ có trong bài đọc, video trên web xếp lên đầu.{chua ? ` Còn ${chua} từ đang chờ Gemini dịch nghĩa tiếng Việt, tạm hiện nghĩa tiếng Anh.` : ''}</p>
        <p><span className="sao-w">★</span> là từ rất hay dùng khi nói chuyện hằng ngày (với bạn bè, gia đình, ở chỗ làm, khi mua sắm) do Gemini chấm từng từ.</p>
        <p className="tv-nguon">Nguồn danh sách: open-anki-jlpt-decks (giấy phép MIT), dựa trên danh sách JLPT của Jonathan Waller. Dấu ★: FrequencyWords (giấy phép MIT, phụ đề OpenSubtitles).</p></div>
      <Loc value={loc} onChange={setLoc} opts={LOC} />
      {listBo(dsBo(L, tab, `JLPT ${lv}`))}
    </>;
  } else if (tab === 'tao') body = <TuTao J={J} vd={vd} hoc={hoc} act={act} moIn={moIn} setKt={setKt} />;
  else if (tab === 'luu') {
    const L = loc === 'hoc' ? luu.filter((x) => x.st === 'learn') : luu;
    body = luu.length ? <>
      <div className="tv-card"><b>{luu.length} từ đã lưu</b><p>Từ bạn gắn sao khi đọc bài hoặc xem video, cũ trước mới sau.</p></div>
      <Loc value={loc} onChange={setLoc} opts={LOC} />
      {listBo(dsBo(L, 'luu', 'Từ đã lưu'))}
    </> : <div className="empty"><b>Chưa lưu từ nào</b>Mở một bài, chạm vào từ rồi bấm Gắn sao.</div>;
  } else if (tab === 'bai') {
    const L = trongBai[cap];
    body = <>
      <div className="tv-card"><b>Từ N1, N2 trong các bài trên web</b><p>Gom từ mọi bài đọc và video, bỏ từ trùng. Có bài mới thì từ mới tự thêm vào cuối.</p></div>
      <Loc value={cap} onChange={setCap} opts={[['N2', `N2 · ${trongBai.N2.length} từ`], ['N1', `N1 · ${trongBai.N1.length} từ`]]} />
      {L.length ? listBo(dsBo(L, 'bai' + cap, `Trong bài ${cap}`)) : <div className="empty"><b>Chưa có từ {cap}</b>Đọc thêm bài hoặc quét video để có từ.</div>}
    </>;
  } else {
    const L = loc === 'chua' ? cau.filter((c) => !daIn['cau-' + c.id]) : cau;
    body = cau.length ? <>
      <div className="tv-card"><div className="r"><b>{cau.length} câu đã lưu</b><span>16 câu mỗi tờ</span></div><p>Mỗi dòng là câu tiếng Nhật có furigana, bên phải là nghĩa.</p>
        <div className="row2"><button className="btn accent" disabled={!L.length} onClick={() => moIn('cau', 'Câu đã lưu', toCau(L, 'Câu đã lưu'), true)}><Icon n="down" />Tải PDF ({Math.ceil(L.length / 16)} tờ)</button>
          <button className="btn soft" disabled={!L.length} onClick={() => moIn('cau', 'Câu đã lưu', toCau(L, 'Câu đã lưu'), false)}>Xem trước</button></div></div>
      <Loc value={loc === 'hoc' ? 'tat' : loc} onChange={setLoc} opts={[['tat', 'Tất cả'], ['chua', 'Chưa in']]} />
      {L.slice(0, 40).map((c) => <div key={c.id} className="tv-cau"><p lang="ja">{c.toks.map((x) => x.s).join('')}{cauHayNoi(c.toks) && <span className="sao-c">★ hay nói</span>}</p><span>{c.m}</span></div>)}
    </> : <div className="empty"><b>Chưa lưu câu nào</b>Bôi đen một đoạn trong bài rồi bấm "Lưu và tô vàng".</div>;
  }

  return (
    <div className="tvp">
      <Chips value={tab} onChange={(t) => { setTab(t); setLoc('tat'); }} opts={TABS} />
      {body}
      {mo && <InA4 ten={mo.ten} trang={mo.trang} vd={vd} thuoc={thuoc} inNgay={mo.inNgay} onClose={() => setMo(null)}
        onDaIn={() => { ghiIn(mo.key); if (mo.key === 'cau') act((d) => { d.hoc = d.hoc || {}; d.hoc.in = { ...(d.hoc.in || {}) }; cau.forEach((c) => { d.hoc.in['cau-' + c.id] = Date.now(); }); }); }} />}
      {kt && <div className="kt-wrap"><KiemTra ds={kt.ds} kho={kho} ten={kt.ten} onClose={(xong) => { if (xong && kt.hom) act((d) => { d.hoc.xong = { ...(d.hoc.xong || {}), [kt.hom]: Date.now() }; }); setKt(null); }} /></div>}
    </div>
  );
}

/* ---------- Trang Hôm nay ---------- */
const TEN_NGAY = { moi: 'Học bài mới', on3: 'Kiểm tra lại 3 ngày trước', tuan: 'Tổng ôn cả tuần' };
function HomNay({ J, hoc, vd, kho, thuoc, daIn, moIn, setKt, act }) {
  if (!hoc.bd) return (
    <div className="tv-card tv-bat">
      <b>Lịch học 1 tuần, song song N2 và N1</b>
      <ul>
        <li>Ngày 1 đến 3: mỗi ngày 52 từ mới (26 từ N2 và 26 từ N1), rồi ôn từ sai hôm trước.</li>
        <li>Ngày 4: không học từ mới, kiểm tra lại toàn bộ từ của ngày 1 đến 3.</li>
        <li>Ngày 5 và 6: mỗi ngày 52 từ mới, rồi ôn từ sai.</li>
        <li>Ngày 7: tổng ôn cả tuần, chỉ viết lại những từ còn sai.</li>
      </ul>
      <p>Mỗi ngày: tải PDF, học và viết trên giấy, rồi quay lại đây làm bài kiểm tra.</p>
      <button className="btn accent" onClick={() => act((d) => { d.hoc = { ...(d.hoc || {}), bd: ngayStr() }; })}>Bắt đầu từ hôm nay</button>
    </div>
  );
  const v = viecHomNay(J, hoc);
  const hom = ngayStr();
  const key = 'ngay-' + hom;
  const tenIn = v.loai === 'moi' ? `Bài ${v.bai + 1} · N2 và N1` : TEN_NGAY[v.loai];
  const lamXong = hoc.xong?.[hom];
  const inBai = (ngay) => moIn(key, tenIn, toBoTu({ ds: v.kt, t: tenIn, bd: 0, vd, kaiwa: v.loai === 'moi' }), ngay);
  const ktTu = [...v.kt, ...v.on];
  return <>
    <div className="tv-card tv-nay">
      <div className="r"><b>Tuần {v.tuan + 1} · Ngày {v.ngayThu}</b><span>{lamXong ? 'đã kiểm tra xong' : daIn[key] ? 'đã in' : ''}</span></div>
      <h3>{TEN_NGAY[v.loai]}</h3>
      <p>{v.loai === 'moi' ? `Bài ${v.bai + 1}: 26 từ N2 và 26 từ N1.` : `${v.kt.length} từ cần kiểm tra lại.`}{v.on.length ? ` Có thêm ${v.on.length} từ sai cần ôn.` : ''}</p>
      <ol className="tv-buoc">
        <li className={daIn[key] ? 'ok' : ''}>Tải PDF và in ra</li>
        <li>Học, viết từ ra giấy</li>
        <li className={lamXong ? 'ok' : ''}>Làm bài kiểm tra trên web</li>
      </ol>
      <div className="row2">
        {v.kt.length > 0 && <button className="btn accent" onClick={() => inBai(true)}><Icon n="down" />Tải PDF</button>}
        <button className="btn soft" disabled={!ktTu.length} onClick={() => setKt({ ds: ktTu, ten: 'Kiểm tra hôm nay', hom })}>Kiểm tra {ktTu.length} từ</button>
      </div>
      {v.kt.length > 0 && <button className="tv-link" onClick={() => inBai(false)}>Xem trước các tờ</button>}
    </div>
    {v.loai === 'moi' && <div className="tv-card"><b>Từ hôm nay</b>
      <div className="tv-luoi">{v.kt.map((x) => <span key={x.w} className={thuoc(x.w) ? 'ok' : ''}><b lang="ja">{x.w}{hayNoi(x.w) && <span className="sao-w" aria-label="hay dùng khi nói">★</span>}</b><small>{(x.m || '').split(',')[0]}</small></span>)}</div></div>}
    {v.on.length > 0 && <div className="tv-card"><b>Từ sai cần ôn</b>
      <div className="tv-luoi">{v.on.map((x) => <span key={x.w}><b lang="ja">{x.w}{hayNoi(x.w) && <span className="sao-w" aria-label="hay dùng khi nói">★</span>}</b><small>{(x.m || '').split(',')[0]}</small></span>)}</div>
      <div className="row2"><button className="btn soft" onClick={() => setKt({ ds: v.on, ten: 'Ôn từ sai' })}>Ôn {v.on.length} từ sai</button></div></div>}
    <div className="tv-card tv-tien">
      <b>Tiến độ</b>
      <p>N2: {Math.min(v.bai, Math.ceil(J.n2.length / 26))} / {Math.ceil(J.n2.length / 26)} bài · N1: {Math.min(v.bai, Math.ceil(J.n1.length / 26))} / {Math.ceil(J.n1.length / 26)} bài · Đã thuộc {Object.values(hoc.tu || {}).filter((t) => t.box >= 3).length} từ</p>
      <button className="tv-link" onClick={() => { if (confirm('Bắt đầu lại lịch từ hôm nay? Kết quả kiểm tra vẫn giữ.')) act((d) => { d.hoc.bd = ngayStr(); }); }}>Bắt đầu lại lịch từ hôm nay</button>
    </div>
  </>;
}
