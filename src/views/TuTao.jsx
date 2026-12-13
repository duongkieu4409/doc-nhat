// Tab nhỏ "Tự tạo": dán đoạn văn, danh sách từ hoặc chọn ảnh để tạo bộ từ và in PDF.
// Đoạn văn và ảnh: nhờ Gemini qua máy chủ tab Quét (POST /tao). Không gọi được thì đoạn văn dùng từ điển có sẵn trong web.
// Danh sách từ: tra từ điển có sẵn trước, từ nào chưa có mới hỏi Gemini.
import { useMemo, useRef, useState } from 'react';
import { Icon } from '../components/ui.jsx';
import { V } from '../lib/text.js';
import { quetApi } from '../lib/quet.js';
import { manh, ngayStr } from '../lib/jlpt.js';
import { hayNoi, cauHayNoi } from '../lib/jlpt.js';
import { toBoTu, toCau } from './InA4.jsx';

const KIEU = [['chu', 'Dán đoạn văn'], ['tu', 'Danh sách từ'], ['anh', 'Ảnh']];
const KJ = /[一-龯々]/, KATA = /[ァ-ヶー]/;

// Từ điển gộp: JLPT N1, N2 và từ trong các bài của web
function tuDien(J) {
  const d = new Map();
  for (const k in V) d.set(k, { w: k, r: V[k].r || '', hv: V[k].hv || '', m: V[k].m || '' });
  for (const x of [...J.n2, ...J.n1]) if (!d.has(x.w) || !d.get(x.w).m) d.set(x.w, { w: x.w, r: x.r, hv: x.hv, m: x.m });
  const idx = new Map(); // phần chữ Hán đầu từ → [{w, duoi}]
  for (const [w] of d) {
    const m = w.replace(/^～/, '').match(/^([一-龯々]+)(.*)$/);
    if (m) { if (!idx.has(m[1])) idx.set(m[1], []); idx.get(m[1]).push({ w, duoi: m[2] }); }
  }
  return { d, idx };
}

// Tách từ đơn giản: chữ Hán + đuôi kana (chấp nhận đuôi đã chia: 呆れた khớp 呆れる), chuỗi katakana
function tachTu(chu, T) {
  const out = [], co = new Set();
  const them = (w) => { if (!co.has(w)) { co.add(w); out.push(T.d.get(w)); } };
  for (let i = 0; i < chu.length;) {
    if (KJ.test(chu[i])) {
      let j = i; while (j < chu.length && KJ.test(chu[j])) j++;
      const sau = chu.slice(j, j + 6);
      let hit = null;
      for (let n = j - i; n > 0 && !hit; n--) {
        const ds = T.idx.get(chu.slice(i, i + n)) || [];
        const dung = n === j - i ? ds.filter((x) => x.duoi && sau.startsWith(x.duoi)).sort((a, b) => b.duoi.length - a.duoi.length)[0]
          || ds.find((x) => !x.duoi)
          || ds.filter((x) => x.duoi.length > 1 && sau.startsWith(x.duoi.slice(0, -1))).sort((a, b) => b.duoi.length - a.duoi.length)[0]
          : ds.find((x) => !x.duoi);
        if (dung) hit = { w: dung.w, n };
      }
      if (hit) { them(hit.w); i += hit.n; } else i = j;
    } else if (KATA.test(chu[i])) {
      let j = i; while (j < chu.length && KATA.test(chu[j])) j++;
      const w = chu.slice(i, j); if (w.length > 1 && T.d.has(w)) them(w); i = j;
    } else i++;
  }
  return out;
}

// Dòng danh sách từ: "từ", hoặc "từ, cách đọc, nghĩa" (cách nhau bằng tab, dấu phẩy, 、 hoặc :)
function docDong(s, T) {
  const p = s.split(/\t|[,，、:：]|\s{2,}/).map((x) => x.trim()).filter(Boolean);
  if (!p.length) return null;
  const w = p[0].replace(/\s.*$/, ''), co = T.d.get(w);
  const r = p.find((x, i) => i > 0 && /^[ぁ-んァ-ヶー]+$/.test(x)) || co?.r || '';
  const m = p.filter((x, i) => i > 0 && x !== r).join(', ') || co?.m || '';
  return { w, r: r === w ? '' : r, hv: co?.hv || '', m };
}

