import { useEffect, useMemo, useRef, useState } from 'react';
import { useStore } from '../store.jsx';
import { VIDEOS, videoById, prep } from '../lib/video.js';
import { vidList, vidGet, vidPut, vidDel } from '../lib/vidstore.js';
import { amKey } from '../lib/amkey.js';
import { Ruby, Icon, Seg } from '../components/ui.jsx';
import { useSelect, WordSheet, GramSheet, SelSheet, Notes } from './Reader.jsx';
import { quetApi, quetCfg } from '../lib/quet.js';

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
// Mỗi mảnh chữ có data-g như bài đọc: chạm từ để xem nghĩa, bôi đen để tô, từ gắn sao được tô màu
function Line({ g, on, showRo, showVi, onSeek, cls, onTap }) {
  return (
    <li className={'vw-line' + (on ? ' on' : '')} data-on={on || undefined}>
      <button className="vw-time" onClick={onSeek} aria-label={'Tua tới ' + mmss(g.s)}>{mmss(g.s)}</button>
      <div className="vw-body">
        <p className="vw-jp" lang="ja">
          {g.ch.map((c, i) => (
            <span key={i} className="vw-ch">
              <span className="vw-ch-jp">{c.toks.map((x) => (
                <span key={x.g} data-g={x.g} className={cls(x) || undefined} onClick={() => onTap(x)}>
                  {/[一-鿿々]/.test(x.s) && x.r !== x.s ? <Ruby k={x.s} r={x.r} /> : x.s}
                </span>
              ))}</span>
              {showRo && c.ro && <small className="vw-ro">{c.ro}</small>}
            </span>
          ))}
        </p>
        {showVi && (g.t ? <p className="vw-vi">{g.t}</p> : <p className="vw-vi muted">Chưa có nghĩa, máy chủ đang dịch</p>)}
      </div>
    </li>
  );
}

// ---------- Nhại theo: giữ nút để thu giọng, nghe lại giọng gốc và giọng mình ----------
const hira = (s) => s.replace(/[ァ-ヶ]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0x60)).replace(/[\s、。，．・！？!?]/g, '');
function SegNav({ i, n, prev, next, children }) {
  return <div className="sh-nav"><button className="icon-btn" onClick={prev} disabled={i === 0} aria-label="Câu trước"><Icon n="back" /></button>
    <small>Câu {i + 1}/{n}</small>{children}<button className="icon-btn" onClick={next} disabled={i >= n - 1} aria-label="Câu sau"><Icon n="next" /></button></div>;
}
function Jp({ g }) {
  return <p className="sh-jp" lang="ja">{g.ch.map((c, k) => <span key={k}>{c.toks.map((x) => /[一-鿿々]/.test(x.s) && x.r !== x.s ? <Ruby key={x.g} k={x.s} r={x.r} /> : <span key={x.g}>{x.s}</span>)}</span>)}</p>;
}
export function Shadow({ g, i, n, prev, next, play }) {
  const [rec, setRec] = useState(null), [on, setOn] = useState(false), [bars, setBars] = useState([]), [err, setErr] = useState('');
  const mr = useRef(null), t0 = useRef(0);
  useEffect(() => () => { mr.current?.stream?.getTracks().forEach((t) => t.stop()); if (rec) URL.revokeObjectURL(rec.url); }, []);
  const start = async (e) => {
    e.preventDefault(); setErr('');
    try {
      const st = await navigator.mediaDevices.getUserMedia({ audio: true });
      const m = new MediaRecorder(st), parts = [];
      m.ondataavailable = (x) => parts.push(x.data);
      m.onstop = async () => {
        st.getTracks().forEach((t) => t.stop());
        const blob = new Blob(parts, { type: m.mimeType }), dur = (Date.now() - t0.current) / 1000;
        setRec((old) => { if (old) URL.revokeObjectURL(old.url); return { url: URL.createObjectURL(blob), dur }; });
        try {
          const buf = await new AudioContext().decodeAudioData(await blob.arrayBuffer());
          const d = buf.getChannelData(0), k = Math.floor(d.length / 40) || 1, out = [];
          for (let j = 0; j < 40; j++) { let mx = 0; for (let q = j * k; q < (j + 1) * k && q < d.length; q++) mx = Math.max(mx, Math.abs(d[q])); out.push(mx); }
          const top = Math.max(...out, 0.01); setBars(out.map((x) => x / top));
        } catch { setBars([]); }
      };
      mr.current = m; t0.current = Date.now(); m.start(); setOn(true);
    } catch { setErr('Chưa thu được giọng. Hãy cho phép web dùng micro trong cài đặt trình duyệt.'); }
  };
  const stop = () => { if (mr.current?.state === 'recording') mr.current.stop(); setOn(false); };
  const goc = Math.max(0.1, g.e - g.s);
  return (
    <div className="sh">
      <SegNav i={i} n={n} prev={prev} next={next} />
      <Jp g={g} />
      {g.t && <p className="sh-vi">{g.t}</p>}
      {bars.length > 0 && <div className="sh-wave" aria-hidden="true">{bars.map((b, k) => <i key={k} style={{ height: 4 + b * 32 }} />)}</div>}
      {rec && g.e != null && <p className="note">Giọng gốc dài {goc.toFixed(1)} giây, bạn nói {rec.dur.toFixed(1)} giây{Math.abs(rec.dur - goc) / goc < 0.15 ? ', nhịp khá khớp' : rec.dur > goc ? ', hơi chậm hơn' : ', hơi nhanh hơn'}.</p>}
      {err && <p className="note err">{err}</p>}
      <div className="acts">
        <button className="btn soft" onClick={play}><Icon n="play" />Giọng gốc</button>
        {rec && <button className="btn soft" onClick={() => new Audio(rec.url).play()}><Icon n="play" />Giọng bạn</button>}
        <button className={'btn accent' + (on ? ' rec' : '')} onPointerDown={start} onPointerUp={stop} onPointerLeave={stop} onContextMenu={(e) => e.preventDefault()}><Icon n="mic" />{on ? 'Thả ra để dừng' : 'Giữ để nói'}</button>
      </div>
    </div>
  );
}

