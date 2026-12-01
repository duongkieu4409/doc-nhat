// Chép lời video trong máy ngay trên trình duyệt: Whisper (transformers.js) nghe tiếng,
// kuromoji tách từ để có furigana. Cả hai tải từ jsDelivr lần đầu, sau đó trình duyệt giữ lại.
const TF = 'https://cdn.jsdelivr.net/npm/@huggingface/transformers@4.3.2';
const KURO = 'https://cdn.jsdelivr.net/npm/kuromoji@0.1.2/';
export const MODELS = {
  nhanh: { id: 'onnx-community/whisper-base', mb: 80, name: 'Nhanh', note: 'tải khoảng 80MB, sai nhiều hơn' },
  ky: { id: 'onnx-community/whisper-small', mb: 250, name: 'Kỹ', note: 'tải khoảng 250MB, đúng hơn, chậm hơn' },
};

// Tiếng của video thành mảng số ở 16kHz, đúng dạng Whisper cần
async function audioOf(file) {
  const Ctx = window.AudioContext || window.webkitAudioContext;
  const ctx = new Ctx({ sampleRate: 16000 });
  try {
    const buf = await ctx.decodeAudioData(await file.arrayBuffer());
    if (buf.numberOfChannels === 1) return buf.getChannelData(0);
    const a = buf.getChannelData(0), b = buf.getChannelData(1), out = new Float32Array(a.length);
    for (let i = 0; i < a.length; i++) out[i] = (a[i] + b[i]) / 2;
    return out;
  } finally { ctx.close?.(); }
}

let tok = null;
function tokenizer() {
  if (tok) return tok;
  tok = new Promise((ok, no) => {
    const go = () => window.kuromoji.builder({ dicPath: KURO + 'dict/' }).build((e, t) => (e ? no(e) : ok(t)));
    if (window.kuromoji) return go();
    const s = document.createElement('script');
    s.src = KURO + 'build/kuromoji.js'; s.onload = go; s.onerror = () => no(new Error('Không tải được bộ tách từ'));
    document.head.appendChild(s);
  });
  tok.catch(() => { tok = null; });
  return tok;
}

const KANJI = /[一-鿿々〆ヶ]/;
const hira = (s) => s.replace(/[ァ-ヶ]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0x60));
const DINH = ['助詞', '助動詞'];

// Câu thành cú pháp [chữ:cách đọc:từ gốc] chia cụm bằng /, giống phụ đề làm trên GitHub
export function markup(t, text) {
  const chunks = [];
  let prev = '';
  for (const w of t.tokenize(text)) {
    const s = w.surface_form, pos = w.pos, d1 = w.pos_detail_1;
    let piece = s;
    if (KANJI.test(s) && w.reading && w.reading !== '*') {
      const base = w.basic_form && w.basic_form !== '*' ? w.basic_form : s;
      piece = base === s ? `[${s}:${hira(w.reading)}]` : `[${s}:${hira(w.reading)}:${base}]`;
    }
    const sym = pos === '記号' || /^[、。！？!?「」『』…・\s]+$/.test(s);
    const so = d1 === '数' || /^[\d０-９.,]+$/.test(s);
    const noi = chunks.length && (DINH.includes(pos) || sym || d1 === '接尾' || (pos === '動詞' && d1 === '非自立')
      || ((so || pos === '名詞') && ['so', 'noun', 'pre'].includes(prev)) || prev === 'pre');
    prev = so ? 'so' : pos === '名詞' ? 'noun' : pos === '接頭詞' ? 'pre' : '';
    if (noi) chunks[chunks.length - 1] += piece; else chunks.push(piece);
  }
  return chunks.join('/');
}

// onStep(chữ báo, phần trăm hoặc null)
export async function chepLoi(file, kind, onStep) {
  onStep('Đang tách tiếng khỏi video…', null);
  const audio = await audioOf(file);
  onStep('Đang tải bộ tách từ…', null);
  const t = await tokenizer();
  onStep(`Đang tải bộ nghe (${MODELS[kind].mb}MB, chỉ tải lần đầu)…`, 0);
  const { pipeline } = await import(/* @vite-ignore */ TF);
  const files = {};
  const asr = await pipeline('automatic-speech-recognition', MODELS[kind].id, {
    dtype: { encoder_model: 'q8', decoder_model_merged: 'q8' },
    device: navigator.gpu ? 'webgpu' : 'wasm',
    progress_callback: (p) => {
      if (p.status !== 'progress' || !p.total) return;
      files[p.file] = [p.loaded, p.total];
      const v = Object.values(files), l = v.reduce((a, x) => a + x[0], 0), tt = v.reduce((a, x) => a + x[1], 0);
      onStep(`Đang tải bộ nghe (${MODELS[kind].mb}MB, chỉ tải lần đầu)…`, Math.round((l / tt) * 100));
    },
  });
  const dur = audio.length / 16000;
  onStep(`Đang nghe và chép lời ${Math.round(dur)} giây tiếng…`, null);
  const res = await asr(audio, { language: 'japanese', task: 'transcribe', return_timestamps: true, chunk_length_s: 30, stride_length_s: 5 });
  const segs = [];
  for (const c of res.chunks || [{ timestamp: [0, dur], text: res.text }]) {
    const x = (c.text || '').replace(/\s+/g, '');
    if (!x) continue;
    const [s, e] = c.timestamp;
    segs.push({ s: +(s || 0).toFixed(2), e: +(e ?? dur).toFixed(2), m: markup(t, x), t: '' });
  }
  return segs;
}
