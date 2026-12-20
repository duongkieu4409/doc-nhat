// Chữ tiếng Nhật dạng [漢字:よみ] → ruby (furigana). Dùng chung cho tab Câu thông dụng và BJT.
import { useStore } from '../store.jsx';
import { speak } from '../lib/speech.js';

const FURI = /\[([^:\]]+):([^\]]+)\]/g;
export const tran = (j = '') => j.replace(FURI, '$1');

export function F({ j = '' }) {
  const out = []; let i = 0, m; const re = new RegExp(FURI.source, 'g');
  while ((m = re.exec(j))) { if (m.index > i) out.push(j.slice(i, m.index)); out.push(<ruby key={m.index}>{m[1]}<rt>{m[2]}</rt></ruby>); i = m.index + m[0].length; }
  out.push(j.slice(i));
  return <span lang="ja">{out}</span>;
}
export const Tu = ({ x }) => <ruby lang="ja">{x.w}<rt>{x.r && x.r !== x.w ? x.r : ''}</rt></ruby>;

// Đọc to theo giọng và tốc độ người dùng chọn trong Cài đặt; cham: đọc chậm hơn, lan: số lần đọc lặp
export function useDoc() {
  const { S } = useStore();
  const st = S.settings || {};
  return function doc(j, cham, lan = 1) {
    speak(tran(j).replace(/\n/g, ''), { rate: (st.ttsRate ?? 1) * (cham ? 0.75 : 1), volume: st.ttsVol ?? 1, voice: st.ttsVoice, onend: lan > 1 ? () => doc(j, cham, lan - 1) : undefined });
  };
}
