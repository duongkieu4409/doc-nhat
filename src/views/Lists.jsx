import { useMemo, useState } from 'react';
import { useStore } from '../store.jsx';
import { useActions } from '../actions.js';
import { PASSAGES, SOON, LEVELS, V, G, byId, describe, grammarSentence, norm } from '../lib/text.js';
import { isDue, dueLabel } from '../lib/srs.js';
import { Seg, AccList, Ruby, ExList, SearchBox, Icon } from '../components/ui.jsx';

const DIFFS = ['Dễ', 'Trung bình', 'Khó'];

/* ---------- Thư viện bài ---------- */
export function Library({ onOpen }) {
  const { S } = useStore();
  let [lvl, setLvl] = useState(() => { try { return localStorage.getItem('docnhat-lvl') || 'N2'; } catch (e) { return 'N2'; } });
  const pick = (v) => { setLvl(v); try { localStorage.setItem('docnhat-lvl', v); } catch (e) { /* bỏ qua */ } };
  // Bài đã đọc tách sang mục riêng để danh sách chính chỉ còn bài chưa đọc
  const [show, setShow] = useState('new');
  // Tab Bài đọc và tab Truyền hình (bài văn nói kiểu chương trình TV)
  const [kind, setKindS] = useState(() => { try { return localStorage.getItem('docnhat-kind') || 'thuong'; } catch (e) { return 'thuong'; } });
  const setKind = (v) => { setKindS(v); try { localStorage.setItem('docnhat-kind', v); } catch (e) { /* bỏ qua */ } };
  const isTv = (p) => p.genre === 'Kiểu truyền hình';
  const isDh = (p) => !!p.qs; // bài đọc hiểu kiểu đề JLPT, có câu hỏi
  const kindOf = (p) => (isDh(p) ? 'dh' : isTv(p) ? 'tv' : 'thuong');
  const ofKind = (p) => kindOf(p) === kind;
  const lvls = kind === 'dh' ? ['N2', 'N1'] : LEVELS;
  if (!lvls.includes(lvl)) lvl = 'N1';
  const inLv = PASSAGES.filter((p) => p.lv === lvl && ofKind(p));
  const nRead = inLv.filter((p) => S.read[p.id]).length;
  const want = (p) => (show === 'done' ? !!S.read[p.id] : !S.read[p.id]);
  return (
    <>
      <div style={{ marginBottom: 10 }}>
        <Seg label="Loại bài" value={kind} onChange={setKind} options={[['thuong', 'Bài đọc'], ['tv', 'Truyền hình'], ['dh', 'Đọc hiểu']].map(([value, l]) => ({ value, label: `${l} (${PASSAGES.filter((p) => kindOf(p) === value).length})` }))} />
      </div>
      <Seg label="Cấp độ" compact value={lvl} onChange={pick} options={lvls.map((l) => ({ value: l, label: `${l} (${PASSAGES.filter((p) => p.lv === l && ofKind(p)).length})` }))} />
      <div style={{ marginTop: 10 }}>
        <Seg label="Bài" value={show} onChange={setShow} options={[{ value: 'new', label: `Chưa đọc (${inLv.length - nRead})` }, { value: 'done', label: `Đã đọc (${nRead})` }]} />
      </div>
      {!inLv.length && <p className="muted empty-note">Chưa có bài {lvl} ở mục này.</p>}
      {show === 'done' && !nRead && <p className="muted empty-note">Chưa có bài {lvl} nào được đánh dấu đọc xong.</p>}
      {show === 'new' && inLv.length > 0 && nRead === inLv.length && <p className="muted empty-note">Bạn đã đọc hết bài {lvl}. Bài mới sẽ hiện ở đây khi có.</p>}
      {DIFFS.map((d) => {
        const real = PASSAGES.filter((p) => p.lv === lvl && p.diff === d && ofKind(p) && want(p));
        const soon = show === 'new' && kind === 'thuong' ? SOON[lvl]?.[d] || [] : [];
        if (!real.length && !soon.length) return null;
        return (
          <section className="grp" key={d}>
            <h2>{lvl} · {d}</h2>
            {real.map((p) => {
              const nw = Object.values(S.words).filter((w) => w.pid === p.id).length;
              const nh = S.hls.filter((h) => h.pid === p.id).length;
              return (
                <button key={p.id} className="pcard" onClick={() => onOpen(p.id)}>
                  <span>
                    <span className="jp" lang="ja">{p.title}</span>
                    <span className="vn">{p.vt} · {p.genre} · {p.sents.length} câu</span>
                    <span className="meta">
                      {S.read[p.id] && <span className="tag ok">Đã đọc xong</span>}
                      {nw > 0 && <span className="tag">{nw} từ đã lưu</span>}
                      {nh > 0 && <span className="tag">{nh} câu đã tô</span>}
                    </span>
                  </span>
                  <span className="go" aria-hidden="true">›</span>
                </button>
              );
            })}
            {soon.map(([j, v, g]) => (
              <button key={j} className="pcard" disabled>
                <span><span className="jp" lang="ja">{j}</span><span className="vn">{v} · {g}</span></span>
                <span className="tag">Sắp có</span>
              </button>
            ))}
          </section>
        );
      })}
    </>
  );
}

