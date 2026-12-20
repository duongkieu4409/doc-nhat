// Tách câu [漢字:よみ] thành các vế để luyện shadowing (dùng chung cho web và scripts/ds-am.mjs).
// Vế quá ngắn (dưới 7 chữ) ghép vào vế sau.
const dai = (j) => j.replace(/\[([^:\]]+):[^\]]+\]/g, '$1').length;
export function tachVe(j = '') {
  const out = [];
  for (const x of j.split('、').map((p, i, a) => (i < a.length - 1 ? p + '、' : p)).filter(Boolean)) {
    if (out.length && dai(out[out.length - 1]) < 7) out[out.length - 1] += x; else out.push(x);
  }
  return out;
}
