import { useEffect, useRef, useState } from 'react';
import { useStore } from '../store.jsx';
import { ACCENT, PAIRS } from '../data/phat-am.js';
import { speak, stopSpeak } from '../lib/speech.js';
import { Seg } from '../components/ui.jsx';

const SMALL = 'ゃゅょぁぃぅぇぉャュョァィゥェォ';
// Tách kana thành từng mora: ゃ ゅ ょ đi chung với chữ trước
const morae = (k) => [...k].reduce((a, c) => { if (SMALL.includes(c) && a.length) a[a.length - 1] += c; else a.push(c); return a; }, []);
// Cao (true) hay thấp (false) cho từng mora và trợ từ phía sau
function pitch(n, a) {
  const hs = Array.from({ length: n }, (_, i) => (a === 0 ? i > 0 : a === 1 ? i === 0 : i > 0 && i < a));
  if (n === 1 && a === 0) hs[0] = false;
  return [...hs, a === 0];
}

// Đường cao thấp vẽ trên đầu chữ, trợ từ が vẽ mờ
export function Pitch({ k, a }) {
  const ms = [...morae(k), 'が'];
  const hs = pitch(ms.length - 1, a);
  const W = 28, x = (i) => i * W + W / 2, y = (h) => (h ? 7 : 25);
  return (
    <span className="pitch" lang="ja">
      <svg viewBox={`0 0 ${ms.length * W} 32`} width={ms.length * W} height="32" aria-hidden="true">
        <polyline points={hs.map((h, i) => `${x(i)},${y(h)}`).join(' ')} />
        {hs.map((h, i) => <circle key={i} cx={x(i)} cy={y(h)} r="4" className={i === ms.length - 1 ? 'pt' : ''} />)}
      </svg>
      <span className="pitch-k">{ms.map((m, i) => <i key={i} className={i === ms.length - 1 ? 'pt' : ''}>{m}</i>)}</span>
    </span>
  );
}

const TYPE = (a, n) => (a === 0 ? 'Bằng: lên rồi giữ cao' : a === 1 ? 'Đầu cao: rơi ngay sau mora đầu' : a === n ? 'Cuối cao: rơi ở trợ từ' : `Giữa cao: rơi sau mora thứ ${a}`);

function useSay() {
  const { S } = useStore();
  const st = S.settings || {};
  useEffect(() => () => stopSpeak(), []);
  return (t) => speak(t, { rate: st.ttsRate ?? 1, volume: st.ttsVol ?? 1, voice: st.ttsVoice });
}

// Ghi âm giọng mình để nghe lại, chỉ giữ trong máy, không gửi đi đâu
function Rec() {
  const [st, setSt] = useState('idle');
  const rec = useRef(null), url = useRef(null), au = useRef(null);
  useEffect(() => () => { rec.current?.stream.getTracks().forEach((t) => t.stop()); if (url.current) URL.revokeObjectURL(url.current); }, []);
  if (typeof MediaRecorder === 'undefined' || !navigator.mediaDevices) return null;
  const start = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const r = new MediaRecorder(stream), parts = [];
      r.ondataavailable = (e) => parts.push(e.data);
      r.onstop = () => {
        stream.getTracks().forEach((t) => t.stop());
        if (url.current) URL.revokeObjectURL(url.current);
        url.current = URL.createObjectURL(new Blob(parts, { type: r.mimeType }));
        setSt('ready');
      };
      rec.current = r; r.start(); setSt('rec');
    } catch (e) { setSt('denied'); }
  };
  const play = () => { stopSpeak(); au.current = new Audio(url.current); au.current.play(); };
  return (<>
    {st === 'rec' ? <button className="btn danger" onClick={() => rec.current.stop()}>Dừng ghi</button>
      : <button className="btn soft" onClick={start}>{st === 'ready' ? 'Ghi lại' : 'Ghi âm giọng tôi'}</button>}
    {st === 'ready' && <button className="btn soft" onClick={play}>Nghe giọng tôi</button>}
    {st === 'denied' && <span className="muted" style={{ fontSize: '.8rem' }}>Cần cho phép dùng micro</span>}
  </>);
}