/* ---------- Phần dùng chung ---------- */
export function Ctx({ h }) {
  const p = byId(h.pid);
  const pa = p.toks[h.a].pi, pb = p.toks[h.b].pi;
  const ts = p.toks.filter((t) => t.pi >= pa && t.pi <= pb);
  const before = ts.filter((t) => t.g < h.a).map((t) => t.s).join('');
  const mid = ts.filter((t) => t.g >= h.a && t.g <= h.b).map((t) => t.s).join('');
  const after = ts.filter((t) => t.g > h.b).map((t) => t.s).join('');
  return <p className="ctx" lang="ja">{before}<mark className="mk">{mid}</mark>{after}</p>;
}
export const hlMeaning = (h) => describe(byId(h.pid), h.a, h.b).meaning;

function ReviewBar({ items, kind, st, onReview, label }) {
  const due = items.filter((x) => isDue(x.item)).length;
  return (
    <div className="toolbar">
      <span className="muted">{label}</span>
      <span style={{ display: 'flex', gap: 8 }}>
        {st === 'learn' && <button className="btn accent" disabled={!due} onClick={() => onReview(kind, st, true)}>Ôn hôm nay ({due})</button>}
        <button className="btn soft" onClick={() => onReview(kind, st, false)}>{st === 'learn' ? 'Ôn tất cả' : 'Ôn lại bằng thẻ lật'}</button>
      </span>
    </div>
  );
}

function Empty({ title, children }) { return <div className="empty"><b>{title}</b>{children}</div>; }

function useWordItems(st, q) {
  const { S } = useStore();
  return useMemo(() => Object.keys(S.words).filter((k) => S.words[k].st === st && V[k])
    .filter((k) => !q || [k, V[k].r, V[k].m, V[k].hv].some((x) => norm(x).includes(norm(q))))
    .sort((a, b) => S.words[b].ts - S.words[a].ts).map((k) => ({ key: k, item: S.words[k] })), [S.words, st, q]);
}
function useHlItems(st, q) {
  const { S } = useStore();
  return useMemo(() => S.hls.filter((h) => h.st === st && byId(h.pid))
    .filter((h) => !q || [h.text, h.reading, hlMeaning(h)].some((x) => norm(x).includes(norm(q))))
    .sort((a, b) => b.ts - a.ts).map((h) => ({ key: h.id, item: h })), [S.hls, st, q]);
}
function useGramItems(st, q) {
  const { S } = useStore();
  return useMemo(() => Object.keys(G).filter((id) => (st === 'all' ? true : S.gram[id]?.st === st))
    .filter((id) => !q || [G[id].p, G[id].m].some((x) => norm(x).includes(norm(q))))
    .map((id) => ({ key: id, item: S.gram[id] || {} })), [S.gram, st, q]);
}

const wordHead = ({ key }) => <span className="qrow"><Ruby k={key} r={V[key].r} /><span className="m">{V[key].m}</span></span>;
const hlHead = ({ item }) => <span className="qcol"><span className="hjp" lang="ja"><mark className="mk">{item.text}</mark></span><span className="hm">{hlMeaning(item)}</span></span>;
const gramHead = (S) => ({ key }) => (
  <span className="qcol"><span className="gp">{G[key].p}</span><span className="hm">{G[key].m}{S.gram[key]?.st === 'learn' ? ' · đang học' : S.gram[key]?.st === 'done' ? ' · đã thuộc' : ''}</span></span>
);

