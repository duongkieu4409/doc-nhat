import { useCallback, useEffect, useRef, useState } from 'react';
import { useStore } from '../store.jsx';
import { useActions } from '../actions.js';
import { V, G, PUNCT, PASSAGES, describe } from '../lib/text.js';
import { Sheet, Ruby, ExList, Icon } from '../components/ui.jsx';
import ReadAloud, { SpeakBtn } from '../components/ReadAloud.jsx';

// Bôi đen: đợi người dùng thả tay rồi mới tra nghĩa (dùng chung cho bài đọc và phụ đề video)
export function useSelect(box, p, sheetRef, setSheet) {
  useEffect(() => {
    let t = 0, inSheet = false;
    const down = (e) => { inSheet = !!e.target.closest?.('.sheet'); };
    const check = () => {
      const sel = getSelection();
      // Bỏ bôi đen (chạm ra ngoài) thì bảng nghĩa của đoạn bôi đen tự đóng
      if (!sel.rangeCount || sel.isCollapsed) { if (!inSheet && sheetRef.current?.fromSel) setSheet(null); return; }
      const r = sel.getRangeAt(0);
      const el = box.current;
      if (!el || !el.contains(r.commonAncestorContainer)) return;
      const hit = [...el.querySelectorAll('[data-g]')].filter((x) => {
        if (!r.intersectsNode(x)) return false;
        if (x.contains(r.endContainer) && r.endOffset === 0) return false;
        if (x.contains(r.startContainer) && r.startContainer.nodeType === 3 && r.startOffset === r.startContainer.length) return false;
        return true;
      });
      if (!hit.length) return;
      let a = +hit[0].dataset.g, b = +hit[hit.length - 1].dataset.g;
      while (a < b && PUNCT.test(p.toks[a].s)) a++;
      while (b > a && PUNCT.test(p.toks[b].s)) b--;
      if (PUNCT.test(p.toks[a].s)) return;
      const cur = sheetRef.current;
      if (cur?.type === 'sel' && cur.a === a && cur.b === b) return;
      setSheet({ type: 'sel', a, b, fromSel: true });
    };
    const on = () => { clearTimeout(t); t = setTimeout(check, 320); };
    document.addEventListener('selectionchange', on);
    document.addEventListener('pointerdown', down, true);
    return () => { document.removeEventListener('selectionchange', on); document.removeEventListener('pointerdown', down, true); clearTimeout(t); };
  }, [p]);

}

