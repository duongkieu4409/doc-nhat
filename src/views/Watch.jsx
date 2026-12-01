import { useEffect, useMemo, useRef, useState } from 'react';
import { useStore } from '../store.jsx';
import { useActions } from '../actions.js';
import { V } from '../lib/text.js';
import { VIDEOS, videoById, prep } from '../lib/video.js';
import { vidList, vidGet, vidPut, vidDel } from '../lib/vidstore.js';
import { amKey } from '../lib/amkey.js';
import { Sheet, Ruby, Icon, Seg } from '../components/ui.jsx';
import { SpeakBtn } from '../components/ReadAloud.jsx';
import Nguon from '../components/Nguon.jsx';

const REPO = 'duongkieu4409/doc-nhat';
const mmss = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;

// ---------- Trình phát: YouTube nhúng hoặc thẻ video, cùng một kiểu điều khiển ----------
let ytReady = null;
function loadYT() {
  if (ytReady) return ytReady;
  ytReady = new Promise((ok) => {
    if (window.YT?.Player) return ok(window.YT);
    window.onYouTubeIframeAPIReady = () => ok(window.YT);
    const s = document.createElement('script'); s.src = 'https://www.youtube.com/iframe_api'; document.head.appendChild(s);
  });
  return ytReady;
}

function usePlayer(v, src) {
  const box = useRef(null), vid = useRef(null), yt = useRef(null);
  const [t, setT] = useState(0), [playing, setPlaying] = useState(false);
  useEffect(() => {
    if (v.src !== 'youtube') return;
    let dead = false;
    loadYT().then((YT) => {
      if (dead) return;
      yt.current = new YT.Player(box.current, {
        videoId: v.yt, width: '100%', height: '100%',
        playerVars: { playsinline: 1, rel: 0, modestbranding: 1, cc_load_policy: 0, iv_load_policy: 3 },
        events: { onStateChange: (e) => setPlaying(e.data === 1) },
      });
    });
    return () => { dead = true; yt.current?.destroy?.(); yt.current = null; };
  }, [v.src, v.yt]);
  useEffect(() => {
    const id = setInterval(() => {
      const x = yt.current?.getCurrentTime?.() ?? vid.current?.currentTime;
      if (x != null) setT(x);
    }, 150);
    return () => clearInterval(id);
  }, []);
  const api = {
    seek: (s) => { yt.current?.seekTo?.(s, true); if (vid.current) vid.current.currentTime = s; },
    play: () => { yt.current?.playVideo?.(); vid.current?.play?.().catch(() => {}); },
    pause: () => { yt.current?.pauseVideo?.(); vid.current?.pause?.(); },
    rate: (r) => { yt.current?.setPlaybackRate?.(r); if (vid.current) vid.current.playbackRate = r; },
  };
  const view = v.src === 'youtube'
    ? <div className="vw-frame"><div ref={box} /></div>
    : <div className="vw-frame"><video ref={vid} src={src} playsInline controls preload="metadata"
      onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} /></div>;
  return { view, t, playing, ...api };
}

// ---------- Câu phụ đề ----------
function Line({ g, on, showRo, showVi, onSeek, onWord }) {
  return (
    <li className={'vw-line' + (on ? ' on' : '')} data-on={on || undefined}>
      <button className="vw-time" onClick={onSeek} aria-label={'Tua tới ' + mmss(g.s)}>{mmss(g.s)}</button>
      <div className="vw-body">
        <p className="vw-jp" lang="ja">
          {g.ch.map((c, i) => (
            <span key={i} className="vw-ch" onClick={() => onWord(c)}>
              <span className="vw-ch-jp">{c.toks.map((x, j) => (/[一-鿿々]/.test(x.s) && x.r !== x.s ? <Ruby key={j} k={x.s} r={x.r} /> : <span key={j}>{x.s}</span>))}</span>
              {showRo && c.ro && <small className="vw-ro">{c.ro}</small>}
            </span>
          ))}
        </p>
        {showVi && (g.t ? <p className="vw-vi">{g.t}</p> : <p className="vw-vi muted">Chưa có nghĩa, routine 6:00 sáng sẽ dịch</p>)}
      </div>
    </li>
  );
}

