import { useMemo, useState } from 'react';
import { useStore } from '../store.jsx';
import { useActions } from '../actions.js';
import { PASSAGES, V, norm } from '../lib/text.js';
import { cloudOn, sendWords } from '../lib/firebase.js';
import { AccList, Ruby, ExList, SearchBox } from '../components/ui.jsx';
import { SpeakBtn } from '../components/ReadAloud.jsx';

// Katakana sang hiragana, để gõ ア hay あ đều tìm được
const hira = (s) => s.replace(/[ァ-ヶ]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0x60));

// Romaji sang hiragana (kiểu Hepburn, đủ dùng để tra)
const RO = {
  kya: 'きゃ', kyu: 'きゅ', kyo: 'きょ', sha: 'しゃ', shu: 'しゅ', sho: 'しょ', chi: 'ち', cha: 'ちゃ', chu: 'ちゅ', cho: 'ちょ', tsu: 'つ',
  nya: 'にゃ', nyu: 'にゅ', nyo: 'にょ', hya: 'ひゃ', hyu: 'ひゅ', hyo: 'ひょ', mya: 'みゃ', myu: 'みゅ', myo: 'みょ', rya: 'りゃ', ryu: 'りゅ', ryo: 'りょ',
  gya: 'ぎゃ', gyu: 'ぎゅ', gyo: 'ぎょ', bya: 'びゃ', byu: 'びゅ', byo: 'びょ', pya: 'ぴゃ', pyu: 'ぴゅ', pyo: 'ぴょ', shi: 'し',
  ja: 'じゃ', ju: 'じゅ', jo: 'じょ', ji: 'じ', fu: 'ふ',
  ka: 'か', ki: 'き', ku: 'く', ke: 'け', ko: 'こ', sa: 'さ', si: 'し', su: 'す', se: 'せ', so: 'そ', ta: 'た', ti: 'ち', tu: 'つ', te: 'て', to: 'と',
  na: 'な', ni: 'に', nu: 'ぬ', ne: 'ね', no: 'の', ha: 'は', hi: 'ひ', hu: 'ふ', he: 'へ', ho: 'ほ', ma: 'ま', mi: 'み', mu: 'む', me: 'め', mo: 'も',
  ya: 'や', yu: 'ゆ', yo: 'よ', ra: 'ら', ri: 'り', ru: 'る', re: 'れ', ro: 'ろ', wa: 'わ', wo: 'を',
  ga: 'が', gi: 'ぎ', gu: 'ぐ', ge: 'げ', go: 'ご', za: 'ざ', zi: 'じ', zu: 'ず', ze: 'ぜ', zo: 'ぞ', da: 'だ', di: 'ぢ', du: 'づ', de: 'で', do: 'ど',
  ba: 'ば', bi: 'び', bu: 'ぶ', be: 'べ', bo: 'ぼ', pa: 'ぱ', pi: 'ぴ', pu: 'ぷ', pe: 'ぺ', po: 'ぽ', a: 'あ', i: 'い', u: 'う', e: 'え', o: 'お',
};
function romaji(s) {
  if (!/^[a-z' -]+$/i.test(s)) return null;
  let out = '', i = 0;
  s = s.toLowerCase().replace(/[ -]/g, '');
  while (i < s.length) {
    const c = s[i];
    if (c === "'") { i++; continue; }
    if (c === s[i + 1] && c !== 'n' && /[a-z]/.test(c) && !'aeiou'.includes(c)) { out += 'っ'; i++; continue; }
    if (c === 'n' && (i + 1 === s.length || !'aeiouy'.includes(s[i + 1]))) { out += 'ん'; i += s[i + 1] === 'n' ? 2 : 1; continue; }
    const hit = [3, 2, 1].map((n) => s.slice(i, i + n)).find((k) => RO[k]);
    if (!hit) return null;
    out += RO[hit]; i += hit.length;
  }
  return out;
}

// Từ nào nằm trong bài nào: tính một lần
let USED = null;
function usedIn(k) {
  if (!USED) {
    USED = new Map();
    PASSAGES.forEach((p) => p.toks.forEach((t) => {
      if (!t.v) return;
      const a = USED.get(t.v) || [];
      if (!a.includes(p)) a.push(p);
      USED.set(t.v, a);
    }));
  }
  return USED.get(k) || [];
}

// Tìm trong kho từ: khớp đúng trước, rồi khớp đầu, rồi chứa
function search(q) {
  const raw = q.trim();
  if (!raw) return [];
  const ro = romaji(raw);
  const keys = [hira(raw), ro].filter(Boolean);
  const nq = norm(raw);
  const score = (k) => {
    const v = V[k], r = hira(v.r || '');
    if (keys.some((x) => k === x || r === x)) return 0;
    if (keys.some((x) => k.startsWith(x) || r.startsWith(x))) return 1;
    if (keys.some((x) => k.includes(x) || r.includes(x))) return 2;
    if (norm(v.hv).split(/[ ,]+/).includes(nq)) return 3;
    if (norm(v.m).includes(nq) || norm(v.hv).includes(nq)) return 4;
    return 9;
  };
  return Object.keys(V).map((k) => [k, score(k)]).filter(([, s]) => s < 9)
    .sort((a, b) => a[1] - b[1] || a[0].length - b[0].length).slice(0, 30).map(([k]) => k);
}

const head = ({ key }) => <span className="qrow"><Ruby k={key} r={V[key].r} /><span className="m">{V[key].m}</span></span>;

function Body({ k, onOpen }) {
  const { S } = useStore();
  const A = useActions();
  const v = V[k], ps = usedIn(k);
  const st = S.words[k]?.st;
  return (<>
    <p className="hv">Hán Việt · {v.hv}</p>
    <ExList ex={v.ex} />
    {ps.length > 0 && (
      <div className="used">
        <p className="due">Có trong {ps.length} bài</p>
        {ps.slice(0, 4).map((p) => (
          <button key={p.id} className="used-p" onClick={() => onOpen(p.id)}>
            <span lang="ja">{p.title}</span><small>{p.lv} · {p.diff}</small>
          </button>
        ))}
      </div>
    )}
    <div className="acts">
      <SpeakBtn text={k} />
      {st === 'learn' ? <span className="tag">Đang học</span> : st === 'done' ? <span className="tag ok">Đã thuộc</span>
        : <button className="btn accent" onClick={() => A.wordLearn(k, ps[0]?.id)}>Gắn sao để học</button>}
    </div>
  </>);
}

export default function Lookup({ onOpen }) {
  const { S, user } = useStore();
  const A = useActions();
  const [q, setQ] = useState('');
  const [sent, setSent] = useState('');
  const res = useMemo(() => search(q), [q]);
  const hist = Object.entries(S.look || {}).sort((a, b) => b[1].ts - a[1].ts);
  const typed = q.trim();
  const word = romaji(typed) || typed; // gõ romaji thì lưu bằng hiragana

  const send = async () => {
    const list = hist.map(([w]) => w);
    try {
      if (cloudOn && user) { await sendWords(user.uid, list); setSent('Đã gửi ' + list.length + ' từ. Lần soạn bài tới sẽ viết đoạn văn dùng các từ này.'); return; }
      await navigator.clipboard.writeText(list.join('、'));
      setSent('Đã chép ' + list.length + ' từ. Web chưa nối tài khoản nên chưa gửi tự động được, bạn dán danh sách này cho Claude để soạn bài.');
    } catch (e) { setSent('Chưa gửi được, thử lại sau.'); }
  };

  return (<>
    <form onSubmit={(e) => { e.preventDefault(); if (word) A.lookAdd(res.length && (res[0] === word || hira(V[res[0]].r) === hira(word)) ? res[0] : word, !!res.length && (res[0] === word || hira(V[res[0]].r) === hira(word))); }}>
      <SearchBox value={q} onChange={(x) => { setQ(x); setSent(''); }} placeholder="Gõ kanji, kana, romaji hoặc nghĩa" />
    </form>

    {typed && (res.length ? (
      <AccList items={res.map((k) => ({ key: k }))} head={head} onOpen={({ key }) => A.lookAdd(key, true)}
        render={({ key }) => <Body k={key} onOpen={onOpen} />} />
    ) : (
      <div className="empty">
        <b>Chưa có 「{word}」 trong kho từ</b>
        Lưu vào lịch sử tra để lần soạn bài sau viết đoạn văn có dùng từ này.
        <div className="acts" style={{ justifyContent: 'center' }}>
          {S.look?.[word] ? <span className="tag">Đã có trong lịch sử</span>
            : <button className="btn accent" onClick={() => A.lookAdd(word, false)}>Lưu vào lịch sử</button>}
        </div>
      </div>
    ))}

    {!typed && (hist.length ? (<>
      <div className="hist-top">
        <h2>Lịch sử tra ({hist.length})</h2>
        <button className="btn soft" onClick={A.lookClear}>Xoá hết</button>
      </div>
      <ul className="hist">
        {hist.map(([w, h]) => (
          <li key={w}>
            <button className="hist-w" onClick={() => setQ(w)}>
              {V[w] ? <Ruby k={w} r={V[w].r} /> : <span lang="ja" className="jp">{w}</span>}
              <small>{V[w] ? V[w].m : 'chưa có trong kho'}</small>
            </button>
            <button className="icon-btn" aria-label={'Xoá ' + w} onClick={() => A.lookRemove(w)}>✕</button>
          </li>
        ))}
      </ul>
      <button className="btn accent wide" onClick={send}>Soạn bài từ các từ này</button>
      {sent && <p className="note">{sent}</p>}
    </>) : (
      <div className="empty"><b>Chưa tra từ nào</b>Gõ từ cần tra ở ô trên. Từ đã tra được lưu lại ở đây để sau này soạn đoạn văn dùng các từ đó.</div>
    ))}
  </>);
}