function AccentList() {
  const say = useSay();
  return (<>
    <p className="note">Cùng cách đọc nhưng lên xuống giọng khác thì nghĩa khác. Chấm trên là giọng cao, chấm dưới là giọng thấp; chấm mờ cuối là trợ từ が đi sau. Theo giọng Tokyo chuẩn.</p>
    {ACCENT.map((g) => (
      <section className="pa-grp" key={g.k}>
        <h2 lang="ja">{g.k}</h2>
        {g.items.map((it) => (
          <div className="pa-it" key={it.w}>
            <div className="pa-top">
              <span className="pa-w" lang="ja">{it.w}</span>
              <span className="pa-m">{it.m}</span>
            </div>
            <Pitch k={g.k} a={it.a} />
            <p className="pa-type">{TYPE(it.a, morae(g.k).length)}</p>
            <p className="pa-s"><span lang="ja">{it.s}</span><small>{it.t}</small></p>
            <div className="acts"><button className="btn accent" onClick={() => say(it.s)}>Nghe câu</button><Rec /></div>
          </div>
        ))}
      </section>
    ))}
  </>);
}

function PairList() {
  const say = useSay();
  return PAIRS.map((g) => (
    <section className="pa-grp" key={g.id}>
      <h2>{g.name}</h2>
      <p className="note" style={{ marginTop: 0 }}>{g.note}</p>
      {g.items.map((pair) => (
        <div className="pa-pair" key={pair[0].w}>
          {pair.map((it) => (
            <button key={it.w} className="pa-card" onClick={() => say(it.r || it.w)}>
              <span className="pa-r" lang="ja">{it.r || it.w}</span>
              {it.r && <span className="pa-k" lang="ja">{it.w}</span>}
              <span className="pa-m">{it.m}</span>
            </button>
          ))}
        </div>
      ))}
      <div className="acts"><Rec /></div>
    </section>
  ));
}

// Luyện nghe: web đọc một từ trong cặp, chọn từ vừa nghe
const ALL = PAIRS.flatMap((g) => g.items.map((pair) => ({ g, pair })));
const pick = () => { const q = ALL[Math.floor(Math.random() * ALL.length)]; return { ...q, ans: Math.floor(Math.random() * 2) }; };
function Quiz() {
  const say = useSay();
  const [q, setQ] = useState(pick);
  const [chosen, setChosen] = useState(null);
  const [score, setScore] = useState({ ok: 0, n: 0 });
  const word = (it) => it.r || it.w;
  const next = () => { const nq = pick(); setQ(nq); setChosen(null); say(word(nq.pair[nq.ans])); };
  const choose = (i) => { if (chosen != null) return; setChosen(i); setScore((s) => ({ ok: s.ok + (i === q.ans), n: s.n + 1 })); };
  return (
    <div className="quiz">
      <p className="note">Bấm Nghe, web đọc một trong hai từ. Chọn từ bạn nghe được. Nhóm: {q.g.name}.</p>
      <button className="btn accent wide" onClick={() => say(word(q.pair[q.ans]))}>Nghe</button>
      <div className="pa-pair">
        {q.pair.map((it, i) => (
          <button key={it.w} className={'pa-card' + (chosen == null ? '' : i === q.ans ? ' right' : i === chosen ? ' wrong' : '')} onClick={() => choose(i)}>
            <span className="pa-r" lang="ja">{word(it)}</span><span className="pa-m">{it.m}</span>
          </button>
        ))}
      </div>
      {chosen != null && <p className="quiz-res">{chosen === q.ans ? 'Đúng rồi.' : `Chưa đúng. Từ vừa đọc là ${word(q.pair[q.ans])}.`}</p>}
      <div className="acts" style={{ justifyContent: 'space-between' }}>
        <span className="muted">Đúng {score.ok}/{score.n}</span>
        <button className="btn soft" onClick={next}>Câu tiếp</button>
      </div>
    </div>
  );
}

export default function Pronounce() {
  const [tab, setTab] = useState('accent');
  return (<>
    <Seg label="Phần luyện" value={tab} onChange={setTab} options={[{ value: 'accent', label: 'Trọng âm' }, { value: 'pairs', label: 'Âm dễ nhầm' }, { value: 'quiz', label: 'Luyện nghe' }]} />
    {tab === 'accent' && <AccentList />}
    {tab === 'pairs' && <PairList />}
    {tab === 'quiz' && <Quiz />}
  </>);
}