export default function Reader({ p, onBack, onNext, focusG }) {
  const { S } = useStore();
  const A = useActions();
  const [sheet, setSheet] = useState(null);
  const [say, setSay] = useState(null);
  const onSentence = useCallback((i) => {
    setSay(i);
    if (i == null) return;
    const el = box.current?.querySelector(`[data-si="${i}"]`);
    if (!el) return;
    const r = el.getBoundingClientRect();
    if (r.top < 80 || r.bottom > innerHeight - 160) el.scrollIntoView({ block: 'center', behavior: 'smooth' });
  }, []);
  const box = useRef(null);
  const sheetRef = useRef(null);
  sheetRef.current = sheet;

  useEffect(() => {
    if (focusG == null) return;
    box.current?.querySelector(`[data-g="${focusG}"]`)?.scrollIntoView({ block: 'center' });
  }, [focusG]);

  useSelect(box, p, sheetRef, setSheet);

  const myHls = S.hls.filter((h) => h.pid === p.id);
  const hlAt = (g) => myHls.find((h) => g >= h.a && g <= h.b);
  const lv = new Array(p.toks.length).fill(0);
  myHls.forEach((h) => { for (let g = h.a; g <= h.b; g++) lv[g] = Math.max(lv[g], h.st === 'learn' ? 2 : 1); });

  const tap = (t) => {
    const sel = getSelection();
    if (sel && !sel.isCollapsed) return;
    if (t.gr) setSheet({ type: 'gram', id: t.gr });
    else if (t.v) setSheet({ type: 'word', k: t.v, g: t.g });
    else { const h = hlAt(t.g); if (h) setSheet({ type: 'sel', a: h.a, b: h.b }); }
  };

  const close = () => setSheet(null);
  const read = !!S.read[p.id];
  // Câu bắt đầu bằng "tên người nói：": vị trí dấu ： (để tô tên và xuống dòng), -1 nếu không phải hội thoại
  const spk = p.sents.map((se) => {
    const ts = p.toks.slice(se.start, Math.min(se.end, se.start + 8));
    const i = ts.findIndex((t) => t.s === '：');
    return i > 0 && ts[i + 1]?.s === '「' ? ts[i].g : -1;
  });
  // Bài tiếp: bài chưa đọc kế tiếp cùng cấp, hết thì sang cấp khác
  const idx = PASSAGES.indexOf(p);
  const after = [...PASSAGES.slice(idx + 1), ...PASSAGES.slice(0, idx)];
  // Cùng loại (bài đọc, truyền hình, đọc hiểu) trước
  const kindOf = (q) => (q.qs ? 'dh' : q.genre === 'Kiểu truyền hình' ? 'tv' : '');
  const same = (q) => kindOf(q) === kindOf(p) && !S.read[q.id];
  const next = after.find((q) => same(q) && q.lv === p.lv) || after.find(same) || after.find((q) => !S.read[q.id]);

  return (
    <>
      <button className="back" onClick={onBack}>‹ Danh sách bài</button>
      <div className="pmeta"><span className="tag">{p.lv} · {p.diff}</span><span className="tag">{p.genre}</span>{p.dang && <span className="tag" lang="ja">{p.dang}</span>}<span className="tag">{p.sents.length} câu</span>{read && <span className="tag ok">Đã đọc xong</span>}</div>
      <h1 className="ptitle" lang="ja">{p.title}</h1>
      <p className="psub">{p.vt}</p>
      <ReadAloud p={p} onSentence={onSentence} />
      <div className="reader" lang="ja" ref={box}>
        {p.paras.map((_, pi) => (
          <p key={pi} className={spk[p.sents.findIndex((x) => x.pi === pi)] >= 0 ? 'dlg' : undefined}>
            {p.toks.filter((t) => t.pi === pi).map((t) => {
              const cls = [t.v ? 'w' : '', t.gr ? 'gr' : '', lv[t.g] === 2 ? 'hl' : lv[t.g] === 1 ? 'hl-done' : '',
                t.v && S.words[t.v]?.st === 'learn' ? 'starred' : '', say === t.si ? 'say' : ''].filter(Boolean).join(' ');
              const first = p.sents[t.si].start === t.g;
              const sp = spk[t.si];
              const span = <span key={t.g} data-g={t.g} data-si={first ? t.si : undefined} className={[cls, sp >= 0 && t.g <= sp ? 'spk' : ''].filter(Boolean).join(' ') || undefined} onClick={() => tap(t)}>{t.s}</span>;
              // Hội thoại: mỗi lượt lời xuống dòng riêng
              return first && sp >= 0 && p.sents[t.si - 1]?.pi === pi ? [<br key={'b' + t.g} />, span] : span;
            })}
          </p>
        ))}
      </div>
      <div className="legend">
        <span><i className="lg-st">từ</i> đang học</span><span><i className="mk">đoạn</i> đã tô</span><span><i className="lg-gr">ngữ pháp</i> chạm để xem</span>
      </div>
      <p className="note">Chạm vào từ kanji để xem nghĩa. Nhấn giữ rồi kéo để bôi đen một đoạn, nghĩa và cách đọc sẽ hiện ở dưới.</p>
      {p.qs && <Quiz p={p} />}
      <Notes p={p} hls={myHls} />
      <div className="done-bar">
        <span>{read ? 'Bạn đã đọc xong bài này.' : 'Đọc hết bài rồi?'}</span>
        <button className={'btn' + (read ? ' soft' : ' accent')} onClick={() => A.markRead(p.id, !read)}>{read ? 'Bỏ đánh dấu' : 'Đánh dấu đã đọc xong'}</button>
      </div>
      {read && next && (
        <button className="pcard next-card" onClick={() => onNext(next.id)}>
          <span>
            <span className="vn">Bài tiếp theo · {next.lv} · {next.diff}</span>
            <span className="jp" lang="ja">{next.title}</span>
            <span className="vn">{next.vt}</span>
          </span>
          <span className="go" aria-hidden="true">›</span>
        </button>
      )}

      {sheet?.type === 'word' && <WordSheet k={sheet.k} r={p.toks[sheet.g]?.r} h={hlAt(sheet.g)} pid={p.id} onClose={close} onHl={(h) => setSheet({ type: 'sel', a: h.a, b: h.b })} />}
      {sheet?.type === 'gram' && <GramSheet id={sheet.id} onClose={close} />}
      {sheet?.type === 'sel' && <SelSheet p={p} a={sheet.a} b={sheet.b} onClose={close} />}
    </>
  );
}

