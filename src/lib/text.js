import { V } from '../data/vocab.js';
import { G } from '../data/grammar.js';
import { PASSAGES as BASE, SOON } from '../data/passages.js';

// Mỗi file trong data/bai là một bài: { passage, vocab, grammar }
const FILES = Object.values(import.meta.glob('../data/bai/*.js', { eager: true })).map((m) => m.default);
FILES.forEach((f) => {
  for (const k in f.vocab || {}) { const [r, hv, m, ex] = f.vocab[k]; V[k] = { r, hv, m, ex: ex || null }; }
  Object.assign(G, f.grammar || {});
});
export const LEVELS = ['N5', 'N4', 'N3', 'N2', 'N1'];
const ORDER = { N5: 0, N4: 1, N3: 2, N2: 3, N1: 4 }, DIFF = { 'Dễ': 0, 'Trung bình': 1, 'Khó': 2 };
const RAW = [...BASE, ...FILES.map((f) => f.passage)]
  .sort((x, y) => ORDER[x.lv] - ORDER[y.lv] || DIFF[x.diff] - DIFF[y.diff] || Number(x.id.slice(1)) - Number(y.id.slice(1)));

export const PUNCT = /[、。「」『』！？：…\s]/;

// Tách cú pháp bài đọc thành từng mảnh (token)
export function parse(m) {
  const out = [];
  let c = 0, i = 0;
  while (i < m.length) {
    const ch = m[i];
    if (ch === '/') { c++; i++; continue; }
    if (ch === '[' || ch === '{') {
      const j = m.indexOf(ch === '[' ? ']' : '}', i);
      const p = m.slice(i + 1, j).split(':');
      if (ch === '[') out.push({ s: p[0], r: p[1], v: p[2] || p[0], c });
      else out.push(p.length === 2 ? { s: p[0], r: p[0], gr: p[1], c } : { s: p[0], r: p[1], gr: p[2], c });
      i = j + 1; continue;
    }
    out.push({ s: ch, r: ch, c }); i++;
  }
  return out;
}

export const PASSAGES = RAW.map((raw) => {
  const p = { ...raw, toks: [], sents: [] };
  raw.paras.forEach((para, pi) => para.forEach((sd) => {
    const si = p.sents.length, start = p.toks.length;
    parse(sd.m).forEach((t) => { t.si = si; t.pi = pi; t.g = p.toks.length; p.toks.push(t); });
    p.sents.push({ c: sd.c, t: sd.t, pi, start, end: p.toks.length });
  }));
  return p;
});
export { SOON, V, G };
// Phụ đề video cũng được dựng thành dạng bài (mã bắt đầu bằng v-) để tô, gắn sao như bài đọc
export const EXTRA = new Map();
export const byId = (id) => PASSAGES.find((p) => p.id === id) || EXTRA.get(id);

