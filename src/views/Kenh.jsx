import { useEffect, useState } from 'react';
import { Icon } from '../components/ui.jsx';
import { VIDEOS } from '../lib/video.js';
import { quetApi } from '../lib/quet.js';

// Một tab cho mỗi kênh đã quét (TikTok, YouTube, Facebook): lưới video kèm trạng thái, làm bài hàng loạt, tuỳ chọn kênh.
const mmss = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
const gio = (t) => (t ? new Date(t).toLocaleString('vi-VN', { hour: '2-digit', minute: '2-digit', day: '2-digit', month: '2-digit' }) : 'chưa');
const NHAN = { bai: 'Có bài', dang: 'Đang làm', chua: 'Chưa làm', loi: 'Không làm được' };
const LOC = [['tat', 'Tất cả'], ['bai', 'Có bài'], ['chua', 'Chưa làm'], ['moi', 'Mới']];
// Tiến độ một video: tải (Mac) 0-30%, chép lời (GitHub) 30-75%, dịch (Gemini) 75-100%
const BUOC = [['tai', 'Tải video', 0, 30], ['chep', 'Chép lời', 30, 75], ['dich', 'Dịch nghĩa', 75, 100], ['xong', 'Xong', 100, 100]];
const TEN_BUOC = { tai: 'tải video', chep: 'chép lời', dich: 'dịch nghĩa', xong: 'xong' };
const PHUT_MOI_VIDEO = 3; // ước tính thô để hiện thời gian còn lại

export const chuDau = (t) => (t || '?').replace(/^@/, '').slice(0, 1).toUpperCase();

