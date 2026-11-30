import { useEffect, useRef, useState } from 'react';
import { useStore } from '../store.jsx';
import { useActions } from '../actions.js';
import { canSpeak, jaVoices, speak, stopSpeak } from '../lib/speech.js';

const sentText = (p, si) => p.toks.slice(p.sents[si].start, p.sents[si].end).map((t) => t.s).join('');

// Thanh nghe bài: phát từng câu, tô câu đang đọc, chỉnh tốc độ và âm lượng
export default function ReadAloud({ p, onSentence }) {
  const { S } = useStore();
  const A = useActions();
  const rate = S.settings?.ttsRate ?? 0.9;
  const volume = S.settings?.ttsVol ?? 1;
  const voice = S.settings?.ttsVoice || '';
  const [si, setSi] = useState(null); // câu đang đọc
  const [open, setOpen] = useState(false);
  const [voices, setVoices] = useState(() => jaVoices());
  const opts = useRef({ rate, volume, voice });
  opts.current = { rate, volume, voice };

  useEffect(() => {
    if (!canSpeak) return undefined;
    const on = () => setVoices(jaVoices());
    speechSynthesis.addEventListener?.('voiceschanged', on);
    return () => { speechSynthesis.removeEventListener?.('voiceschanged', on); stopSpeak(); };
  }, []);
  useEffect(() => { onSentence(si); }, [si, onSentence]);

  const playFrom = (i) => {
    if (i >= p.sents.length) { setSi(null); return; }
    setSi(i);
    speak(sentText(p, i), { ...opts.current, onend: () => playFrom(i + 1) });
  };
  const stop = () => { stopSpeak(); setSi(null); };
  // Đổi tốc độ, âm lượng hay giọng khi đang đọc: đọc lại câu hiện tại với cài đặt mới
  const change = (k, v) => A.setSetting(k, v);
  const restart = () => { if (si != null) setTimeout(() => playFrom(si), 0); };
  const commit = { onPointerUp: restart, onKeyUp: restart };

  if (!canSpeak) return <p className="note">Trình duyệt này chưa hỗ trợ đọc to.</p>;
  const playing = si != null;
  return (
    <section className={'aloud' + (playing ? ' is-on' : '')} aria-label="Nghe bài">
      <div className="aloud-row">
        <button className="btn accent" onClick={() => { if (playing) stop(); else { setOpen(false); playFrom(0); } }}>
          <svg viewBox="0 0 24 24" aria-hidden="true">{playing ? <rect x="7" y="7" width="10" height="10" rx="1.5" /> : <path d="M8 5.5v13l11-6.5z" />}</svg>
          {playing ? 'Dừng đọc' : 'Nghe cả bài'}
        </button>
        {playing && <span className="muted aloud-pos">Câu {si + 1}/{p.sents.length}</span>}
        <button className="btn soft aloud-set" aria-expanded={open} onClick={() => setOpen(!open)}>
          Tốc độ {rate.toFixed(1)}× · Âm lượng {Math.round(volume * 100)}%
        </button>
      </div>
      {open && (
        <div className="aloud-panel">
          <label className="rng">
            <span>Tốc độ <b>{rate.toFixed(1)}×</b></span>
            <input type="range" min="0.5" max="1.5" step="0.1" value={rate} onChange={(e) => change('ttsRate', +e.target.value)} {...commit} />
            <span className="rng-ends"><i>Chậm</i><i>Nhanh</i></span>
          </label>
          <label className="rng">
            <span>Âm lượng <b>{Math.round(volume * 100)}%</b></span>
            <input type="range" min="0" max="1" step="0.05" value={volume} onChange={(e) => change('ttsVol', +e.target.value)} {...commit} />
            <span className="rng-ends"><i>Nhỏ</i><i>To</i></span>
          </label>
          {voices.length > 1 && (
            <label className="rng">
              <span>Giọng đọc</span>
              <select value={voice} onChange={(e) => { change('ttsVoice', e.target.value); restart(); }}>
                <option value="">Mặc định</option>
                {voices.map((v) => <option key={v.voiceURI} value={v.voiceURI}>{v.name}</option>)}
              </select>
            </label>
          )}
          {!voices.length && <p className="note" style={{ margin: 0 }}>Máy chưa có giọng tiếng Nhật. Trên iPhone vào Cài đặt, Trợ năng, Nội dung được đọc, Giọng nói để tải giọng tiếng Nhật.</p>}
          <p className="note" style={{ margin: 0 }}>Âm lượng ở đây là mức so với âm lượng của máy. Bôi đen một đoạn rồi bấm Nghe để nghe riêng đoạn đó.</p>
        </div>
      )}
    </section>
  );
}

// Nút nghe nhỏ dùng trong bảng tra từ và đoạn bôi đen
export function SpeakBtn({ text }) {
  const { S } = useStore();
  if (!canSpeak) return null;
  const st = S.settings || {};
  return (
    <button className="btn soft" onClick={() => speak(text, { rate: st.ttsRate ?? 0.9, volume: st.ttsVol ?? 1, voice: st.ttsVoice })}>
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z" /><path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11" /></svg>
      Nghe
    </button>
  );
}