// Ảnh → JPEG cạnh dài tối đa 1600px, trả base64
const nenAnh = (f) => new Promise((ok, loi) => {
  const img = new Image();
  img.onload = () => {
    const k = Math.min(1, 1600 / Math.max(img.width, img.height));
    const c = document.createElement('canvas'); c.width = Math.round(img.width * k); c.height = Math.round(img.height * k);
    c.getContext('2d').drawImage(img, 0, 0, c.width, c.height); URL.revokeObjectURL(img.src);
    ok(c.toDataURL('image/jpeg', 0.85).split(',')[1]);
  };
  img.onerror = () => loi(new Error('Không mở được ảnh này'));
  img.src = URL.createObjectURL(f);
});

const sachTu = (x) => ({ w: String(x.w || '').trim(), r: String(x.r || '').trim(), hv: String(x.hv || '').trim(), m: String(x.m || '').trim() });

export default function TuTao({ J, vd, hoc, act, moIn, setKt }) {
  const T = useMemo(() => tuDien(J), [J]);
  const [kieu, setKieu] = useState('chu');
  const [chu, setChu] = useState('');
  const [anh, setAnh] = useState(null); // { f, url }
  const [dang, setDang] = useState(false);
  const [bao, setBao] = useState('');
  const [kq, setKq] = useState(null); // { ten, ds, cau }
  const file = useRef(null);
  const bo = hoc.tao || [];

  async function lay() {
    setDang(true); setBao(''); setKq(null);
    const ten = (kieu === 'anh' ? 'Từ trong ảnh' : 'Bộ tự tạo') + ' · ' + ngayStr().slice(5).replace('-', '/');
    try {
      let ds = [], cau = [], note = '';
      if (kieu === 'tu') {
        ds = chu.split('\n').map((s) => docDong(s, T)).filter((x) => x && x.w);
        const thieu = ds.filter((x) => !x.m);
        if (thieu.length) {
          try {
            const r = await quetApi('/tao', { loai: 'tu', chu: thieu.map((x) => x.w).join('\n') });
            const g = new Map(r.tu.map((x) => [x.w, sachTu(x)]));
            ds = ds.map((x) => (x.m ? x : { ...x, ...(g.get(x.w) || {}), w: x.w }));
          } catch (e) { note = `${thieu.length} từ chưa có nghĩa (${e.message}).`; }
        }
      } else {
        try {
          const r = kieu === 'anh' ? await quetApi('/tao', { loai: 'anh', anh: await nenAnh(anh.f), mime: 'image/jpeg' }) : await quetApi('/tao', { loai: 'chu', chu });
          ds = r.tu.map(sachTu); cau = r.cau.filter((c) => c && c.j).map((c) => ({ j: String(c.j), v: String(c.v || '') }));
        } catch (e) {
          if (kieu === 'anh') throw e;
          ds = tachTu(chu, T); note = `Gemini chưa dùng được (${e.message}), đã lấy từ bằng từ điển có sẵn.`;
        }
      }
      const co = new Set();
      ds = ds.filter((x) => x.w && !co.has(x.w) && co.add(x.w)).map((x) => ({ ...x, m: x.m || T.d.get(x.w)?.m || '' }));
      if (!ds.length && !cau.length) throw new Error('Không tìm thấy từ vựng nào');
      setKq({ ten, ds, cau }); setBao(note);
    } catch (e) { setBao(e.message); }
    setDang(false);
  }

  const trang = (b) => [...toBoTu({ ds: b.ds, t: b.ten, vd, kaiwa: true }),
    ...(b.cau?.length ? toCau(b.cau.map((c, i) => ({ id: i, toks: manh(c.j).map((x) => ({ s: x.s, r: x.r || '' })), m: c.v })), b.ten) : [])];
  const luu = () => { const id = 'tao-' + Date.now(); act((d) => { d.hoc = d.hoc || {}; d.hoc.tao = [{ id, ...kq, ts: Date.now() }, ...(d.hoc.tao || [])]; }); setKq(null); setChu(''); setAnh(null); };
  const xoa = (id) => act((d) => { d.hoc.tao = (d.hoc.tao || []).filter((b) => b.id !== id); });
  const nut = (b, key) => <div className="row2">
    <button className="btn accent" disabled={!b.ds.length && !b.cau?.length} onClick={() => moIn(key, b.ten, trang(b), true)}><Icon n="down" />Tải PDF</button>
    <button className="btn soft" onClick={() => moIn(key, b.ten, trang(b), false)}>Xem trước</button>
    <button className="btn soft" disabled={!b.ds.some((x) => x.m)} onClick={() => setKt({ ds: b.ds.filter((x) => x.m), ten: b.ten })}>Kiểm tra</button></div>;

  return <>
    <div className="tv-card"><b>Tự tạo bộ từ</b>
      <p>Dán đoạn văn, danh sách từ hoặc chọn ảnh có chữ tiếng Nhật. Web lấy từ vựng, nghĩa và câu rồi làm thành các tờ A4 như các bộ khác.</p>
      <div className="kt-seg tt-seg" role="tablist">{KIEU.map(([k, t]) => <button key={k} role="tab" aria-selected={kieu === k} className={kieu === k ? 'on' : ''} onClick={() => { setKieu(k); setBao(''); }}>{t}</button>)}</div>
      {kieu !== 'anh' ? <textarea className="tt-o" lang="ja" value={chu} onChange={(e) => setChu(e.target.value)} rows={kieu === 'tu' ? 8 : 7}
        placeholder={kieu === 'tu' ? '予約\n取り消す, とりけす, hủy bỏ\n曖昧\t(mỗi dòng một từ, có thể ghi kèm cách đọc và nghĩa)' : 'Dán đoạn tiếng Nhật: bài báo, tin nhắn, lời thoại...'} aria-label="Nội dung" />
        : <div className="tt-anh">
          <input ref={file} type="file" accept="image/*" hidden onChange={(e) => { const f = e.target.files[0]; if (f) setAnh({ f, url: URL.createObjectURL(f) }); e.target.value = ''; }} />
          {anh ? <img src={anh.url} alt="Ảnh đã chọn" /> : null}
          <button className="btn soft" onClick={() => file.current.click()}><Icon n="plus" />{anh ? 'Chọn ảnh khác' : 'Chọn hoặc chụp ảnh'}</button>
        </div>}
      <button className="btn accent tt-lay" disabled={dang || (kieu === 'anh' ? !anh : !chu.trim())} onClick={lay}>{dang ? 'Đang lấy từ...' : 'Lấy từ vựng'}</button>
      {bao && <p className="tt-bao" role="status">{bao}</p>}
    </div>

    {kq && <div className="tv-card">
      <input className="tt-ten" value={kq.ten} onChange={(e) => setKq({ ...kq, ten: e.target.value })} aria-label="Tên bộ" />
      <p>{kq.ds.length} từ{kq.cau.length ? ` · ${kq.cau.length} câu` : ''}. Bấm dấu × để bỏ từ không cần học.</p>
      <div className="tv-luoi">{kq.ds.map((x) => <span key={x.w} className="tt-tu"><b lang="ja">{x.w}{hayNoi(x.w) && <span className="sao-w" aria-label="hay dùng khi nói">★</span>}</b><small>{x.m || 'chưa có nghĩa'}</small>
        <button aria-label={'Bỏ ' + x.w} onClick={() => setKq({ ...kq, ds: kq.ds.filter((y) => y.w !== x.w) })}><Icon n="x" /></button></span>)}</div>
      {nut(kq, 'tao-moi')}
      <button className="btn soft tt-luu" onClick={luu}>Lưu bộ này</button>
    </div>}

    {bo.map((b) => <div key={b.id} className="tv-bo">
      <div className="r"><b>{b.ten}</b><span>{b.ds.length} từ{b.cau?.length ? ` · ${b.cau.length} câu` : ''}</span></div>
      {nut(b, b.id)}
      <button className="tv-link" onClick={() => xoa(b.id)}>Xoá bộ này</button>
    </div>)}
  </>;
}
