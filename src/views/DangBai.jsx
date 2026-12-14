// Tab lớn "Bài đăng": nội dung soạn sẵn cho bài Facebook, TikTok (chùm ảnh vuốt ngang).
// Người dùng chép chữ từng ảnh sang công cụ làm ảnh. Kho bài do Gemini soạn (scripts/dang.py → src/data/dang.json).
// Lịch: Từ vựng mỗi ngày đăng hằng ngày, Phân biệt 2 từ thứ 3 và thứ 6, Kaiwa chủ nhật.
import { useEffect, useState } from 'react';
import { useStore } from '../store.jsx';
import { Icon } from '../components/ui.jsx';
import { ngayStr } from '../lib/jlpt.js';

const LOAI = { tv: 'Từ vựng mỗi ngày', pb: 'Phân biệt 2 từ', kw: 'Kaiwa 1 phút' };
const SEG = [['nay', 'Hôm nay'], ['tv', 'Từ vựng'], ['pb', 'Phân biệt'], ['kw', 'Kaiwa'], ['da', 'Đã đăng']];
const ABC = 'ABC';
const FURI = /\[([^:\]]+):([^\]]+)\]/g;
const tran = (j = '') => j.replace(FURI, '$1'); // chỉ chữ
const doc = (j = '') => j.replace(FURI, '$2'); // cả câu bằng kana
const furi = (j = '') => j.replace(FURI, '$1（$2）'); // 漢字（よみ）
const tuDoc = (w, r) => (r && r !== w ? `${w}（${r}）` : w);

// Hiện chữ Hán kèm furigana
function R({ j }) {
  const out = []; let i = 0, m; FURI.lastIndex = 0;
  while ((m = FURI.exec(j))) { if (m.index > i) out.push(j.slice(i, m.index)); out.push(<ruby key={m.index}>{m[1]}<rt>{m[2]}</rt></ruby>); i = m.index + m[0].length; }
  out.push(j.slice(i));
  return <span lang="ja">{out}</span>;
}
const Cau = ({ j, vn }) => <div className="db-cau"><div className="j"><R j={j} /></div>{vn && <div className="v">{vn}</div>}</div>;
const cauChu = (j, vn) => `${tran(j)}\n(${doc(j)})${vn ? '\n' + vn : ''}`;

// Thay một từ trong câu có furigana bằng chỗ trống ＿＿ (giữ furigana phần còn lại)
function boTrong(j, tu) {
  const tk = j.split(/(\[[^\]]+\])/).flatMap((p) => (p.startsWith('[') ? [{ s: tran(p), raw: p }] : [...p].map((c) => ({ s: c, raw: c }))));
  for (let i = 0; i < tk.length; i++) {
    let k = i, t = '';
    while (k < tk.length && t.length < tu.length) t += tk[k++].s;
    if (t === tu) return [...tk.slice(0, i).map((x) => x.raw), '＿＿', ...tk.slice(k).map((x) => x.raw)].join('');
  }
  return tran(j).replace(tu, '＿＿');
}