// Bấm vào một cụm: hiện các từ trong cụm, từ có trong kho thì có nghĩa và nút gắn sao
function ChunkSheet({ c, g, onClose }) {
  const { S } = useStore();
  const A = useActions();
  // Tìm từ trong kho: thử ghép các mảnh liền nhau (容疑+者 = 容疑者), lấy từ dài nhất trước
  const ts = c.toks, found = [], used = new Set();
  for (let len = ts.length; len >= 1; len--) {
    for (let i = 0; i + len <= ts.length; i++) {
      const part = ts.slice(i, i + len);
      if (part.some((x, j) => used.has(i + j)) || !part.some((x) => /[一-鿿々]/.test(x.s))) continue;
      const head = part.slice(0, -1).map((x) => x.s).join(''), last = part[len - 1];
      const k = [head + last.s, head + (last.v || last.s)].find((x) => V[x]) || (len === 1 && /[一-鿿々]/.test(last.s) ? last.v || last.s : null);
      if (!k || found.some((f) => f.k === k)) continue;
      found.push({ k, i, r: part.map((x) => x.r).join('') });
      part.forEach((x, j) => used.add(i + j));
    }
  }
  const words = found.sort((a, b) => a.i - b.i);
  return (
    <Sheet kicker="Cụm trong phụ đề" onClose={onClose}>
      <div className="w-big" lang="ja">{c.toks.map((x) => x.s).join('')}</div>
      <p className="sel-read">{c.toks.map((x) => x.r).join('')} · {c.ro}</p>
      {g.t && <p className="mean">{g.t}</p>}
      {words.map((x) => {
        const k = x.k, w = V[k], st = S.words[k]?.st;
        return (
          <div className="vw-w" key={k}>
            <div><Ruby k={k} r={w?.r || x.r} /> <span className="m">{w ? w.m : 'chưa có trong kho từ'}</span></div>
            <div className="acts" style={{ marginTop: 6 }}>
              <SpeakBtn text={k} />
              {w ? (st ? <span className="tag">{st === 'done' ? 'Đã thuộc' : 'Đang học'}</span>
                : <button className="btn accent" onClick={() => A.wordLearn(k)}><Icon n="star" />Gắn sao</button>)
                : S.look?.[k] ? <span className="tag">Đã lưu để soạn bài</span>
                  : <button className="btn soft" onClick={() => A.lookAdd(k, false)}>Lưu để soạn bài</button>}
            </div>
          </div>
        );
      })}
    </Sheet>
  );
}

function Player({ v, src, local }) {
  const P = usePlayer(v, src);
  const [loop, setLoop] = useState(false), [rate, setRate] = useState(1);
  const [showRo, setRo] = useState(true), [showVi, setVi] = useState(true);
  const [sheet, setSheet] = useState(null);
  const list = useRef(null);
  const segs = v.segs;
  const cur = useMemo(() => {
    let i = -1;
    for (let k = 0; k < segs.length; k++) if (segs[k].s <= P.t + 0.05) i = k;
    return i;
  }, [P.t, segs]);
  const lockI = useRef(-1);
  // Lặp câu: hết câu thì quay lại đầu câu
  useEffect(() => {
    if (!loop || lockI.current < 0) return;
    const g = segs[lockI.current];
    if (g && P.t >= g.e - 0.05) P.seek(g.s);
  }, [P.t, loop]);
  useEffect(() => { if (!loop) lockI.current = -1; else lockI.current = Math.max(cur, 0); }, [loop]);
  // Câu đang chạy luôn nằm trong khung nhìn
  useEffect(() => {
    const el = list.current?.querySelector('[data-on]');
    el?.scrollIntoView({ block: 'center', behavior: 'smooth' });
  }, [cur]);
  const goSeg = (i) => { const g = segs[Math.max(0, Math.min(segs.length - 1, i))]; if (!g) return; lockI.current = segs.indexOf(g); P.seek(g.s); P.play(); };
  const RATES = [1, 0.75, 0.5];

  return (
    <div className="vw">
      <div className="vw-top">{P.view}</div>
      <div className="vw-meta">
        <b lang="ja">{v.title || v.name}</b>
        <small>{[v.kenh, v.dur ? mmss(v.dur) : '', v.cach === 'whisper' ? 'Phụ đề do máy nghe chép lại, có thể sai vài chữ' : v.cach].filter(Boolean).join(' · ')}</small>
      </div>
      {local && <LocalSend v={v} />}
      <ol className="vw-list" ref={list}>
        {segs.map((g, i) => (
          <Line key={i} g={g} on={i === cur} showRo={showRo} showVi={showVi}
            onSeek={() => goSeg(i)} onWord={(c) => setSheet({ c, g })} />
        ))}
      </ol>
      <div className="vw-bar" role="toolbar" aria-label="Điều khiển video">
        <button onClick={() => goSeg(cur - 1)} aria-label="Câu trước"><Icon n="back" /><span>Trước</span></button>
        <button className={loop ? 'on' : ''} onClick={() => setLoop(!loop)} aria-pressed={loop}><Icon n="loop" /><span>Lặp câu</span></button>
        <button className="vw-play" onClick={() => (P.playing ? P.pause() : P.play())} aria-label={P.playing ? 'Dừng' : 'Phát'}><Icon n={P.playing ? 'pause' : 'play'} /></button>
        <button onClick={() => { const r = RATES[(RATES.indexOf(rate) + 1) % RATES.length]; setRate(r); P.rate(r); }}><Icon n="speed" /><span>{rate === 1 ? 'Tốc độ' : `×${rate}`}</span></button>
        <button className={showVi ? 'on' : ''} onClick={() => { if (showVi && showRo) setRo(false); else if (showVi) setVi(false); else { setVi(true); setRo(true); } }}>
          <Icon n="list" /><span>{showVi && showRo ? 'Ẩn romaji' : showVi ? 'Ẩn nghĩa' : 'Hiện hết'}</span></button>
        <button onClick={() => goSeg(cur + 1)} aria-label="Câu sau"><Icon n="next" /><span>Sau</span></button>
      </div>
      {sheet && <ChunkSheet c={sheet.c} g={sheet.g} onClose={() => setSheet(null)} />}
    </div>
  );
}

