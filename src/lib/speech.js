// Đọc to bằng giọng tiếng Nhật có sẵn trong máy (Web Speech API), miễn phí
export const canSpeak = typeof window !== 'undefined' && 'speechSynthesis' in window;

let voices = [];
function loadVoices() { voices = canSpeak ? speechSynthesis.getVoices() : []; }
if (canSpeak) { loadVoices(); speechSynthesis.addEventListener?.('voiceschanged', loadVoices); }

export function jaVoices() {
  if (!voices.length) loadVoices();
  return voices.filter((v) => /^ja/i.test(v.lang));
}

let current = null; // giữ tham chiếu để trình duyệt không bỏ sự kiện kết thúc
export function speak(text, { rate = 0.9, volume = 1, voice, onend } = {}) {
  if (!canSpeak) return;
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = 'ja-JP';
  const vs = jaVoices();
  u.voice = vs.find((v) => v.voiceURI === voice) || vs[0] || null;
  u.rate = rate;
  u.volume = volume;
  u.onend = () => { if (current === u) { current = null; onend?.(); } };
  current = u;
  speechSynthesis.speak(u);
}

export function stopSpeak() {
  current = null;
  if (canSpeak) speechSynthesis.cancel();
}