// Nghĩa và cách đọc của đoạn được chọn (từ mảnh a đến b)
// Trợ từ, đuôi câu hay gặp: để bôi đen phần kana cũng có nghĩa
const PART = {
  は: 'trợ từ chủ đề (đọc là wa)', を: 'trợ từ tân ngữ', に: 'ở, vào, tới, cho', で: 'ở (nơi làm việc), bằng', と: 'và, với; rằng', の: 'của; danh từ hoá',
  のは: 'cái (việc, người) ... thì là', のが: 'cái (việc) ... (làm chủ ngữ)', のを: 'cái (việc) ... (làm tân ngữ)', には: 'ở, đối với (nhấn mạnh)', では: 'ở (nhấn mạnh); thì', とは: 'cái gọi là', も: 'cũng', へ: 'về phía (đọc là e)', から: 'từ; vì', まで: 'đến', より: 'hơn; từ', や: 'và (liệt kê)', など: 'vân vân, những thứ như', か: 'không? (câu hỏi); hoặc',
  ね: 'nhỉ, nhé', よ: 'đấy (nhấn mạnh)', って: 'rằng, nghe nói (văn nói)', けど: 'nhưng', が: 'trợ từ chủ ngữ; nhưng', し: 'và còn (liệt kê lý do)',
  です: 'là (lịch sự)', でした: 'đã là (lịch sự)', ます: 'đuôi lịch sự', ました: 'đã (lịch sự)', ません: 'không (lịch sự)', ている: 'đang', ています: 'đang (lịch sự)', ていた: 'đã đang',
  た: 'đã (quá khứ)', ない: 'không', れる: 'bị, được (bị động)', られる: 'bị, được (bị động)', される: 'bị (làm gì)', された: 'đã bị (làm gì)', たい: 'muốn',
  という: 'gọi là, rằng', ので: 'vì', のに: 'mặc dù', ながら: 'vừa ... vừa', ば: 'nếu', たら: 'nếu, khi', ても: 'dù', だけ: 'chỉ', しか: 'chỉ (đi với phủ định)', ずつ: 'mỗi',
  // Văn nói và đuôi động từ (hội thoại, phụ đề, câu thông dụng)
  ていただく: 'được (ai) làm cho (khiêm nhường)', ていただけると: 'nếu được ... giúp thì', ていただけない: 'làm giúp được không ạ', ていただけます: 'làm giúp được không ạ', ていただけません: 'làm giúp được không ạ', ていただけないでしょうか: 'có thể làm giúp được không ạ',
  てもらえない: 'làm giúp được không', てもらえませんか: 'làm giúp được không ạ', てしまった: 'lỡ ... mất rồi', てしまって: 'lỡ ... mất', てしまいました: 'lỡ ... mất rồi (lịch sự)', ておけば: 'nếu làm sẵn', ております: 'đang (khiêm nhường)', てあげな: 'làm giúp đi',
  ほしい: 'muốn', ほしかった: 'đã muốn, giá mà', でしょ: 'đúng không, chứ', でしたら: 'nếu là (lịch sự)', あったら: 'nếu có', くれない: 'không cho; cho mình được không', けれど: 'nhưng', とく: 'làm sẵn', といた: 'đã làm sẵn',
  りょ: 'ok, rõ (viết tắt 了解)', いつ: 'khi nào', え: 'hả, ủa', あ: 'à, ơ', がち: 'hay bị, dễ bị', いたします: 'làm (khiêm nhường)', つき: 'dính, bám; mỗi',
  て: 'rồi, và (nối động từ)', だ: 'là (thân mật)', な: '(nối danh từ, tính từ); nhỉ; đừng', ん: '(nhấn mạnh, giải thích); không', んだ: '(giải thích) là vì, chuyện là', んです: '(giải thích, lịch sự) là vì, chuyện là', んだけど: '(dẫn chuyện) mà, nhưng', んですが: '(dẫn chuyện, lịch sự) nhưng mà',
  なんです: 'là (giải thích, lịch sự)', なんですが: 'là ... nhưng mà (lịch sự)', なんだ: 'là (giải thích)', なんだけど: 'là ... mà', なん: 'là (giải thích)', なんて: 'chuyện như là, đến mức', なんだって: 'nghe nói là', んだって: 'nghe nói là',
  だって: 'vì; ngay cả; nghe nói là', だっけ: 'là gì ấy nhỉ', っけ: '... ấy nhỉ', だった: 'đã là', だったら: 'nếu là, nếu vậy', だっ: 'đã là', だろう: 'chắc là', でしょう: 'chắc là (lịch sự)',
  じゃ: 'thì (では nói tắt)', じゃない: 'không phải', じゃん: '... còn gì, mà', わ: '(cuối câu) nhấn nhẹ', さ: '(cuối câu) đó', なら: 'nếu là, nếu', ならない: 'không được, phải', なきゃ: 'phải (làm)',
  なくて: 'không ... nên', ないと: 'phải; nếu không', なければ: 'nếu không', くらい: 'khoảng, cỡ chừng', こそ: 'chính, mới là', お: '(đứng trước cho lịch sự)', ご: '(đứng trước cho lịch sự)', さん: 'anh, chị, ông, bà',
  ちゃん: 'bé, em (gọi thân mật)', てる: 'đang', てて: 'đang ... nên', てた: 'đã đang', てます: 'đang (lịch sự)', てない: 'không, chưa', ていて: 'đang ... và', ていない: 'không, chưa',
  ていません: 'không, chưa (lịch sự)', てください: 'hãy, xin hãy', ください: 'hãy, cho tôi', ちゃう: 'lỡ, mất, hết', ちゃって: 'lỡ ... mất, hết rồi', ちゃった: 'lỡ ... mất rồi', ちゃっ: 'lỡ, mất, hết', ちゃおう: 'làm luôn thôi',
  ちゃいな: 'cứ làm đi', じゃう: 'lỡ, mất, hết', じゃって: 'lỡ ... mất', じゃった: 'lỡ ... mất rồi', じゃっ: 'lỡ, mất', てしまう: 'lỡ, mất, hết', てくる: 'dần dần; đi rồi về', てきた: 'dần dần (đã)',
  てきて: 'dần dần', ていく: 'dần đi; rồi đi', ていこう: 'rồi đi nào', てみる: 'thử', てみて: 'thử đi', てみた: 'đã thử', てみます: 'sẽ thử (lịch sự)', てみ: 'thử',
  てある: 'đã làm sẵn', ておく: 'làm sẵn', ておいて: 'làm sẵn đi', ておきます: 'sẽ làm sẵn (lịch sự)', ておけ: 'làm sẵn', てあげる: 'làm giúp (người khác)', てくれる: 'làm cho (mình)', てくれて: 'đã làm cho (mình)',
  てくれない: 'làm giúp mình được không; không làm cho', てもらう: 'được (ai) làm cho, nhờ', てもらって: 'nhờ (ai) làm', てもらえる: 'nhờ làm giúp được không', てもらえます: 'nhờ làm giúp được không (lịch sự)', てもらえません: 'nhờ làm giúp được không ạ', もらう: 'nhận, được', もらって: 'nhận, được',
  もらえる: 'nhận được, được', もらえます: 'nhận được, được (lịch sự)', もらえません: 'không được; được không ạ', もらえない: 'không nhận được', いただく: 'nhận, được (khiêm nhường)', いただきます: 'xin nhận (khiêm nhường)', いただける: 'được ... cho (lịch sự)', いただけます: 'được ... cho ạ',
  いただけません: 'được ... cho không ạ', いただけると: 'nếu được ... cho thì', させていただきます: 'xin phép được', させて: 'cho làm, bắt làm', させてください: 'xin cho tôi', されて: 'bị ... và', させ: 'bắt, cho làm', られ: 'bị, được; có thể',
  られない: 'không thể', られて: 'bị ... và', られます: 'được, có thể (lịch sự)', れて: 'bị, được ... và', れ: 'bị, được', すぎ: 'quá', すぎる: 'quá mức', すぎて: 'quá nên',
  やすい: 'dễ', やすく: 'dễ, rẻ', づらい: 'khó (làm)', にくい: 'khó (làm)', っぽい: 'có vẻ, kiểu như', っぽくて: 'có vẻ ... nên', そう: 'có vẻ', そうな: 'có vẻ',
  よう: 'hãy cùng, định; như', ように: 'để, như', みたい: 'hình như, giống như', みたいな: 'giống như', っぱなし: 'để nguyên suốt', まま: 'nguyên như vậy', いる: 'có, ở; đang', いて: 'có, ở ... và',
  います: 'có, ở; đang (lịch sự)', ある: 'có', あり: 'có', あっ: 'có', あって: 'có ... nên', あった: 'đã có', あります: 'có (lịch sự)', ありません: 'không có (lịch sự)',
  ございます: 'có, là (rất lịch sự)', なる: 'trở nên', なっ: 'trở nên', なって: 'trở nên ... và', なった: 'đã trở nên', なり: 'trở nên', なります: 'trở nên (lịch sự)', なっちゃう: 'thành ra mất',
  なっちゃって: 'lỡ thành ra', なっちゃった: 'lỡ thành ra rồi', なってき: 'dần trở nên', なくなっちゃって: 'hết mất rồi', する: 'làm', して: 'làm ... và', した: 'đã làm', しない: 'không làm',
  します: 'làm (lịch sự)', しました: 'đã làm (lịch sự)', すれ: 'nếu làm', くる: 'đến', きて: 'đến ... và', きた: 'đã đến', きます: 'đến; sẽ (lịch sự)', きません: 'không (lịch sự)',
  きました: 'đã (lịch sự)', いく: 'đi', いける: 'được, đi được', いけない: 'không được', つけて: 'bật, gắn, kèm', つけ: 'bật, gắn', つけます: 'bật, gắn (lịch sự)', みる: 'thử',
  それ: 'cái đó', これ: 'cái này', あれ: 'cái kia', ここ: 'chỗ này', そこ: 'chỗ đó', こっち: 'phía này', どっち: 'cái nào, phía nào', どちら: 'cái nào, phía nào (lịch sự)',
  そちら: 'phía đó (lịch sự)', どんな: 'như thế nào', こんなに: 'đến mức này', これくらい: 'chừng này', おすすめ: 'món, thứ được gợi ý', おつけ: 'kèm thêm (lịch sự)', なあ: 'nhỉ (cảm thán)', いってらっしゃい: 'đi cẩn thận nhé',
  いらっしゃいませ: 'xin chào quý khách',
};
const KJ = /[一-鿿々]/;