// ---------- Nghe chép: che một cụm có kanji, nghe rồi gõ lại ----------
export function Dictate({ g, i, n, prev, next, play }) {
  const k = useMemo(() => {
    let best = -1, len = 0;
    g.ch.forEach((c, j) => { const t = c.toks.map((x) => x.s).join(''); if (/[一-鿿々ァ-ヶ]/.test(t) && t.length > len) { best = j; len = t.length; } });
    return best < 0 ? g.ch.length - 1 : best;
  }, [g]);
  const [val, setVal] = useState(''), [kq, setKq] = useState(null);
  const ans = g.ch[k]?.toks || [];
  const s = ans.map((x) => x.s).join(''), r = ans.map((x) => x.r).join('');
  const check = () => { const v = hira(val); setKq(!!v && (v === hira(s) || v === hira(r))); };
  return (
    <div className="sh">
      <SegNav i={i} n={n} prev={prev} next={next} />
      <p className="sh-jp" lang="ja">{g.ch.map((c, j) => j === k
        ? <span key={j} className={'dc-blank' + (kq != null ? ' show' : '')}>{kq != null ? s : ' '.repeat(Math.max(4, s.length * 2))}</span>
        : <span key={j}>{c.toks.map((x) => x.s).join('')}</span>)}</p>
      {kq != null && <p className={'note ' + (kq ? 'ok' : 'err')}>{kq ? 'Đúng' : 'Chưa đúng'}: {s}{r !== s ? ` (${r})` : ''}{g.t ? ' · ' + g.t : ''}</p>}
      <input className="dc-inp" lang="ja" value={val} onChange={(e) => { setVal(e.target.value); setKq(null); }} onKeyDown={(e) => e.key === 'Enter' && check()} placeholder="Gõ chữ còn thiếu (kana hoặc kanji)" aria-label="Chữ còn thiếu" />
      <div className="acts">
        <button className="btn soft" onClick={play}><Icon n="loop" />Nghe câu</button>
        <button className="btn accent" disabled={!val.trim()} onClick={check}>Kiểm tra</button>
      </div>
    </div>
  );
}

