import { useEffect, useState } from 'react';
import { Icon } from '../components/ui.jsx';
import { VIDEOS } from '../lib/video.js';
import Kenh, { chuDau } from './Kenh.jsx';
import { QUET_URL_MAC_DINH, quetApi, quetCfg, quetLuu } from '../lib/quet.js';

const mmss = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
const host = (u) => { try { return new URL(u).hostname.replace(/^www\./, ''); } catch { return u; } };
const LOAI = { video: 'Link video', file: 'File video', trang: 'Để máy chủ tự tìm trong trang' };
const K_GUI = 'docnhat-quet-gui'; // các link đã gửi: [{id, url, title, ts}]
const K_TAB = 'docnhat-quet-tab'; // tab kênh đang mở
const TAI_MAC = /tiktok\.com|youtube\.com|youtu\.be/;

function Cfg({ onDone }) {
  const [co, setCo] = useState(null), [tk, setTk] = useState(''), [mk, setMk] = useState('');
  const [err, setErr] = useState(''), [busy, setBusy] = useState(false);
  useEffect(() => { quetApi('/tai-khoan').then((d) => setCo(d.co)).catch((e) => setErr(e.message)); }, []);
  const go = async (e) => {
    e.preventDefault(); setErr(''); setBusy(true);
    try { const d = await quetApi(co ? '/dang-nhap' : '/dang-ky', { tk, mk }); quetLuu(QUET_URL_MAC_DINH, d.ma); onDone(); }
    catch (x) { setErr(x.message); }
    setBusy(false);
  };
  if (co === null) return <div className="qt-box"><p className="note" style={{ marginTop: 0 }}>{err || 'Đang mở…'}</p></div>;
  return (
    <form className="qt-box" onSubmit={go}>
      <p className="note" style={{ marginTop: 0 }}>{co ? 'Đăng nhập để gửi video làm bài. Mỗi máy chỉ đăng nhập một lần.' : 'Lần đầu dùng: tự đặt tên đăng nhập và mật khẩu. Các máy khác đăng nhập bằng đúng tên và mật khẩu này.'}</p>
      <label className="fld"><span>Tên đăng nhập</span><input name="username" autoComplete="username" autoCapitalize="none" value={tk} onChange={(e) => setTk(e.target.value)} /></label>
      <label className="fld"><span>Mật khẩu</span><input name="password" type="password" autoComplete={co ? 'current-password' : 'new-password'} value={mk} onChange={(e) => setMk(e.target.value)} /></label>
      <div className="acts"><button className="btn accent" disabled={busy || tk.trim().length < 3 || mk.length < 6}>{busy ? 'Đang gửi…' : co ? 'Đăng nhập' : 'Tạo tài khoản'}</button></div>
      {err && <p className="note err">{err}</p>}
    </form>
  );
}

