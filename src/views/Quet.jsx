import { useEffect, useState } from 'react';
import { Icon } from '../components/ui.jsx';
import { VIDEOS } from '../lib/video.js';
import { QUET_URL_MAC_DINH, quetApi, quetCfg, quetLuu } from '../lib/quet.js';

const mmss = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
const host = (u) => { try { return new URL(u).hostname.replace(/^www\./, ''); } catch { return u; } };
const LOAI = { video: 'Link video', file: 'File video', trang: 'Để máy chủ tự tìm trong trang' };
const K_GUI = 'docnhat-quet-gui'; // các link đã gửi: [{id, url, title, ts}]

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
      setKq(d); setChon(d.ds.length ? { 0: true } : {});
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
    const all = [...moi, ...gui].slice(0, 30);
    localStorage.setItem(K_GUI, JSON.stringify(all)); setGui(all);
    if (moi.length) { setKq(null); setLink(''); }
    setBusy('');
  };
  const n = Object.values(chon).filter(Boolean).length;
  const loiCua = (id) => VIDEOS.find((v) => v.id === id)?.loi;

  return (
    <div className="qt">
      <div className="qt-box">
        <label className="qt-inp"><Icon n="link" /><input type="url" inputMode="url" value={link} onChange={(e) => setLink(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && link.trim() && quet()} placeholder="Dán link video hoặc trang có video" aria-label="Link" /></label>
        <div className="acts">
          <button className="btn soft" onClick={dan}><Icon n="paste" />Dán</button>
          <button className="btn accent" disabled={!/^https?:\/\/\S+\.\S+/.test(link.trim()) || !!busy} onClick={quet}><Icon n="scan" />{busy === 'quet' ? 'Đang quét…' : 'Quét link'}</button>
        </div>
        <p className="note">YouTube, TikTok, Facebook, Instagram, X, hoặc trang báo có video. Máy Mac ở nhà tải video nên Mac cần đang bật; Mac tắt thì máy chủ GitHub tự thử nhưng YouTube, TikTok hay chặn. Video dài hơn 20 phút bị bỏ qua.</p>
        {err && <p className="note err">{err}</p>}
      </div>

      {kq && <section className="qt-sec">
        <h2 className="vw-h">{kq.ds.length > 1 ? `Tìm thấy ${kq.ds.length} video` : 'Video tìm thấy'}</h2>
        <ul className="qt-list">
          {kq.ds.map((x, i) => (
            <li key={x.url}><label className="qt-it">
              <input type="checkbox" checked={!!chon[i]} onChange={(e) => setChon({ ...chon, [i]: e.target.checked })} />
              <span className="qt-th">{x.anh ? <img src={x.anh} alt="" loading="lazy" /> : <Icon n="play" />}</span>
              <span className="qt-b"><b lang="ja">{x.title || host(x.url)}</b><small>{/youtu|tiktok/.test(x.url) ? 'Cần máy Mac ở nhà đang bật' : LOAI[x.loai] || ''} · {host(x.url)}</small></span>
            </label></li>
          ))}
        </ul>
        <div className="acts"><button className="btn accent wide" disabled={!n || !!busy} onClick={lam}>{busy === 'lam' ? 'Đang gửi…' : `Làm bài từ ${n} video`}</button></div>
      </section>}

      {cho.length > 0 && <section className="qt-sec">
        <h2 className="vw-h">Đang làm</h2>
        <ul className="hist">{cho.map((x) => {
          const loi = loiCua(x.id), st = td?.[x.id];
          return <li key={x.id}><span className="hist-w"><span lang="ja">{x.title}</span><small>{loi
            ? 'Không làm được: ' + loi
            : st === 'cho' ? 'Đang chờ máy chủ nhận (tối đa khoảng 5 phút)'
              : st === 'dang' ? 'Máy chủ đang tải, chép lời và dịch. Xong thì tải lại trang là có'
                : 'Đang hỏi máy chủ…'}</small></span></li>;
        })}</ul>
        <p className="note">Một video 3 phút mất khoảng 10 đến 20 phút tính cả lúc chờ. Có thể đóng web, máy chủ vẫn làm tiếp.</p>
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