function Player({ v, src, local }) {
  const P = usePlayer(v, src);
  const [loop, setLoop] = useState(false), [rate, setRate] = useState(1);
  const [showRo, setRo] = useState(true), [showVi, setVi] = useState(true);
  const [sheet, setSheet] = useState(null);
  const list = useRef(null);
  const segs = v.segs, p = v.p;
  const { S } = useStore();
  const sheetRef = useRef(null);
  sheetRef.current = sheet;
  useSelect(list, p, sheetRef, setSheet);
  const myHls = S.hls.filter((h) => h.pid === p.id);
  const hlAt = (gi) => myHls.find((h) => gi >= h.a && gi <= h.b);
  const lv = new Array(p.toks.length).fill(0);
  myHls.forEach((h) => { for (let gi = h.a; gi <= h.b; gi++) lv[gi] = Math.max(lv[gi], h.st === 'learn' ? 2 : 1); });
  const cls = (t) => [t.v ? 'w' : '', t.gr ? 'gr' : '', lv[t.g] === 2 ? 'hl' : lv[t.g] === 1 ? 'hl-done' : '',
    t.v && S.words[t.v]?.st === 'learn' ? 'starred' : ''].filter(Boolean).join(' ');
  const tap = (t) => {
    const sel = getSelection();
    if (sel && !sel.isCollapsed) return;
    if (t.gr) setSheet({ type: 'gram', id: t.gr });
    else if (t.v) setSheet({ type: 'word', k: t.v, g: t.g });
    else { const h = hlAt(t.g); if (h) setSheet({ type: 'sel', a: h.a, b: h.b }); }
  };
  const close = () => setSheet(null);
  const cur = useMemo(() => {
    let i = -1;
    for (let k = 0; k < segs.length; k++) if (segs[k].s <= P.t + 0.05) i = k;
    return i;
  }, [P.t, segs]);
  const lockI = useRef(-1), stopAt = useRef(null);
  const [mode, setMode] = useState('cau');
  useEffect(() => { if (stopAt.current != null && P.t >= stopAt.current) { stopAt.current = null; P.pause(); } }, [P.t]);
  const playSeg = (i) => { const g = segs[i]; if (!g) return; lockI.current = i; stopAt.current = g.e; P.seek(g.s); P.play(); };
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
      <div className="vw-mode"><Seg label="Kiểu học" value={mode} onChange={setMode} compact options={[{ value: 'cau', label: 'Từng câu' }, { value: 'bai', label: 'Bài viết' }, { value: 'nhai', label: 'Nhại theo' }, { value: 'chep', label: 'Nghe chép' }]} /></div>
      {(mode === 'nhai' || mode === 'chep') && (() => {
        const i = Math.max(cur, 0), g = segs[i];
        const nav = { i, n: segs.length, prev: () => playSeg(Math.max(0, i - 1)), next: () => playSeg(Math.min(segs.length - 1, i + 1)), play: () => playSeg(i) };
        return mode === 'nhai' ? <Shadow key={i} g={g} {...nav} /> : <Dictate key={i} g={g} {...nav} />;
      })()}
      <ol className={'vw-list' + (mode === 'bai' ? ' bv' : '') + (mode === 'nhai' || mode === 'chep' ? ' an' : '')} ref={list}>
        {segs.map((g, i) => (
          <Line key={i} g={g} on={i === cur} showRo={showRo} showVi={showVi}
            onSeek={() => goSeg(i)} cls={cls} onTap={tap} />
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
      <div className="vw-after">
        <p className="note">Chạm vào từ kanji để xem nghĩa và gắn sao. Nhấn giữ rồi kéo để bôi đen một đoạn, nghĩa và cách đọc hiện ở dưới, bấm Lưu và tô vàng để học ở tab Câu.</p>
        <Notes p={p} hls={myHls} />
      </div>
      {sheet?.type === 'word' && <WordSheet k={sheet.k} r={p.toks[sheet.g]?.r} h={hlAt(sheet.g)} pid={p.id} onClose={close} onHl={(h) => setSheet({ type: 'sel', a: h.a, b: h.b })} />}
      {sheet?.type === 'gram' && <GramSheet id={sheet.id} onClose={close} />}
      {sheet?.type === 'sel' && <SelSheet p={p} a={sheet.a} b={sheet.b} onClose={close} />}
    </div>
  );
}

// Video trong máy chưa có nghĩa: gửi phụ đề qua máy chủ quét (hoặc GitHub nếu chưa có mã) để Gemini dịch
function LocalSend({ v }) {
  const [msg, setMsg] = useState('');
  if (v.segs.every((g) => g.t)) return null;
  const send = async () => {
    const data = { id: v.id, name: v.name, dur: v.dur, segs: v.segs.map(({ s, e, m }) => ({ s, e, m })) };
    if (quetCfg().ma) {
      try { await quetApi('/them', { may: data }); setMsg('Đã gửi. Khoảng 5 phút sau máy chủ dịch xong, tải lại trang rồi mở video ở mục Xem (bản có nghĩa).'); }
      catch (e) { setMsg('Gửi chưa được: ' + e.message); }
      return;
    }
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
  const reload = () => vidList().then((a) => setMine(a.sort((x, y) => y.ts - x.ts)));
  useEffect(() => { reload(); }, []);
  const ok = VIDEOS.filter((v) => v.segs.length);
  const wait = VIDEOS.filter((v) => !v.segs.length);
  return (<>
    <p className="note" style={{ marginTop: 0 }}>Nửa trên là video, nửa dưới là phụ đề tiếng Nhật có furigana, romaji và nghĩa, chạy theo video. Bấm vào câu để tua tới câu đó.</p>
    <div className="acts" style={{ marginTop: 12 }}>
      <button className="btn accent" onClick={() => { location.hash = '#quet'; }}><Icon n="scan" />Quét link video</button>
    </div>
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
      const pv = built?.segs?.length ? built : prep({ id: m.id, name: m.name, segs: m.segs });
      setLocal({ v: { ...pv, id: m.id, name: m.name, title: m.name, dur: m.dur, src: 'file', cach: 'whisper' }, url });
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