export default function Kenh({ k, onOpen, onReload, onXoa }) {
  const [loc, setLoc] = useState('tat'), [chon, setChon] = useState({});
  const [moi, setMoi] = useState(() => new Set(k.moi || []));
  const [sheet, setSheet] = useState(false), [busy, setBusy] = useState(''), [err, setErr] = useState('');
  const [hong, setHong] = useState({}); // ảnh nhỏ hết hạn
  const [td, setTd] = useState({}), [mac, setMac] = useState(0), [xemDs, setXemDs] = useState(false);

  // Mở tab là coi như đã xem video mới; nhãn Mới vẫn giữ đến khi rời tab
  useEffect(() => {
    setMoi(new Set(k.moi || [])); setChon({}); setLoc('tat'); setErr('');
    if (k.moi?.length) quetApi('/kenh-sua', { slug: k.slug, daXem: true }).catch(() => {});
  }, [k.slug]);

  const vid = new Map(VIDEOS.filter((v) => v.url).map((v) => [v.url, v]));
  const tt = (x) => {
    const v = vid.get(x.url);
    if (v) return v.loi ? 'loi' : v.segs?.length ? 'bai' : 'dang';
    return k.gui?.[x.url] ? 'dang' : 'chua';
  };
  const ds = k.ds || [];
  const dem = ds.reduce((a, x) => { a[tt(x)] = (a[tt(x)] || 0) + 1; return a; }, {});
  const hien = ds.filter((x) => loc === 'tat' || (loc === 'moi' ? moi.has(x.url) : tt(x) === loc));
  const nChon = Object.values(chon).filter(Boolean).length;
  const chua = ds.filter((x) => tt(x) === 'chua');
  const doc = k.nen !== 'YouTube';

  // Video đang làm: hỏi % mỗi 15 giây (12 video đầu hàng đợi, đỡ tốn lượt đọc của máy chủ)
  const dangDs = ds.filter((x) => tt(x) === 'dang').sort((a, b) => (k.gui[a.url] || '').localeCompare(k.gui[b.url] || ''));
  const idsHoi = dangDs.slice(0, 12).map((x) => k.gui[x.url]).filter(Boolean).join(',');
  useEffect(() => {
    if (!idsHoi) return;
    let dead = false;
    const hoi = () => quetApi('/tien-do?td=1&ids=' + idsHoi).then((d) => { if (!dead) { setTd(d.td || {}); setMac(d.mac || 0); } }).catch(() => {});
    hoi(); const t = setInterval(hoi, 15000);
    return () => { dead = true; clearInterval(t); };
  }, [idsHoi]);
  const macBat = Date.now() - mac < 12 * 60e3;
  const tdCua = (x) => td[k.gui?.[x.url]];
  const pctCua = (x) => tdCua(x)?.pct || 0;
  const daGui = ds.filter((x) => k.gui?.[x.url] || vid.get(x.url));
  const xongN = daGui.filter((x) => ['bai', 'loi'].includes(tt(x))).length;
  const tongPct = daGui.length ? Math.round((xongN * 100 + dangDs.reduce((a, x) => a + pctCua(x), 0)) / daGui.length) : 0;
  const conPhut = Math.round(dangDs.reduce((a, x) => a + (100 - pctCua(x)) / 100, 0) * PHUT_MOI_VIDEO);

  const lam = async () => {
    const gui = nChon ? ds.filter((x) => chon[x.url]) : chua;
    if (!gui.length) return;
    setBusy('lam'); setErr('');
    try { await quetApi('/them-nhieu', { slug: k.slug, ds: gui.map(({ url, title }) => ({ url, title })) }); setChon({}); await onReload(); }
    catch (e) { setErr('Gửi chưa được: ' + e.message); }
    setBusy('');
  };
  const sua = async (b) => {
    setErr('');
    try { await quetApi('/kenh-sua', { slug: k.slug, ...b }); await onReload(); }
    catch (e) { setErr(e.message); }
  };
  const bam = (x) => {
    const s = tt(x);
    if (s === 'bai') onOpen(vid.get(x.url).id);
    else if (s === 'chua') setChon({ ...chon, [x.url]: !chon[x.url] });
  };

  return (
    <div className="kt">
      <div className="kt-hd">
        <span className={'kt-av ' + k.nen}>{chuDau(k.ten)}</span>
        <div className="kt-ten"><h2 lang="ja">{k.ten}</h2><small>{k.nen} · cập nhật {gio(k.capNhat)}{k.tuLam ? ' · tự làm bài video mới' : ''}</small></div>
        <button className="btn soft" onClick={() => setSheet(true)} aria-label="Tuỳ chọn kênh"><Icon n="more" /></button>
      </div>

      {k.cho ? <p className="note">Máy Mac ở nhà đang lấy danh sách video của kênh, thường dưới 1 phút. Mac đang tắt thì bật lên là danh sách tự hiện.</p> : null}
      {k.loi ? <p className="note err">{k.loi}</p> : null}

      {ds.length > 0 && <>
        <div className="kt-stat">
          <div><b>{ds.length}</b><span>video</span></div>
          <div><b>{dem.bai || 0}</b><span>có bài</span></div>
          <div><b>{dem.dang || 0}</b><span>đang làm</span></div>
          <div><b>{dem.chua || 0}</b><span>chưa làm</span></div>
        </div>
        {dangDs.length > 0 && <button className="kt-sum" onClick={() => setXemDs(!xemDs)} aria-expanded={xemDs}>
          <span className="r"><b>Đang làm {dangDs.length} / {daGui.length} video</b><span>{macBat ? `còn khoảng ${conPhut < 60 ? conPhut + ' phút' : Math.round(conPhut / 60) + ' giờ'}` : 'Mac đang tắt'}</span></span>
          <span className="kt-bar"><i style={{ width: tongPct + '%' }} /></span>
          <span className="r"><span>{xongN} xong · {dangDs.length} đang làm · {xemDs ? 'bấm để ẩn' : 'bấm để xem từng video'}</span><span>{tongPct}%</span></span>
        </button>}
        {xemDs && dangDs.length > 0 && <div className="kt-jobs">
          <p className={'kt-mac' + (macBat ? ' bat' : '')}><i />{macBat ? 'Máy Mac đang bật · tải mỗi lần 1 video' : `Máy Mac đang tắt${mac ? ' từ ' + gio(mac) : ''} · video chưa tải sẽ chờ, bật Mac là làm tiếp`}</p>
          {dangDs.slice(0, 30).map((x) => {
            const d = tdCua(x), p = pctCua(x);
            return <div key={x.url} className="kt-job">
              <div className="t"><b lang="ja">{x.title}</b><span>{p}%</span></div>
              <div className="kt-stp">{BUOC.map(([id, ten, a, b]) => {
                const w = b === a ? (p >= 100 ? 100 : 0) : Math.max(0, Math.min(100, (p - a) / (b - a) * 100));
                return <span key={id} className={w >= 100 ? 'ok' : w > 0 ? 'now' : ''}><i><b style={{ width: w + '%' }} /></i>{ten}</span>;
              })}</div>
              <small>{d?.ct || (macBat ? 'Xếp hàng, chờ video trước tải xong' : 'Chờ máy Mac bật để tải')}</small>
            </div>;
          })}
        </div>}
        <div className="kt-seg" role="tablist">
          {LOC.map(([id, t]) => <button key={id} role="tab" aria-selected={loc === id} className={loc === id ? 'on' : ''} onClick={() => setLoc(id)}>{t}{id === 'moi' && moi.size ? ` ${moi.size}` : ''}</button>)}
        </div>
        {hien.some((x) => tt(x) === 'chua') && (() => {
          const cl = hien.filter((x) => tt(x) === 'chua'), het = cl.every((x) => chon[x.url]);
          return <div className="kt-chon">
            <span>{nChon ? `Đã chọn ${nChon} video` : 'Chạm video "Chưa làm" để chọn'}</span>
            <button className="btn soft" onClick={() => setChon(het ? {} : { ...chon, ...Object.fromEntries(cl.map((x) => [x.url, true])) })}>{het ? 'Bỏ chọn' : `Chọn tất cả (${cl.length})`}</button>
          </div>;
        })()}
        {hien.length ? <div className={'kt-grid' + (doc ? '' : ' ngang')}>
          {hien.map((x, i) => {
            const s = tt(x);
            return (
              <button key={x.url} className={'kt-v g' + (i % 6) + (chon[x.url] ? ' chon' : '')} onClick={() => bam(x)} aria-pressed={s === 'chua' ? !!chon[x.url] : undefined}>
                {x.anh && !hong[x.url] && <img src={x.anh} alt="" loading="lazy" referrerPolicy="no-referrer" onError={() => setHong((h) => ({ ...h, [x.url]: 1 }))} />}
                <span className={'kt-s ' + s}>{chon[x.url] ? 'Đã chọn' : moi.has(x.url) && s === 'chua' ? 'Mới' : NHAN[s]}</span>
                {x.dur ? <span className="kt-d">{mmss(x.dur)}</span> : null}
                <p lang="ja">{x.title}</p>
                {s === 'dang' && <><span className="kt-pct">{pctCua(x)}%<small>{tdCua(x) ? TEN_BUOC[tdCua(x).buoc] : macBat ? 'xếp hàng' : 'chờ máy Mac'}</small></span><span className="kt-pv"><i style={{ width: pctCua(x) + '%' }} /></span></>}
              </button>
            );
          })}
        </div> : <p className="note">Không có video nào ở mục này.</p>}
        {(nChon > 0 || chua.length > 0) && <button className="btn accent wide kt-lam" disabled={!!busy} onClick={lam}>
          {busy === 'lam' ? 'Đang gửi…' : nChon ? `Làm bài ${nChon} video đã chọn` : `Làm bài ${chua.length} video chưa làm`}
        </button>}
        <p className="note">Chạm video chưa làm để chọn, chạm video có bài để học. Máy Mac tải từng video; tắt Mac giữa chừng thì bật lại là làm tiếp.</p>
      </>}
      {err && <p className="note err">{err}</p>}

      {sheet && <div className="kt-dim" onClick={() => setSheet(false)}>
        <div className="kt-sheet" role="dialog" aria-label="Tuỳ chọn kênh" onClick={(e) => e.stopPropagation()}>
          <span className="kt-grab" />
          <label className="kt-op"><span><b>Tự làm bài video mới</b><small>Kênh có video mới thì máy Mac tự tải và làm bài</small></span>
            <input type="checkbox" checked={!!k.tuLam} onChange={(e) => sua({ tuLam: e.target.checked })} /></label>
          <button className="kt-op" onClick={() => { sua({ lay: true }); setSheet(false); }}><span><b>Lấy video mới ngay</b><small>Cần máy Mac đang bật. Máy cũng tự lấy mỗi 3 giờ khi Mac bật</small></span></button>
          <button className="kt-op" onClick={() => { const t = window.prompt('Tên tab', k.ten); if (t?.trim()) sua({ ten: t.trim() }); setSheet(false); }}><span><b>Đổi tên tab</b></span></button>
          <button className="kt-op del" onClick={async () => { if (window.confirm('Xoá tab ' + k.ten + '? Bài đã làm vẫn còn trong mục Xem.')) { await quetApi('/kenh-sua', { slug: k.slug, xoa: true }); setSheet(false); onXoa(); } }}><span><b>Xoá tab</b><small>Bài đã làm vẫn còn trong mục Xem</small></span></button>
        </div>
      </div>}
    </div>
  );
}
