import { useEffect, useState } from 'react';
import { useStore } from '../store.jsx';
import { useActions } from '../actions.js';
import { V, G, byId } from '../lib/text.js';
import { review, isDue } from '../lib/srs.js';
import { Ruby, ExList, Icon } from '../components/ui.jsx';
import { Ctx, hlMeaning } from './Lists.jsx';

// Lấy bộ thẻ một lần lúc mở, xáo thứ tự
function buildDeck(S, kind, st, onlyDue) {
  let items = [];
  if (kind === 'w') items = Object.keys(S.words).filter((k) => S.words[k].st === st && V[k]).map((k) => ({ kind, key: k }));
  if (kind === 'h') items = S.hls.filter((h) => h.st === st && byId(h.pid)).map((h) => ({ kind, key: h.id }));
  if (kind === 'g') items = Object.keys(G).filter((id) => S.gram[id]?.st === st).map((id) => ({ kind, key: id }));
  const get = (it) => (kind === 'w' ? S.words[it.key] : kind === 'g' ? S.gram[it.key] : S.hls.find((h) => h.id === it.key));
  if (onlyDue) items = items.filter((it) => isDue(get(it)));
  return items.sort(() => Math.random() - 0.5);
}

export default function Flashcards({ kind, st, onlyDue, onClose }) {
  const { S } = useStore();
  const A = useActions();
  const [deck, setDeck] = useState(() => buildDeck(S, kind, st, onlyDue));
  const [i, setI] = useState(0);
  const [flip, setFlip] = useState(false);
  const [rev, setRev] = useState(() => { try { return localStorage.getItem('docnhat-rev') === '1'; } catch (e) { return false; } });
  const [score, setScore] = useState({ yes: 0, no: [] });

  useEffect(() => { document.body.style.overflow = 'hidden'; return () => { document.body.style.overflow = ''; }; }, []);
  useEffect(() => { setFlip(false); }, [i, deck]);

  const toggleRev = () => { const v = !rev; setRev(v); setFlip(false); try { localStorage.setItem('docnhat-rev', v ? '1' : '0'); } catch (e) { /* bỏ qua */ } };
  const cur = deck[i];
  const itemOf = (it) => (it.kind === 'w' ? S.words[it.key] : it.kind === 'g' ? S.gram[it.key] : S.hls.find((h) => h.id === it.key));

  const answer = (yes) => {
    const it = itemOf(cur);
    if (it && st === 'learn') A.review(cur.kind, cur.key, review(it, yes));
    setScore((s) => (yes ? { ...s, yes: s.yes + 1 } : { ...s, no: [...s.no, cur] }));
    setI(i + 1);
  };

  const top = (
    <div className="fc-top">
      <span className="fc-prog">{cur ? `${i + 1} / ${deck.length}` : ''}</span>
      <button type="button" className="switch" role="switch" aria-checked={rev} onClick={toggleRev}><i aria-hidden="true" />Lật ngược</button>
      <button className="icon-btn" onClick={onClose} aria-label="Đóng thẻ lật"><Icon n="x" /></button>
    </div>
  );

  if (!cur) {
    return (
      <div className="fc ux" role="dialog" aria-label="Ôn bằng thẻ lật">
        {top}
        <div className="fc-stage"><div className="fc-sum">
          {deck.length ? (<>
            <p className="kick">Xong lượt ôn</p>
            <p className="num">{score.yes} / {score.yes + score.no.length}</p>
            <p className="muted">Nhớ {score.yes} · Quên {score.no.length}</p>
            <div className="acts" style={{ justifyContent: 'center' }}>
              {score.no.length > 0 && <button className="btn accent" onClick={() => { setDeck(score.no); setI(0); setScore({ yes: 0, no: [] }); }}>Ôn lại các mục quên</button>}
              <button className="btn soft" onClick={onClose}>Đóng</button>
            </div>
          </>) : (<>
            <p className="kick">Hôm nay không có mục nào đến hạn</p>
            <p className="muted">Bấm "Ôn tất cả" nếu vẫn muốn ôn.</p>
            <div className="acts" style={{ justifyContent: 'center' }}><button className="btn soft" onClick={onClose}>Đóng</button></div>
          </>)}
        </div></div>
      </div>
    );
  }

  const [front, back] = faces(cur, S, rev);
  return (
    <div className="fc ux" role="dialog" aria-label="Ôn bằng thẻ lật">
      {top}
      <div className="fc-stage">
        <div className={'flip' + (flip ? ' on' : '')} role="button" tabIndex={0} aria-label={flip ? 'Mặt sau, chạm để lật lại' : 'Chạm để lật thẻ'}
          onClick={() => setFlip(!flip)} onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setFlip(!flip); } }}>
          <div className="face" aria-hidden={flip}>{front}<span className="hint">Chạm để lật</span></div>
          <div className="face back" aria-hidden={!flip}>{back}</div>
        </div>
      </div>
      <div className="fc-btns">
        <button className="btn soft" onClick={() => answer(false)}>Quên</button>
        <button className="btn accent" onClick={() => answer(true)}>Nhớ</button>
      </div>
      <div className="fc-nav">
        <button disabled={i === 0} onClick={() => setI(i - 1)}>‹ Thẻ trước</button>
        <button onClick={() => setI(i + 1)}>Thẻ tiếp ›</button>
      </div>
    </div>
  );
}

function faces(it, S, rev) {
  if (it.kind === 'w') {
    const v = V[it.key];
    const jp = <div className="big" lang="ja">{it.key}</div>;
    const vn = <div className="vn-big">{v.m}</div>;
    const back = (<>
      <div className="w-big" style={{ fontSize: '2rem' }}><Ruby k={it.key} r={v.r} /></div>
      {v.hv && <p className="hv">Hán Việt · {v.hv}</p>}<p className="mean">{v.m}</p><ExList ex={v.ex} />
    </>);
    return [rev ? vn : jp, back];
  }
  if (it.kind === 'h') {
    const h = S.hls.find((x) => x.id === it.key);
    const m = hlMeaning(h);
    const back = (<>
      <p className="sel-jp" lang="ja" style={{ marginTop: 0 }}>{h.text}</p>
      <p className="sel-read" lang="ja">{h.reading}</p><p className="mean">{m}</p>
      <p className="lbl">Đoạn văn gốc</p><Ctx h={h} />
    </>);
    return [rev ? <div className="vn-big">{m}</div> : <div className="mid" lang="ja">{h.text}</div>, back];
  }
  const g = G[it.key];
  const back = (<>
    <p className="w-big" lang="ja" style={{ fontSize: '1.6rem', marginTop: 0 }}>{g.p}</p>
    <p className="mean" style={{ fontWeight: 600 }}>{g.m}</p>
    <p className="muted" style={{ fontSize: '.88rem', margin: '6px 0 0' }}>{g.n}</p><ExList ex={g.ex} />
  </>);
  return [rev ? <div className="vn-big">{g.m}</div> : <div className="mid" lang="ja">{g.p}</div>, back];
}