function WordBody({ k, item, mode, A }) {
  const v = V[k], p = item.pid && byId(item.pid);
  return (<>
    <p className="hv">Hán Việt · {v.hv}</p>
    <ExList ex={v.ex} />
    {p && <p className="due">Gặp trong bài <span lang="ja">{p.title}</span></p>}
    {mode === 'learn' && <p className="due">{dueLabel(item)}</p>}
    <div className="acts">
      {mode === 'learn' ? <button className="btn soft" onClick={() => A.wordDone(k)}>Gỡ sao · chuyển sang Đã thuộc</button>
        : <button className="btn accent" onClick={() => A.wordLearn(k)}>Học lại</button>}
      <button className="btn danger" onClick={() => A.wordRemove(k)}>{mode === 'learn' ? 'Bỏ sao (nhấn nhầm)' : 'Xoá khỏi danh sách'}</button>
    </div>
  </>);
}
function HlBody({ h, mode, A, onOpenHl }) {
  return (<>
    <p className="lbl">Cách đọc</p>
    <p lang="ja" style={{ margin: 0, color: 'var(--ux-accent)' }}>{h.reading}</p>
    <p className="lbl">Đoạn văn gốc</p>
    <Ctx h={h} />
    {mode === 'learn' && <p className="due">{dueLabel(h)}</p>}
    <div className="acts">
      <button className="btn soft" onClick={() => onOpenHl(h)}>{h.pid.startsWith('v-') ? 'Mở video' : 'Mở bài'}</button>
      {mode === 'learn' ? <button className="btn soft" onClick={() => A.hlSet(h.id, 'done')}>Gỡ sao · chuyển sang Đã thuộc</button>
        : <button className="btn accent" onClick={() => A.hlSet(h.id, 'learn')}>Học lại</button>}
      <button className="btn danger" onClick={() => A.hlRemove(h.id)}>Bỏ tô</button>
    </div>
  </>);
}
function GramBody({ id, A, S }) {
  const g = G[id], st = S.gram[id]?.st, gs = grammarSentence(id);
  return (<>
    <p className="muted" style={{ margin: 0, fontSize: '.88rem' }}>{g.n}</p>
    <ExList ex={g.ex} />
    {gs && (<><p className="lbl">Trong bài <span lang="ja">{gs.p.title}</span></p>
      <p className="ctx" lang="ja">{gs.toks.map((t) => (t.gr === id ? <mark key={t.g} className="mk">{t.s}</mark> : t.s))}</p></>)}
    {st === 'learn' && <p className="due">{dueLabel(S.gram[id])}</p>}
    <div className="acts">
      {!st && <button className="btn accent" onClick={() => A.gramLearn(id)}><Icon n="star" />Lưu mẫu ngữ pháp</button>}
      {st === 'learn' && <button className="btn soft" onClick={() => A.gramDone(id)}>Gỡ sao · chuyển sang Đã thuộc</button>}
      {st === 'done' && <button className="btn accent" onClick={() => A.gramLearn(id)}>Học lại</button>}
      {st && <button className="btn danger" onClick={() => A.gramRemove(id)}>Bỏ lưu</button>}
    </div>
  </>);
}

/* ---------- Tab Từ ---------- */
export function Words({ onReview }) {
  const A = useActions();
  const [q, setQ] = useState('');
  const all = useWordItems('learn', '');
  const items = useWordItems('learn', q);
  if (!all.length) return <Empty title="Chưa có từ nào">Mở một bài, chạm vào từ kanji rồi bấm Gắn sao để học.</Empty>;
  return (<>
    <ReviewBar items={all} kind="w" st="learn" onReview={onReview} label={`${all.length} từ`} />
    <SearchBox value={q} onChange={setQ} placeholder="Tìm từ, cách đọc hoặc nghĩa" />
    {items.length ? <AccList items={items} head={wordHead} render={({ key, item }) => <WordBody k={key} item={item} mode="learn" A={A} />} />
      : <Empty title="Không tìm thấy">Thử gõ cách đọc bằng hiragana hoặc nghĩa tiếng Việt.</Empty>}
  </>);
}

