// Đổi số viết bằng chữ Hán sang chữ số khi đi với đơn vị đếm: 三百円 thành 300円, 三十八度 thành 38度
// Giữ nguyên những từ mà chữ số là một phần của nghĩa: 一番, 一緒, 一人暮らし, 一時的, 十分 (đủ), 第三者...
const NUM = '〇一二三四五六七八九十百千万';
const DIG = { '〇': 0, 一: 1, 二: 2, 三: 3, 四: 4, 五: 5, 六: 6, 七: 7, 八: 8, 九: 9 };
const UNIT = ['万円', '時間', '番線', '番目', '回目', '年間', '年目', '日間', '日目', '週間', '種類', '連休', 'か月', 'ヶ月', 'カ月', 'か所',
  '円', '時', '分', '秒', '歳', '才', '年', '月', '日', '人', '階', '枚', '回', '割', '度', '件', '冊', '社', '番', '代', '泊', '台', '組', '万'];
// Sau đơn vị chỉ được là hết chữ, kana, dấu câu, hoặc các chữ này
const AFTER = ['以内', '以上', '以下', '前', '後', '間', '目', '分', '半', '中', '頃', '過ぎ', '札', 'ぶり', 'おき', '弱', '強', '近く', '台'];
const BEFORE = '第約毎全計各';
const isKanji = (c) => !!c && /[一-鿿々]/.test(c);

function value(run) {
  if (!/[十百千万]/.test(run)) return Number([...run].map((c) => DIG[c]).join(''));
  let total = 0, sec = 0, cur = 0;
  for (const c of run) {
    if (c in DIG) cur = DIG[c];
    else if (c === '十' || c === '百' || c === '千') { sec += (cur || 1) * { 十: 10, 百: 100, 千: 1000 }[c]; cur = 0; }
    else if (c === '万') { total += (sec + cur || 1) * 10000; sec = 0; cur = 0; }
  }
  return total + sec + cur;
}
const fmt = (v) => (v >= 10000 ? `${Math.floor(v / 10000)}万${v % 10000 || ''}` : String(v));

export function kanjiSo(s, reading = '') {
  if (!s || s.includes('、') || s.includes('分の')) return s;
  if (s === '十分' && /じゅうぶん/.test(reading)) return s;
  let out = '', i = 0;
  while (i < s.length) {
    if (!NUM.includes(s[i]) || (s[i] === '万' && !NUM.slice(0, 13).includes(s[i + 1] || ''))) { out += s[i]; i++; continue; }
    let j = i;
    while (j < s.length && NUM.includes(s[j])) j++;
    let run = s.slice(i, j);
    // 万 đứng cuối thuộc về đơn vị (三万円), để phần đơn vị tự xử lý
    let rest = s.slice(j);
    if (run.endsWith('万') && run.length > 1 && rest.startsWith('円')) { run = run.slice(0, -1); rest = '万' + rest; j--; }
    const prev = s[i - 1];
    const unit = UNIT.find((u) => rest.startsWith(u));
    const after = unit ? rest.slice(unit.length) : '';
    const okPrev = !isKanji(prev) || BEFORE.includes(prev);
    const okAfter = unit && (!after || !isKanji(after[0]) || AFTER.some((a) => after.startsWith(a)));
    const v = value(run);
    let ok = okPrev && okAfter && Number.isFinite(v) && !(run[0] === '万');
    if (ok && unit === '時' && !(after === '' || /^(半|頃|過ぎ|前|後|に|から|まで|ごろ)/.test(after) || !isKanji(after[0]))) ok = false;
    if (ok && unit === '時' && v === 1 && after === '' && s === run + unit) ok = /いちじ/.test(reading) ? false : ok; // 一時: "tạm thời" hay "1 giờ", giữ nguyên
    if (ok && unit === '回' && after.startsWith('り')) ok = false; // 一回り
    if (ok && unit === '度' && v < 10) ok = false; // 一度, 二度: lần
    if (ok && unit === '人' && v < 3) ok = false; // 一人, 二人
    if (ok && unit === '番' && v === 1) ok = false; // 一番
    if (ok && unit === '日' && v === 1 && after === '中') ok = false; // 一日中
    out += ok ? fmt(v) : run;
    i = j;
  }
  return out;
}