export default function Quet({ onOpen }) {
  const [cfg, setCfg] = useState(!!quetCfg().ma);
  const [link, setLink] = useState(''), [busy, setBusy] = useState(''), [err, setErr] = useState('');
  const [kq, setKq] = useState(null), [chon, setChon] = useState({});
  const [gui, setGui] = useState(() => JSON.parse(localStorage.getItem(K_GUI) || '[]'));
  const [td, setTd] = useState(null);
  // Mỗi kênh đã quét là một tab; danh sách kênh lưu trên máy chủ nên máy nào cũng thấy
  const [kenhs, setKenhs] = useState([]);
  const [tab, setTabRaw] = useState(() => localStorage.getItem(K_TAB) || '');
  const setTab = (t) => { t ? localStorage.setItem(K_TAB, t) : localStorage.removeItem(K_TAB); setTabRaw(t); window.scrollTo(0, 0); };
  const taiKenh = () => quetApi('/kenh-ds').then((d) => setKenhs(d.ds)).catch(() => {});
  const choKenh = kenhs.some((k) => k.cho);
  useEffect(() => {
    if (!cfg) return;
    taiKenh(); const t = setInterval(taiKenh, choKenh ? 5000 : 60000);
    return () => clearInterval(t);
  }, [cfg, choKenh]);
  const kSel = kenhs.find((k) => k.slug === tab);

  const xong = new Set(VIDEOS.map((v) => v.id));
  const cho = gui.filter((x) => !xong.has(x.id));

  // Còn link đang làm thì hỏi tiến độ mỗi 20 giây
  useEffect(() => {
    if (!cfg || !cho.length) return;
    let dead = false;
    const hoi = () => quetApi('/tien-do?ids=' + cho.map((x) => x.id).join(',')).then((d) => !dead && setTd(d.st)).catch(() => {});
    hoi(); const t = setInterval(hoi, 20000);
    return () => { dead = true; clearInterval(t); };
  }, [cfg, cho.length]);

  if (!cfg) return <Cfg onDone={() => setCfg(true)} />;

  const dan = async () => { try { setLink((await navigator.clipboard.readText()).trim()); } catch { setErr('Trình duyệt không cho đọc bộ nhớ tạm, hãy dán bằng tay.'); } };
  const quet = async () => {
    setErr(''); setKq(null); setBusy('quet');
    try {
      const d = await quetApi('/quet?url=' + encodeURIComponent(link.trim()));
      if (d.kenh) { await taiKenh(); setTab(d.kenh); setLink(''); }
      else { setKq(d); setChon(d.ds.length ? { 0: true } : {}); }
    } catch (e) { setErr('Không quét được trang: ' + e.message); }
    setBusy('');
  };
  const lam = async () => {
    setErr(''); setBusy('lam');
    const ds = kq.ds.filter((_, i) => chon[i]);
    const moi = [];
    try {
      for (let i = 0; i < ds.length; i++) {
        const x = ds[i];
        const r = await quetApi('/them', { url: x.url, note: [x.title, kq.trang !== x.url ? 'Từ trang ' + kq.trang : ''].filter(Boolean).join(' · '), so: ds.length > 1 ? i + 1 : 0 });
        moi.push({ id: r.id, url: x.url, title: x.title || host(x.url), ts: Date.now() });
      }
    } catch (e) { setErr('Gửi chưa được: ' + e.message); }
    const all = [...moi, ...gui].slice(0, 200);
    localStorage.setItem(K_GUI, JSON.stringify(all)); setGui(all);
    if (moi.length) { setKq(null); setLink(''); }
    setBusy('');
  };
  const n = Object.values(chon).filter(Boolean).length;
  const daGui = new Set([...gui.map((x) => x.url), ...VIDEOS.map((v) => v.url).filter(Boolean)]);
  const loiCua = (id) => VIDEOS.find((v) => v.id === id)?.loi;

  const hang = kenhs.length > 0 && (
    <div className="kt-tabs" role="tablist" aria-label="Kênh đã lưu">
      <button role="tab" aria-selected={!kSel} className={'kt-tb' + (!kSel ? ' on' : '')} onClick={() => setTab('')}><Icon n="plus" />Dán link</button>
      {kenhs.map((k) => (
        <button key={k.slug} role="tab" aria-selected={kSel?.slug === k.slug} className={'kt-tb' + (kSel?.slug === k.slug ? ' on' : '')} onClick={() => setTab(k.slug)}>
          <span className={'kt-av ' + k.nen}>{chuDau(k.ten)}</span><span lang="ja">{k.ten}</span>{k.moi?.length ? <em>{k.moi.length}</em> : null}
        </button>
      ))}
    </div>
  );

  if (kSel) return <div className="qt">{hang}<Kenh k={kSel} onOpen={onOpen} onReload={taiKenh} onXoa={() => { setTab(''); taiKenh(); }} /></div>;

  return (
    <div className="qt">
      {hang}
      <div className="qt-box">
        <label className="qt-inp"><Icon n="link" /><input type="url" inputMode="url" value={link} onChange={(e) => setLink(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && link.trim() && quet()} placeholder="Dán link video hoặc trang có video" aria-label="Link" /></label>
        <div className="acts">
          <button className="btn soft" onClick={dan}><Icon n="paste" />Dán</button>
          <button className="btn accent" disabled={!/^https?:\/\/\S+\.\S+/.test(link.trim()) || !!busy} onClick={quet}><Icon n="scan" />{busy === 'quet' ? 'Đang quét…' : 'Quét link'}</button>
        </div>
        <p className="note">Link video, trang báo có video, hoặc link kênh TikTok, YouTube, Facebook (ví dụ tiktok.com/@nhk_news): mỗi kênh thành một tab riêng. Video TikTok, YouTube do máy Mac ở nhà tải: Mac tắt thì link nằm chờ, bật Mac lên là tự làm tiếp. Video dài hơn 20 phút bị bỏ qua.</p>
        {err && <p className="note err">{err}</p>}
      </div>

      {kq && <section className="qt-sec">
        <h2 className="vw-h">{kq.tieuDe && kq.ds.length > 1 ? kq.tieuDe + ' · ' : ''}{kq.ds.length > 1 ? `${kq.ds.length} video` : 'Video tìm thấy'}</h2>
        {kq.ds.length > 1 && <div className="acts">
          <button className="btn soft" onClick={() => setChon(Object.fromEntries(kq.ds.map((x, i) => [i, !daGui.has(x.url)])))}>Chọn hết video chưa làm</button>
          {n > 0 && <button className="btn soft" onClick={() => setChon({})}>Bỏ chọn</button>}
        </div>}
        <ul className="qt-list">
          {kq.ds.map((x, i) => (
            <li key={x.url}><label className="qt-it">
              <input type="checkbox" checked={!!chon[i]} onChange={(e) => setChon({ ...chon, [i]: e.target.checked })} />
              <span className="qt-th">{x.anh ? <img src={x.anh} alt="" loading="lazy" /> : <Icon n="play" />}</span>
              <span className="qt-b"><b lang="ja">{x.title || host(x.url)}</b><small>{[daGui.has(x.url) ? 'Đã gửi làm bài' : TAI_MAC.test(x.url) ? 'Máy Mac ở nhà tải' : LOAI[x.loai] || '', x.dur ? mmss(x.dur) : '', host(x.url)].filter(Boolean).join(' · ')}</small></span>
            </label></li>
          ))}
        </ul>
        <div className="acts"><button className="btn accent wide" disabled={!n || !!busy} onClick={lam}>{busy === 'lam' ? 'Đang gửi…' : `Làm bài từ ${n} video`}</button></div>
      </section>}

      {kenhs.length > 0 && <section className="qt-sec">
        <h2 className="vw-h">Kênh đã lưu</h2>
        <ul className="qt-list">{kenhs.map((k) => (
          <li key={k.slug}><button className="qt-it" onClick={() => setTab(k.slug)}>
            <span className={'kt-av lon ' + k.nen}>{chuDau(k.ten)}</span>
            <span className="qt-b"><b lang="ja">{k.ten}</b><small>{[k.nen, k.cho ? 'đang lấy danh sách' : `${k.ds.length} video`, `${k.ds.filter((x) => VIDEOS.some((v) => v.url === x.url && v.segs?.length)).length} có bài`].join(' · ')}</small></span>
            {k.moi?.length ? <span className="kt-new">{k.moi.length} mới</span> : <Icon n="next" />}
          </button></li>
        ))}</ul>
      </section>}

      {cho.length > 0 && <section className="qt-sec">
        <h2 className="vw-h">Đang làm</h2>
        <ul className="hist">{cho.map((x) => {
          const loi = loiCua(x.id), st = td?.[x.id];
          return <li key={x.id}><span className="hist-w"><span lang="ja">{x.title}</span><small>{loi
            ? 'Không làm được: ' + loi
            : st === 'cho' ? (TAI_MAC.test(x.url) ? 'Chờ máy Mac ở nhà tải (Mac tắt thì bật lên là tự làm tiếp)' : 'Đang chờ máy chủ nhận (tối đa khoảng 5 phút)')
              : st === 'dang' ? 'Đã tải, máy chủ đang chép lời và dịch. Xong thì tải lại trang là có'
                : 'Đang hỏi máy chủ…'}</small></span></li>;
        })}</ul>
        <p className="note">Còn {cho.length} video. Một video mất khoảng 10 đến 20 phút tính cả lúc chờ. Gemini miễn phí dịch được khoảng 20 video mỗi ngày, phần dư tự dịch tiếp hôm sau. Có thể đóng web, máy chủ vẫn làm tiếp.</p>
      </section>}

      <section className="qt-sec">
        <h2 className="vw-h">Đã có bài</h2>
        <ul className="qt-list">
          {VIDEOS.filter((v) => v.segs?.length).slice(0, 30).map((v) => (
            <li key={v.id}><button className="qt-it" onClick={() => onOpen(v.id)}>
              <span className="qt-th">{v.src === 'youtube' ? <img src={`https://i.ytimg.com/vi/${v.yt}/mqdefault.jpg`} alt="" loading="lazy" /> : <Icon n="play" />}{v.dur ? <i>{mmss(v.dur)}</i> : null}</span>
              <span className="qt-b"><b lang="ja">{v.title}</b><small>{[v.vt, v.lv, `${v.segs.length} câu`, v.segs.every((g) => g.t) ? '' : 'chưa có nghĩa'].filter(Boolean).join(' · ')}</small></span>
              <Icon n="next" />
            </button></li>
          ))}
        </ul>
      </section>
      <p className="note"><button className="linkish" onClick={() => { quetLuu(QUET_URL_MAC_DINH, ''); setCfg(false); }}>Đăng xuất</button></p>
    </div>
  );
}