/* ---------- Tab Câu ---------- */
export function Sents({ onReview, onOpenHl }) {
  const A = useActions();
  const [q, setQ] = useState('');
  const all = useHlItems('learn', '');
  const items = useHlItems('learn', q);
  if (!all.length) return <Empty title="Chưa có câu nào">Bôi đen một đoạn trong bài rồi bấm "Lưu và tô vàng".</Empty>;
  return (<>
    <ReviewBar items={all} kind="h" st="learn" onReview={onReview} label={`${all.length} câu`} />
    <SearchBox value={q} onChange={setQ} placeholder="Tìm trong câu đã lưu" />
    {items.length ? <AccList items={items} head={hlHead} render={({ item }) => <HlBody h={item} mode="learn" A={A} onOpenHl={onOpenHl} />} />
      : <Empty title="Không tìm thấy">Thử gõ chữ Nhật, cách đọc hoặc nghĩa.</Empty>}
  </>);
}

/* ---------- Tab Ngữ pháp ---------- */
export function Grammar({ onReview }) {
  const { S } = useStore();
  const A = useActions();
  const [f, setF] = useState('all');
  const [q, setQ] = useState('');
  const learn = useGramItems('learn', '');
  const items = useGramItems(f, q);
  return (<>
    <div className="toolbar">
      <Seg label="Lọc ngữ pháp" value={f} onChange={setF} options={[{ value: 'all', label: `Tất cả (${Object.keys(G).length})` }, { value: 'learn', label: `Đang học (${learn.length})` }]} />
      {learn.length > 0 && <button className="btn soft" onClick={() => onReview('g', 'learn', false)}>Thẻ lật</button>}
    </div>
    <SearchBox value={q} onChange={setQ} placeholder="Tìm mẫu ngữ pháp hoặc nghĩa" />
    {items.length ? <AccList items={items} head={gramHead(S)} render={({ key }) => <GramBody id={key} A={A} S={S} />} />
      : <Empty title={f === 'learn' ? 'Chưa lưu mẫu nào' : 'Không tìm thấy'}>{f === 'learn' ? 'Mở một mẫu ngữ pháp rồi bấm Lưu mẫu ngữ pháp.' : 'Thử từ khoá khác.'}</Empty>}
    <p className="note">Chỉ có ngữ pháp dùng khi nói chuyện hằng ngày. Trong bài, mẫu ngữ pháp có gạch đứt màu vàng, chạm vào để xem.</p>
  </>);
}

/* ---------- Tab Đã thuộc ---------- */
export function Done({ onReview, onOpenHl }) {
  const { S } = useStore();
  const A = useActions();
  const [seg, setSeg] = useState('w');
  const [q, setQ] = useState('');
  const ws = useWordItems('done', q), hs = useHlItems('done', q), gs = useGramItems('done', q);
  const nW = useWordItems('done', '').length, nH = useHlItems('done', '').length, nG = useGramItems('done', '').length;
  const n = { w: nW, h: nH, g: nG }[seg];
  return (<>
    <Seg label="Loại" value={seg} onChange={setSeg} options={[{ value: 'w', label: `Từ (${nW})` }, { value: 'h', label: `Câu (${nH})` }, { value: 'g', label: `Ngữ pháp (${nG})` }]} />
    {!n ? <Empty title="Chưa có mục nào">Khi bạn gỡ sao, mục đó chuyển sang đây để ôn lại sau, không bị xoá.</Empty> : (<>
      <div className="toolbar"><span className="muted">Gỡ sao thì vào đây, không bị xoá</span>
        <button className="btn soft" onClick={() => onReview(seg, 'done', false)}>Ôn lại bằng thẻ lật</button></div>
      <SearchBox value={q} onChange={setQ} placeholder="Tìm trong mục đã thuộc" />
      {seg === 'w' && <AccList items={ws} head={wordHead} render={({ key, item }) => <WordBody k={key} item={item} mode="done" A={A} />} />}
      {seg === 'h' && <AccList items={hs} head={hlHead} render={({ item }) => <HlBody h={item} mode="done" A={A} onOpenHl={onOpenHl} />} />}
      {seg === 'g' && <AccList items={gs} head={gramHead(S)} render={({ key }) => <GramBody id={key} A={A} S={S} />} />}
    </>)}
  </>);
}
