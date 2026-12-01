// Đọc to: ưu tiên file âm thanh làm sẵn (giọng Nanami, Keita của Microsoft Edge),
// thiếu file thì dùng giọng tiếng Nhật có sẵn trong máy (Web Speech API)
import { amKey } from './amkey.js';

export const canSpeak = typeof window !== 'undefined' && ('Audio' in window || 'speechSynthesis' in window);
const hasSynth = typeof window !== 'undefined' && 'speechSynthesis' in window;

// Các giọng hiện trong Cài đặt. rate là tốc độ gốc nhân thêm vào tốc độ người dùng chọn
export const VOICES = [
  { id: 'nanami', name: 'Nanami', note: 'Nữ', dir: 'nanami', rate: 1 },
  { id: 'nanami-cham', name: 'Nanami chậm', note: 'Nữ, đọc chậm hơn', dir: 'nanami', rate: 0.85 },
  { id: 'keita', name: 'Keita', note: 'Nam', dir: 'keita', rate: 1 },
  { id: 'may', name: 'Giọng của máy', note: 'Mỗi máy một kiểu' },
];
export const DEFAULT_VOICE = 'nanami';
export const voiceOf = (id) => VOICES.find((v) => v.id === (id || DEFAULT_VOICE)) || VOICES[0];

let voices = [];
function loadVoices() { voices = hasSynth ? speechSynthesis.getVoices() : []; }
if (hasSynth) { loadVoices(); speechSynthesis.addEventListener?.('voiceschanged', loadVoices); }
function jaVoices() {
  if (!voices.length) loadVoices();
  return voices.filter((v) => /^ja/i.test(v.lang));
}

// Một thẻ audio dùng chung: iPhone chỉ cho phát tiếp liên tục khi dùng lại cùng một thẻ
let audio = null;
let token = 0; // tăng mỗi lần đọc mới, để lần đọc cũ bị dừng không gọi onend

function speakDevice(text, rate, volume, my, onend) {
  if (!hasSynth) { onend?.(); return; }
  const u = new SpeechSynthesisUtterance(text);
  u.lang = 'ja-JP';
  u.voice = jaVoices()[0] || null;
  u.rate = rate;
  u.volume = volume;
  u.onend = () => { if (my === token) onend?.(); };
  speechSynthesis.speak(u);
}

export function speak(text, { rate = 1, volume = 1, voice, onend } = {}) {
  if (!canSpeak) return;
  stopSpeak();
  const my = ++token;
  const t = String(text).trim();
  const v = voiceOf(voice);
  if (!v.dir || typeof Audio === 'undefined') { speakDevice(t, rate, volume, my, onend); return; }
  if (!audio) audio = new Audio();
  audio.onended = () => { if (my === token) onend?.(); };
  // Không có file (câu bôi đen lẻ, bài mới chưa tạo âm): đọc bằng giọng máy
  audio.onerror = () => { if (my === token) speakDevice(t, rate, volume, my, onend); };
  audio.src = `am/${v.dir}/${amKey(t)}.mp3`;
  audio.playbackRate = rate * v.rate;
  audio.defaultPlaybackRate = rate * v.rate;
  audio.preservesPitch = true;
  audio.volume = volume;
  audio.play().catch(() => {});
}

export function stopSpeak() {
  token++;
  if (audio) { audio.pause(); audio.onended = null; audio.onerror = null; }
  if (hasSynth) speechSynthesis.cancel();
}