export function WordSheet({ k, r, h, pid, onClose, onHl }) {
  const { S } = useStore();
  const A = useActions();
  const v = V[k], st = S.words[k]?.st;
  // Từ trong phụ đề video chưa có trong kho: hiện cách đọc, cho lưu để routine soạn nghĩa
  if (!v) return (
    <Sheet kicker="Từ vựng" onClose={onClose}>
      <div className="w-big"><Ruby k={k} r={r || ''} /></div>
      <p className="mean">Chưa có trong kho từ. Routine 6:00 sáng sẽ thêm nghĩa cho từ trong video.</p>
      <div className="acts">
        <SpeakBtn text={r || k} />
        {S.look?.[k] ? <span className="tag">Đã lưu để soạn bài</span> : <button className="btn soft" onClick={() => A.lookAdd(k, false)}>Lưu để soạn bài</button>}
        {h && <button className="btn soft" onClick={() => onHl(h)}>Xem đoạn đã tô</button>}
      </div>
    </Sheet>
  );
  return (
    <Sheet kicker="Từ vựng" onClose={onClose}>
      <div className="w-big"><Ruby k={k} r={v.r} /></div>
      {v.hv && <p className="hv">Hán Việt · {v.hv}</p>}
      <p className="mean">{v.m}</p>
      {v.ex && <details><summary>Câu hay dùng ({v.ex.length})</summary><ExList ex={v.ex} /></details>}
      <div className="acts">
        <SpeakBtn text={k} />
        {!st && <button className="btn accent" onClick={() => A.wordLearn(k, pid)}><Icon n="star" />Gắn sao để học</button>}
        {st === 'learn' && <button className="btn soft" onClick={() => A.wordDone(k)}>Chuyển sang Đã thuộc</button>}
        {st === 'done' && <button className="btn soft" onClick={() => A.wordLearn(k, pid)}>Học lại</button>}
        {st && <button className="btn danger" onClick={() => A.wordRemove(k)}>Bỏ sao (nhấn nhầm)</button>}
      </div>
      {h && (<>
        <p className="lbl">Từ này nằm trong đoạn đã tô</p>
        <div className="acts" style={{ marginTop: 4 }}>
          <button className="btn soft" onClick={() => onHl(h)}>Xem đoạn đã tô</button>
          <button className="btn danger" onClick={() => { A.hlRemove(h.id); onClose(); }}>Bỏ tô (nhấn nhầm)</button>
        </div>
      </>)}
    </Sheet>
  );
}

export function GramSheet({ id, onClose }) {
  const { S } = useStore();
  const A = useActions();
  const g = G[id], st = S.gram[id]?.st;
  return (
    <Sheet kicker="Ngữ pháp văn nói" onClose={onClose}>
      <p className="w-big" lang="ja" style={{ fontSize: '1.7rem' }}>{g.p}</p>
      <p className="mean">{g.m}</p>
      <p className="muted" style={{ margin: '6px 0 0', fontSize: '.88rem' }}>{g.n}</p>
      <ExList ex={g.ex} />
      <div className="acts">
        {!st && <button className="btn accent" onClick={() => A.gramLearn(id)}><Icon n="star" />Lưu mẫu ngữ pháp</button>}
        {st === 'learn' && <button className="btn soft" onClick={() => A.gramDone(id)}>Chuyển sang Đã thuộc</button>}
        {st === 'done' && <button className="btn soft" onClick={() => A.gramLearn(id)}>Học lại</button>}
        {st && <button className="btn danger" onClick={() => A.gramRemove(id)}>Bỏ lưu (nhấn nhầm)</button>}
      </div>
    </Sheet>
  );
}

// luu=false: đoạn không thuộc câu nào (chữ Nhật trong lời giải thích), chỉ xem nghĩa và nghe
export function SelSheet({ p, a, b, onClose, luu = true }) {
  const { S } = useStore();
  const A = useActions();
  const d = describe(p, a, b);
  const ex = S.hls.find((h) => h.pid === p.id && h.a === a && h.b === b);
  const save = () => {
    A.hlAdd({ pid: p.id, a, b, text: d.text, reading: d.reading });
    try { getSelection().removeAllRanges(); } catch (e) { /* bỏ qua */ }
  };
  return (
    <Sheet kicker="Đoạn đã chọn" onClose={onClose}>
      <p className="sel-jp" lang="ja">{d.text}</p>
      <p className="sel-read" lang="ja">{d.reading}</p>
      {d.parts ? (
        <ul className="sel-parts">
          {d.parts.map((x, i) => (
            <li key={i}><span lang="ja">{x.s}</span>{x.r !== x.s && <small lang="ja">{x.r}</small>}<span className={x.m ? '' : 'muted'}>{x.m || 'chưa có nghĩa'}</span></li>
          ))}
        </ul>
      ) : <p className="mean">{d.meaning}</p>}
      {d.full && <p className="sel-full">Cả câu: {d.full}</p>}
      <div className="acts">
        <SpeakBtn text={d.text} />
        {!luu ? null : ex ? (<>
          <span className="tag ok" style={{ alignSelf: 'center' }}>Đã lưu ở tab Câu</span>
          <button className="btn danger" onClick={() => { A.hlRemove(ex.id); onClose(); }}>Bỏ tô (nhấn nhầm)</button>
        </>) : <button className="btn accent" onClick={save}><Icon n="pen" />Lưu và tô vàng</button>}
      </div>
    </Sheet>
  );
}