// Video trong máy chưa có nghĩa: chép phụ đề rồi mở GitHub để gửi cho routine dịch
function LocalSend({ v }) {
  const [msg, setMsg] = useState('');
  if (v.segs.every((g) => g.t)) return null;
  const send = async () => {
    const data = { id: v.id, name: v.name, dur: v.dur, segs: v.segs.map(({ s, e, m }) => ({ s, e, m })) };
    try { await navigator.clipboard.writeText(JSON.stringify(data)); } catch (e) { setMsg('Không chép được, thử lại.'); return; }
    setMsg('Đã chép phụ đề. Trên trang GitHub vừa mở, dán vào ô lớn rồi bấm Commit changes. Sáng hôm sau mở lại video này là có nghĩa.');
    window.open(`https://github.com/${REPO}/new/main?filename=${encodeURIComponent(`video-may/${v.id}.json`)}`, '_blank', 'noopener');
  };
  return (
    <div className="vw-send">
      <button className="btn soft" onClick={send}>Gửi phụ đề đi dịch nghĩa</button>
      {msg && <p className="note" style={{ marginTop: 8 }}>{msg}</p>}
    </div>
  );
}

// ---------- Danh sách ----------
function Pick({ onDone }) {
  const [file, setFile] = useState(null), [kind, setKind] = useState('ky');
  const [step, setStep] = useState(null), [err, setErr] = useState('');
  const start = async () => {
    setErr('');
    try {
      const { chepLoi } = await import('../lib/chep-loi.js');
      const id = 'may-' + amKey(file.name + file.size);
      const old = await vidGet(id).catch(() => null);
      const segs = old?.segs?.length ? old.segs : await chepLoi(file, kind, (m, p) => setStep({ m, p }));
      const dur = segs.length ? segs[segs.length - 1].e : 0;
      await vidPut({ id, name: file.name, size: file.size, blob: file, segs, dur, ts: Date.now() });
      setStep(null); onDone(id);
    } catch (e) { setStep(null); setErr('Chưa chép lời được: ' + (e.message || e) + '. Thử chọn kiểu Nhanh hoặc video ngắn hơn.'); }
  };
  return (
    <div className="vw-pick">
      <label className="btn soft wide">
        <Icon n="plus" />{file ? 'Chọn video khác' : 'Chọn video trong máy'}
        <input type="file" accept="video/*,audio/*" hidden onChange={(e) => { setFile(e.target.files[0] || null); setErr(''); }} />
      </label>
      {file && !step && (<>
        <p className="note">{file.name} · {(file.size / 1e6).toFixed(1)}MB. Web nghe và chép lời ngay trên máy này, video không gửi đi đâu.</p>
        <Seg label="Kiểu chép lời" value={kind} onChange={setKind} options={[{ value: 'nhanh', label: 'Nhanh (80MB)' }, { value: 'ky', label: 'Kỹ (250MB)' }]} />
        <p className="note" style={{ marginTop: 6 }}>Lần đầu phải tải bộ nghe, nên dùng Wi-Fi. Video 3 phút mất khoảng 1 đến 5 phút tuỳ máy.</p>
        <button className="btn accent wide" onClick={start}>Chép lời video này</button>
      </>)}
      {step && <div className="vw-step"><p>{step.m}</p>{step.p != null && <progress max="100" value={step.p} />}</div>}
      {err && <p className="note" style={{ color: 'var(--ux-danger)' }}>{err}</p>}
    </div>
  );
}