// Mỗi bài → danh sách ảnh: { ten, xem (hiện trên web), chu (chữ để chép) }
function anhCua(loai, b, dapCu) {
  if (loai === 'tv') {
    const ds = b.tu;
    return [
      { ten: 'Bìa', xem: <><small>TỪ VỰNG MỖI NGÀY</small><h3>{b.tieu}</h3><p>Kèm câu người Nhật hay nói</p><p className="db-chips" lang="ja">{ds.map((x) => <span key={x.w}>{x.w}</span>)}</p><p className="db-mo">Vuốt →</p></>,
        chu: `TỪ VỰNG MỖI NGÀY\n${b.tieu}\nKèm câu người Nhật hay nói\n${ds.map((x) => x.w).join('   ')}\nVuốt →` },
      ...ds.map((x, i) => ({ ten: `Từ ${i + 1}/5`, xem: <><small>{b.chu} · {i + 1}/5</small><div className="db-tu"><ruby lang="ja">{x.w}<rt>{x.r !== x.w ? x.r : ''}</rt></ruby><em>{x.hv}</em><b>{x.m}</b></div>
        <small>Câu hay nói</small><Cau j={x.cau} vn={x.vn} />{x.kem?.[0] && <p>Đi kèm: <R j={x.kem[0]} /></p>}</>,
        chu: `${b.chu} · ${i + 1}/5\n${tuDoc(x.w, x.r)}\n${x.hv}\n${x.m}\n\nCâu hay nói:\n${cauChu(x.cau, x.vn)}${x.kem?.[0] ? '\n\nĐi kèm: ' + furi(x.kem[0]) : ''}` })),
      { ten: 'Bảng ôn', xem: <><h3>Ôn lại 5 từ hôm nay</h3><ul className="db-on">{ds.map((x) => <li key={x.w}><span lang="ja">{tuDoc(x.w, x.r)}</span><b>{x.m}</b></li>)}</ul><p>Lưu lại, tối nay che nghĩa đọc thử nhé</p></>,
        chu: `Ôn lại 5 từ hôm nay\n${ds.map((x) => `☐ ${tuDoc(x.w, x.r)}  ${x.m}`).join('\n')}\nLưu lại, tối nay che nghĩa đọc thử nhé` },
      { ten: 'Câu đố', xem: <><h3>Đố bạn điền từ nào?</h3><Cau j={b.do.cau} vn={b.do.vn} /><ol className="db-chon" lang="ja">{b.do.chon.map((c, i) => <li key={c} className={i === b.do.dap ? 'dung' : ''}>{ABC[i]}. {c}</li>)}</ol><p>Comment A, B hay C nhé. Mai có đáp án</p></>,
        chu: `Đố bạn điền từ nào?\n${cauChu(b.do.cau, b.do.vn)}\n${b.do.chon.map((c, i) => `${ABC[i]}. ${c}`).join('\n')}\nComment A, B hay C nhé. Mai có đáp án`,
        ghi: `Đáp án: ${ABC[b.do.dap]}. ${b.do.chon[b.do.dap]}` },
      { ten: 'Caption', cap: true, xem: <p className="db-cap">{(dapCu ? dapCu + '\n\n' : '') + b.cap}</p>, chu: (dapCu ? dapCu + '\n\n' : '') + b.cap },
    ];
  }
  if (loai === 'pb') {
    const mot = (x, i) => ({ ten: `Từ ${i + 1}/2`, xem: <><div className="db-tu"><ruby lang="ja">{x.w}<rt>{x.r !== x.w ? x.r : ''}</rt></ruby><em>{x.hv}</em></div>
      <dl className="db-dl"><dt>Giống ở Việt Nam</dt><dd>{x.giong}</dd><dt>Dùng khi</dt><dd>{x.dung}</dd><dt>Câu nói</dt><dd><Cau j={x.cau} vn={x.vn} /></dd></dl></>,
      chu: `${tuDoc(x.w, x.r)}\n${x.hv}\n\nGiống ở Việt Nam: ${x.giong}\nDùng khi: ${x.dung}\n\nCâu nói:\n${cauChu(x.cau, x.vn)}` });
    return [
      { ten: 'Bìa', xem: <><small>PHÂN BIỆT 2 TỪ</small><h3>{b.tieu}</h3><p className="db-chips" lang="ja"><span>{b.a.w}</span> VS <span>{b.b.w}</span></p><p className="db-mo">Vuốt để biết →</p></>,
        chu: `PHÂN BIỆT 2 TỪ\n${b.tieu}\n${b.a.w}  VS  ${b.b.w}\nVuốt để biết →` },
      mot(b.a, 0), mot(b.b, 1),
      { ten: 'Mẹo + đố', xem: <><h3>Mẹo nhớ</h3><p className="db-meo" lang="ja">{b.meo[0]}<br />{b.meo[1]}</p><p><b>Đố bạn:</b> {b.do.hoi}</p><ol className="db-chon" lang="ja">{[b.a.w, b.b.w].map((w, i) => <li key={w} className={i === b.do.dap ? 'dung' : ''}>{ABC[i]}. {w}</li>)}</ol><p>Comment A hay B nhé</p></>,
        chu: `Mẹo nhớ\n${b.meo[0]}\n${b.meo[1]}\n\nĐố bạn: ${b.do.hoi}\nA. ${b.a.w}\nB. ${b.b.w}\nComment A hay B nhé`, ghi: `Đáp án: ${ABC[b.do.dap]}. ${[b.a.w, b.b.w][b.do.dap]}` },
      { ten: 'Caption', cap: true, xem: <p className="db-cap">{b.cap}</p>, chu: b.cap },
    ];
  }
  const tw = b.tu.map((x) => x.w);
  const trong = b.dien.map((d) => ({ ...b.thoai[d.dong], j: boTrong(b.thoai[d.dong].j, d.tu), tu: d.tu }));
  return [
    { ten: 'Bìa', xem: <><small>KAIWA 1 PHÚT</small><h3>{b.tieu}</h3><Cau j={b.thoai[0].j} /><Cau j={b.thoai[1].j} /><p>3 từ học được: <span lang="ja">{tw.join('・')}</span></p><p className="db-mo">Vuốt →</p></>,
      chu: `KAIWA 1 PHÚT\n${b.tieu}\n${tran(b.thoai[0].j)}\n${tran(b.thoai[1].j)}\n3 từ học được: ${tw.join('・')}\nVuốt →` },
    { ten: 'Hội thoại', xem: <div className="db-thoai">{b.thoai.map((x, i) => <div key={i} className={'b ' + (x.ai === 'A' ? 'l' : 'r')}><Cau j={x.j} vn={x.vn} /></div>)}<p>Đọc to theo 3 lần cho quen miệng</p></div>,
      chu: `${b.thoai.map((x) => `${x.ai}: ${cauChu(x.j, x.vn)}`).join('\n\n')}\n\nĐọc to theo 3 lần cho quen miệng` },
    { ten: 'Từ cần nhớ', xem: <><h3>Từ cần nhớ</h3>{b.tu.map((x) => <div key={x.w} className="db-nho"><b lang="ja">{tuDoc(x.w, x.r)}</b> {x.m}<Cau j={x.cau} vn={x.vn} /></div>)}</>,
      chu: `Từ cần nhớ\n${b.tu.map((x) => `${tuDoc(x.w, x.r)}  ${x.m}\n${cauChu(x.cau, x.vn)}`).join('\n\n')}` },
    { ten: 'Điền từ', xem: <><h3>Điền từ còn thiếu</h3><div className="db-thoai">{trong.map((x, i) => <div key={i} className={'b ' + (x.ai === 'A' ? 'l' : 'r')}><Cau j={x.j} vn={x.vn} /></div>)}</div><p className="db-chips" lang="ja">{[...trong].reverse().map((x) => <span key={x.tu}>{x.tu}</span>)}</p><p>Comment câu trả lời nhé</p></>,
      chu: `Điền từ còn thiếu\n${trong.map((x) => `${x.ai}: ${tran(x.j)}\n${x.vn}`).join('\n\n')}\n\n${[...trong].reverse().map((x) => x.tu).join(' ・ ')}\nComment câu trả lời nhé`, ghi: `Đáp án: ${trong.map((x) => x.tu).join(', ')}` },
    { ten: 'Caption', cap: true, xem: <p className="db-cap">{b.cap}</p>, chu: b.cap },
  ];
}