// Ghi chú cuối bài: từ gắn sao, ngữ pháp đang học và đoạn đã tô trong bài này, theo thứ tự xuất hiện, để chụp màn hình học lại
export function Notes({ p, hls }) {
  const { S } = useStore();
  const rows = [], seen = new Set();
  p.toks.forEach((t) => {
    if (t.v && S.words[t.v]?.st === 'learn' && !seen.has('w' + t.v)) { seen.add('w' + t.v); rows.push({ pos: t.g, kind: 'Từ', jp: t.v, r: V[t.v]?.r, m: V[t.v]?.m }); }
    if (t.gr && S.gram[t.gr]?.st === 'learn' && G[t.gr] && !seen.has('g' + t.gr)) { seen.add('g' + t.gr); rows.push({ pos: t.g, kind: 'Ngữ pháp', jp: G[t.gr].p, r: '', m: G[t.gr].m }); }
  });
  hls.forEach((h) => { const d = describe(p, h.a, h.b); rows.push({ pos: h.a, kind: 'Đoạn tô', jp: h.text, r: h.reading, m: d.meaning, hl: true }); });
  if (!rows.length) return null;
  rows.sort((a, b) => a.pos - b.pos);
  return (
    <section className="notes" aria-label="Ghi chú cuối bài">
      <h2>Ghi chú · <span lang="ja">{p.title}</span></h2>
      <ol>
        {rows.map((x, i) => (
          <li key={i}>
            <span className="n-i">{i + 1}.</span>
            <span className="n-jp" lang="ja">{x.hl ? <mark className="mk">{x.jp}</mark> : x.jp}</span>
            {x.r && x.r !== x.jp && <span className="n-r" lang="ja">{x.r}</span>}
            <span className="n-m">{x.m}</span>
          </li>
        ))}
      </ol>
    </section>
  );
}

/* ---------- Câu hỏi đọc hiểu kiểu đề JLPT ---------- */
const NUM = ['１', '２', '３', '４'];
function Quiz({ p }) {
  const key = 'docnhat-dh-' + p.id;
  const [pick, setPickS] = useState(() => { try { return JSON.parse(localStorage.getItem(key)) || {}; } catch (e) { return {}; } });
  const setPick = (v) => { setPickS(v); try { localStorage.setItem(key, JSON.stringify(v)); } catch (e) { /* bỏ qua */ } };
  const done = p.qs.filter((_, i) => pick[i] != null);
  const ok = p.qs.filter((q, i) => pick[i] === q.a).length;
  return (
    <section className="quiz">
      <div className="quiz-head">
        <h2>Câu hỏi</h2>
        {done.length > 0 && <span className="muted">Đúng {ok}/{p.qs.length}{done.length < p.qs.length ? ` · còn ${p.qs.length - done.length} câu` : ''}</span>}
      </div>
      <p className="note">Đọc bài rồi chọn câu trả lời đúng nhất trong １・２・３・４.</p>
      {p.qs.map((q, i) => {
        const me = pick[i], ans = me != null;
        return (
          <div className="qz" key={i}>
            <p className="qz-q" lang="ja"><b>問{i + 1}</b> {q.q}</p>
            {ans && <p className="qz-vi">{q.qv}</p>}
            <div className="qz-opts">
              {q.o.map(([jp, vi], j) => (
                <button key={j} disabled={ans} onClick={() => setPick({ ...pick, [i]: j })}
                  className={'qz-o' + (ans && j === q.a ? ' right' : '') + (ans && j === me && j !== q.a ? ' wrong' : '')}>
                  <span className="qz-n">{NUM[j]}</span>
                  <span><span lang="ja">{jp}</span>{ans && <span className="qz-vi">{vi}</span>}</span>
                </button>
              ))}
            </div>
            {ans && <p className={'qz-why ' + (me === q.a ? 'ok' : 'no')}><b>{me === q.a ? 'Đúng.' : `Chưa đúng, đáp án là ${NUM[q.a]}.`}</b> {q.why}</p>}
          </div>
        );
      })}
      {done.length > 0 && <button className="btn soft" onClick={() => setPick({})}>Làm lại</button>}
    </section>
  );
}