function List({ onOpen }) {
  const [mine, setMine] = useState([]);
  const [add, setAdd] = useState(false);
  const reload = () => vidList().then((a) => setMine(a.sort((x, y) => y.ts - x.ts)));
  useEffect(() => { reload(); }, []);
  const ok = VIDEOS.filter((v) => v.segs.length);
  const wait = VIDEOS.filter((v) => !v.segs.length);
  return (<>
    <p className="note" style={{ marginTop: 0 }}>Nửa trên là video, nửa dưới là phụ đề tiếng Nhật có furigana, romaji và nghĩa, chạy theo video. Bấm vào câu để tua tới câu đó.</p>
    <div className="acts" style={{ marginTop: 12 }}>
      <button className="btn accent" onClick={() => setAdd(!add)}><Icon n="plus" />Thêm link video</button>
    </div>
    {add && <div className="vw-add"><p className="note" style={{ marginTop: 0 }}>Dán link TikTok, Facebook, Instagram… GitHub tự tải và chép lời trong khoảng 10 đến 20 phút, nghĩa tiếng Việt có vào 6:00 sáng hôm sau. Link YouTube thì YouTube không cho máy chủ tải: hãy quay màn hình video đó rồi dùng nút Chọn video trong máy.</p><Nguon /></div>}
    <Pick onDone={(id) => { reload(); onOpen(id); }} />

    {ok.length + mine.length === 0 && <div className="empty"><b>Chưa có video nào</b>Thêm link hoặc chọn video trong máy để bắt đầu.</div>}
    <ul className="vw-cards">
      {mine.map((m) => {
        const tr = videoById(m.id);
        return (
          <li key={m.id}>
            <button className="vw-card" onClick={() => onOpen(m.id)}>
              <span className="vw-thumb local"><Icon n="play" /></span>
              <span className="vw-info"><b>{m.name}</b><small>Trong máy · {m.segs.length} câu · {tr || m.segs.every((g) => g.t) ? 'có nghĩa' : 'chưa có nghĩa'}</small></span>
            </button>
            <button className="icon-btn" aria-label={'Xoá ' + m.name} onClick={() => vidDel(m.id).then(reload)}>✕</button>
          </li>
        );
      })}
      {ok.filter((v) => v.src !== 'local').map((v) => (
        <li key={v.id}>
          <button className="vw-card" onClick={() => onOpen(v.id)}>
            <span className="vw-thumb">{v.src === 'youtube' ? <img src={`https://i.ytimg.com/vi/${v.yt}/mqdefault.jpg`} alt="" loading="lazy" /> : <Icon n="play" />}</span>
            <span className="vw-info"><b lang="ja">{v.title}</b><small>{[v.kenh, mmss(v.dur || 0), `${v.segs.length} câu`, v.segs.every((g) => g.t) ? '' : 'chưa có nghĩa'].filter(Boolean).join(' · ')}</small></span>
          </button>
        </li>
      ))}
    </ul>
    {wait.length > 0 && (<>
      <h2 className="vw-h">Link chưa làm được</h2>
      <ul className="hist">{wait.map((v) => <li key={v.id}><span className="hist-w"><span className="jp">{v.title || v.url}</span><small>{v.loi || 'Đang chờ'}</small></span></li>)}</ul>
    </>)}
  </>);
}

export default function Watch({ vid, onOpen }) {
  const [local, setLocal] = useState(null);
  const built = videoById(vid);
  useEffect(() => {
    if (!vid?.startsWith('may-')) { setLocal(null); return; }
    let url;
    vidGet(vid).then((m) => {
      if (!m) return setLocal(false);
      url = URL.createObjectURL(m.blob);
      // Có bản đã dịch trong kho thì dùng phụ đề đó
      const segs = built?.segs?.length ? built.segs : prep({ id: m.id, segs: m.segs }).segs;
      setLocal({ v: { id: m.id, name: m.name, title: m.name, dur: m.dur, src: 'file', cach: 'whisper', segs }, url });
    });
    return () => url && URL.revokeObjectURL(url);
  }, [vid]);
  if (!vid) return <List onOpen={onOpen} />;
  if (vid.startsWith('may-')) {
    if (local === false) return <div className="empty"><b>Không thấy video này trong máy</b>Có thể bạn đã xoá dữ liệu trình duyệt. Chọn lại video ở danh sách.</div>;
    return local ? <Player v={local.v} src={local.url} local /> : <p className="muted">Đang mở video…</p>;
  }
  if (!built?.segs?.length) return <div className="empty"><b>Không mở được video này</b>{built?.loi}</div>;
  return <Player v={built} src={built.file} />;
}