let cache = null;
const taiKho = () => (cache ||= import('../data/dang.json').then((m) => m.default));

export default function DangBai() {
  const { S, act, setToast } = useStore();
  const [kho, setKho] = useState(null);
  const [seg, setSeg] = useState('nay');
  const [mo, setMo] = useState(null); // id bài đang mở
  const [sua, setSua] = useState(null); // { i, chu }
  useEffect(() => { taiKho().then(setKho); }, []);
  useEffect(() => { scrollTo(0, 0); setSua(null); }, [mo]);
  if (!kho) return <p className="muted">Đang tải...</p>;

  const st = S.dang || { da: {}, sua: {}, bo: {} };
  const hom = ngayStr(), thu = new Date().getDay();
  const tatCa = [...kho.tv.map((b) => ['tv', b]), ...kho.pb.map((b) => ['pb', b]), ...kho.kw.map((b) => ['kw', b])];
  const tim = (id) => tatCa.find(([, b]) => b.id === id);
  const conLai = (l) => kho[l].filter((b) => !st.da?.[b.id] && !st.bo?.[b.id]);
  const keTiep = (l) => kho[l].find((b) => st.da?.[b.id] === hom) || conLai(l)[0];
  const nay = [['tv', keTiep('tv')], ...(thu === 2 || thu === 5 ? [['pb', keTiep('pb')]] : []), ...(thu === 0 ? [['kw', keTiep('kw')]] : [])];
  const chep = (t) => navigator.clipboard.writeText(t).then(() => setToast({ id: Date.now(), msg: 'Đã chép' }), () => setToast({ id: Date.now(), msg: 'Không chép được, hãy bôi đen để chép' }));
  const doi = (fn, msg) => act((d) => { d.dang = d.dang || { da: {}, sua: {}, bo: {} }; for (const k of ['da', 'sua', 'bo']) d.dang[k] = d.dang[k] || {}; fn(d.dang); }, msg);

  // Đáp án câu đố của bài từ vựng đăng trước đó, ghi lên đầu caption
  const dapCu = (b) => {
    const t = st.da?.[b.id] || hom;
    const truoc = kho.tv.filter((x) => x.id !== b.id && st.da?.[x.id] && st.da[x.id] <= t).sort((x, y) => (st.da[x.id] < st.da[y.id] ? 1 : -1))[0];
    return truoc ? `Đáp án đố hôm trước: ${ABC[truoc.do.dap]}. ${truoc.do.chon[truoc.do.dap]}` : '';
  };

  if (mo) {
    const [l, b] = tim(mo);
    const anh = anhCua(l, b, l === 'tv' ? dapCu(b) : '');
    const sb = st.sua?.[b.id] || {};
    const chuCua = (i) => sb[i] ?? anh[i].chu;
    const tatChu = anh.map((a, i) => (a.cap ? `--- Caption ---\n` : `--- Ảnh ${i + 1}: ${a.ten} ---\n`) + chuCua(i)).join('\n\n');
    return <>
      <button className="tv-link db-ve" onClick={() => setMo(null)}><Icon n="back" />Danh sách bài</button>
      <div className="tv-card"><div className="r"><b>{l === 'tv' ? b.tieu : b.tieu}</b><span>{LOAI[l]} · {anh.length - 1} ảnh</span></div>
        <p>{st.da?.[b.id] ? `Đã đăng ngày ${st.da[b.id].split('-').reverse().join('/')}.` : 'Chép chữ từng ảnh sang công cụ làm ảnh, xong bấm Đã đăng.'}</p>
        <div className="row2"><button className="btn accent" onClick={() => chep(tatChu)}><Icon n="paste" />Chép cả bài</button>
          {st.da?.[b.id] ? <button className="btn soft" onClick={() => doi((d) => { delete d.da[b.id]; })}>Bỏ đánh dấu</button>
            : <button className="btn soft" onClick={() => doi((d) => { d.da[b.id] = hom; }, 'Đã đánh dấu đăng')}><Icon n="check" />Đã đăng</button>}</div>
      </div>
      {anh.map((a, i) => <section key={i} className={'db-anh' + (a.cap ? ' cap' : '')}>
        <header><b>{a.cap ? 'Caption' : `Ảnh ${i + 1}`}</b><span>{a.cap ? '' : a.ten}</span>
          <button className="db-nut" onClick={() => setSua(sua?.i === i ? null : { i, chu: chuCua(i) })}><Icon n="pen" />Sửa</button>
          <button className="db-nut" onClick={() => chep(chuCua(i))}><Icon n="paste" />Chép</button></header>
        {sua?.i === i ? <div className="db-sua"><textarea value={sua.chu} onChange={(e) => setSua({ i, chu: e.target.value })} rows={Math.min(16, sua.chu.split('\n').length + 1)} aria-label="Sửa chữ ảnh này" />
          <div className="row2"><button className="btn accent" onClick={() => { doi((d) => { d.sua[b.id] = { ...(d.sua[b.id] || {}), [i]: sua.chu }; }); setSua(null); }}>Lưu</button>
            {sb[i] !== undefined && <button className="btn soft" onClick={() => { doi((d) => { delete d.sua[b.id][i]; }); setSua(null); }}>Về bản gốc</button>}
            <button className="btn soft" onClick={() => setSua(null)}>Huỷ</button></div></div>
          : sb[i] !== undefined ? <pre className="db-tay">{sb[i]}</pre> : <div className="db-xem">{a.xem}</div>}
        {a.ghi && <p className="db-ghi">{a.ghi} (chỉ để bạn biết, không chép)</p>}
      </section>)}
      {!st.da?.[b.id] && <button className="tv-link" onClick={() => { doi((d) => { d.bo[b.id] = 1; }, 'Đã bỏ qua bài này'); setMo(null); }}>Bỏ qua bài này</button>}
    </>;
  }

  const the = ([l, b]) => b && <button key={b.id} className="db-the" onClick={() => setMo(b.id)}>
    <span className={'db-loai ' + l}>{LOAI[l]}</span><b>{b.tieu}</b>
    <small>{l === 'tv' ? b.tu.map((x) => x.w).join('・') : l === 'pb' ? `${b.a.w} và ${b.b.w}` : b.tu.map((x) => x.w).join('・')}{st.da?.[b.id] ? ' · đã đăng ' + st.da[b.id].slice(5).split('-').reverse().join('/') : ''}</small><Icon n="next" /></button>;

  let body;
  if (!tatCa.length) body = <div className="tv-card"><b>Kho bài đang được soạn</b><p>Gemini soạn bài mỗi ngày, vài phút nữa quay lại nhé.</p></div>;
  else if (seg === 'nay') body = <>
    <div className="tv-card"><b>Hôm nay đăng {nay.filter(([, b]) => b).length} bài</b><p>Lịch: Từ vựng mỗi ngày đăng hằng ngày. Thêm Phân biệt 2 từ vào thứ 3 và thứ 6, Kaiwa 1 phút vào chủ nhật.</p></div>
    {nay.map(the)}
    <p className="muted db-con">Còn sẵn {conLai('tv').length} bài từ vựng, {conLai('pb').length} bài phân biệt, {conLai('kw').length} bài kaiwa.</p></>;
  else if (seg === 'da') { const ds = tatCa.filter(([, b]) => st.da?.[b.id]).sort((x, y) => (st.da[x[1].id] < st.da[y[1].id] ? 1 : -1)); body = ds.length ? ds.map(the) : <p className="muted">Chưa đăng bài nào.</p>; }
  else body = <>{conLai(seg).map((b) => the([seg, b]))}{!conLai(seg).length && <p className="muted">Hết bài chưa đăng, Gemini sẽ soạn thêm.</p>}</>;

  return <>
    <div className="kt-seg" role="tablist">{SEG.map(([k, t]) => <button key={k} role="tab" aria-selected={seg === k} className={seg === k ? 'on' : ''} onClick={() => setSeg(k)}>{t}</button>)}</div>
    {body}
  </>;
}