// Nghĩa của đúng đoạn được bôi đen (từ mảnh a đến b): từ trong kho, cụm, rồi tách từng từ
export function describe(p, a, b) {
  const ts = p.toks.slice(a, b + 1);
  const text = ts.map((t) => t.s).join('');
  const reading = ts.map((t) => t.r).join('');
  const sis = [...new Set(ts.map((t) => t.si))];
  if (sis.length > 1) return { text, reading, meaning: sis.map((i) => p.sents[i].t).join(' '), full: null };
  const s = p.sents[sis[0]];
  const all = p.toks.slice(s.start, s.end);
  const core = all.filter((t) => !PUNCT.test(t.s));
  const sel = ts.filter((t) => !PUNCT.test(t.s));
  if (sel.length >= core.length) return { text, reading, meaning: s.t, full: null };
  const plain = sel.map((t) => t.s).join('');
  // 1. Đúng một từ: có trong kho, là ngữ pháp, hoặc trợ từ
  if (sel.length === 1 && sel[0].gr && G[sel[0].gr]) return { text, reading, meaning: G[sel[0].gr].m, full: s.t };
  const one = [plain, sel.length === 1 ? sel[0].v : null, sel[sel.length - 1].v ? sel.slice(0, -1).map((t) => t.s).join('') + sel[sel.length - 1].v : null].find((k) => k && V[k]);
  if (one) return { text, reading, meaning: V[one].m, full: s.t };
  if (PART[plain]) return { text, reading, meaning: PART[plain], full: s.t };
  // 2. Trọn một hay nhiều cụm có nghĩa sẵn
  const first = (t) => !core.some((x) => x.c === t.c && x.g < t.g), last = (t) => !core.some((x) => x.c === t.c && x.g > t.g);
  if (first(sel[0]) && last(sel[sel.length - 1])) {
    const cs = [...new Set(sel.map((t) => t.c))];
    if (cs.every((c) => s.c[c])) return { text, reading, meaning: cs.map((c) => s.c[c]).join(' '), full: s.t };
  }
  // 3. Tách thành từng từ: ghép mảnh dài nhất có trong kho / ngữ pháp / trợ từ
  const parts = [];
  for (let i = 0; i < sel.length;) {
    let hit = null;
    for (let j = sel.length; j > i && !hit; j--) {
      const run = sel.slice(i, j), str = run.map((t) => t.s).join('');
      const k = [str, run[run.length - 1].v ? run.slice(0, -1).map((t) => t.s).join('') + run[run.length - 1].v : null].find((x) => x && V[x]);
      if (k) hit = { s: str, r: run.map((t) => t.r).join(''), m: V[k].m, n: j - i };
      else if (run.length === 1 && run[0].gr && G[run[0].gr]) hit = { s: str, r: run[0].r, m: G[run[0].gr].m, n: 1 };
      else if (PART[str]) hit = { s: str, r: str, m: PART[str], n: j - i };
    }
    if (!hit) {
      // Không tra được: gom các mảnh liền nhau cùng loại (chữ Hán / kana) thành một phần chưa có nghĩa
      let j = i + 1;
      while (j < sel.length && KJ.test(sel[j].s) === KJ.test(sel[i].s) && !V[sel[j].s] && !PART[sel[j].s]) j++;
      const run = sel.slice(i, j);
      hit = { s: run.map((t) => t.s).join(''), r: run.map((t) => t.r).join(''), m: '', n: j - i };
    }
    parts.push(hit); i += hit.n;
  }
  const known = parts.filter((x) => x.m);
  if (known.length === 1 && parts.length === 1) return { text, reading, meaning: known[0].m, full: s.t };
  const meaning = known.length ? parts.map((x) => (x.m ? `${x.s}: ${x.m}` : `${x.s} (${x.r})`)).join(' · ') : 'Chưa có nghĩa riêng cho đoạn này.';
  return { text, reading, meaning, parts: parts.length > 1 ? parts : null, full: s.t || null };
}

export function findRange(p, str) {
  const txt = p.toks.map((t) => t.s).join('');
  const at = txt.indexOf(str);
  if (at < 0) return null;
  let pos = 0, a = -1, b = -1;
  for (const t of p.toks) {
    const e = pos + t.s.length;
    if (a < 0 && e > at) a = t.g;
    if (e >= at + str.length) { b = t.g; break; }
    pos = e;
  }
  return [a, b];
}

// Câu trong bài có chứa mẫu ngữ pháp
export function grammarSentence(id) {
  for (const p of PASSAGES) {
    const t = p.toks.find((x) => x.gr === id);
    if (t) { const s = p.sents[t.si]; return { p, toks: p.toks.slice(s.start, s.end) }; }
  }
  return null;
}

export const norm = (s) => String(s || '').toLowerCase().normalize('NFC');
