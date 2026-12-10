# Làm phụ đề cho video từ link trong nguon/ (YouTube, TikTok, Facebook...)
# Mỗi link: lấy phụ đề tiếng Nhật có sẵn, không có thì tải tiếng và chép lời bằng Whisper,
# tách từ bằng fugashi để có cách đọc, rồi ghi src/data/video/<tên file nguồn>.json.
# Video không phải YouTube thì tải bản 480p vào thư mục media (nhánh am-thanh) để web phát được.
# Nghĩa tiếng Việt (trường t của từng câu) để trống, scripts/dich.py (Gemini) điền vào.
import json, os, re, subprocess, sys, glob, time
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from bao import bao
DANG = {'id': '', 'dur': 0}  # video đang chép lời, để báo % về tab Quét

NGUON, OUT, MEDIA = sys.argv[1], sys.argv[2], sys.argv[3]
MODEL = os.environ.get('MO_HINH', 'small')
TOI_DA = int(os.environ.get('TOI_DA_GIAY', '1200'))  # video dài hơn 20 phút thì bỏ qua
TMP = os.environ.get('RUNNER_TEMP', '/tmp')
HET = time.time() + int(os.environ.get('GIOI_HAN_GIAY', '100000'))  # hết giờ thì để lần chạy sau làm tiếp

def run(*a):
    return subprocess.run(a, capture_output=True, text=True)

def links():
    for f in sorted(glob.glob(os.path.join(NGUON, '*.md'))):
        name = os.path.basename(f)[:-3]
        if name.startswith('_'): continue
        lines = open(f, encoding='utf-8').read().strip().split('\n')
        url = lines[0].strip()
        if re.match(r'https?://', url): yield name, url, '\n'.join(lines[1:]).strip()

# ---------- Phụ đề ----------
def vtt_segs(path):
    segs, cur = [], None
    ts = lambda x: sum(float(p) * 60 ** i for i, p in enumerate(reversed(x.replace(',', '.').split(':'))))
    for line in open(path, encoding='utf-8').read().split('\n'):
        m = re.match(r'([\d:.,]+)\s+-->\s+([\d:.,]+)', line)
        if m: cur = {'s': ts(m[1]), 'e': ts(m[2]), 'x': ''}; segs.append(cur); continue
        if cur is not None and line.strip() and not line.startswith(('WEBVTT', 'NOTE')):
            cur['x'] += re.sub(r'<[^>]+>', '', line.strip())
    return [s for s in segs if s['x']]

_wm = None
def whisper(audio):
    global _wm
    from faster_whisper import WhisperModel
    _wm = _wm or WhisperModel(MODEL, device='cpu', compute_type='int8')
    import numpy as np
    raw = subprocess.run(['ffmpeg', '-loglevel', 'error', '-i', audio, '-f', 'f32le', '-ac', '1', '-ar', '16000', '-'], capture_output=True).stdout
    segs, _ = _wm.transcribe(np.frombuffer(raw, np.float32), language='ja', vad_filter=True, beam_size=5, word_timestamps=True)
    # Chia câu ngắn: ngắt sau đuôi câu (ます, です, た...) khi đã đủ 12 chữ, hoặc khi dài quá 32 chữ
    out, cur = [], None
    for g in segs:
        if DANG['dur']: bao(DANG['id'], 'chep', 30 + 45 * min(1, g.end / DANG['dur']), f'GitHub đang chép lời: giây {int(g.end)} / {int(DANG["dur"])}')
        for w in g.words or []:
            t = w.word.strip()
            if not t: continue
            if cur is None: cur = {'s': w.start, 'e': w.end, 'x': ''}
            cur['x'] += t; cur['e'] = w.end
            if len(cur['x']) >= 32 or len(cur['x']) >= 12 and re.search(r'(ます|です|ました|でした|ません|ください|ね|よ|か|[。！？!?])$', cur['x']):
                out.append(cur); cur = None
        if cur and g.words and len(cur['x']) >= 8: out.append(cur); cur = None
    if cur: out.append(cur)
    return [{'s': round(x['s'], 2), 'e': round(x['e'], 2), 'x': x['x']} for x in out]

# ---------- Tách từ, cách đọc ----------
_tg = None
KANJI = re.compile(r'[一-鿿々〆ヶ]')
hira = lambda s: ''.join(chr(ord(c) - 0x60) if 'ァ' <= c <= 'ヶ' else c for c in s)
DINH = ('助詞', '助動詞', '接尾辞')  # gắn vào cụm phía trước

def markup(text):
    global _tg
    import fugashi
    _tg = _tg or fugashi.Tagger()
    chunks, prev = [], ''
    for w in _tg(text):
        f, s = w.feature, w.surface
        pos = f.pos1 or ''
        if KANJI.search(s):
            r = hira(f.kana or f.pron or s) if (f.kana or f.pron) else s
            base = f.orthBase or s
            tok = f'[{s}:{r}]' if base == s else f'[{s}:{r}:{base}]'
        else:
            tok = s
        sym = pos == '補助記号' or re.fullmatch(r'[、。！？!?「」『』…・\s]+', s)
        so = f.pos2 == '数詞' or re.fullmatch(r'[\d０-９.,]+', s)
        noi = chunks and (pos in DINH or sym or (pos == '動詞' and f.pos2 == '非自立可能' and chunks[-1].endswith(']'))
                          or (so or pos == '名詞') and prev in ('so', 'noun', 'pre') or prev == 'so' and pos in ('名詞', '接尾辞')
                          or prev == 'pre')
        prev = 'so' if so else 'noun' if pos == '名詞' else 'pre' if pos == '接頭辞' else ''
        if noi:
            chunks[-1] += tok
        else:
            chunks.append(tok)
    return '/'.join(chunks)

def split_long(segs):
    # Câu Whisper trả về có khi rất dài: tách ở dấu 。！？ và chia thời gian theo số chữ
    out = []
    for g in segs:
        parts = [p for p in re.split(r'(?<=[。！？!?])', g['x']) if p.strip()]
        n, t = sum(len(p) for p in parts) or 1, g['s']
        for p in parts:
            d = (g['e'] - g['s']) * len(p) / n
            out.append({'s': round(t, 2), 'e': round(t + d, 2), 'x': p.strip()}); t += d
    return out

def lam_san(name, url, note, pre):
    # Máy Mac ở nhà đã tải sẵn video (scripts/may-nha.py) vào nhánh am-thanh: vid/<mã>.mp4, .info.json, .ja.vtt
    m = json.load(open(pre, encoding='utf-8'))
    base = {'id': name, 'url': url, 'note': note, 'title': m.get('title', ''), 'dur': m.get('dur', 0), 'kenh': m.get('kenh', ''), 'nen': m.get('nen', '')}
    DANG.update(id=name, dur=m.get('dur') or 0); bao(name, 'chep', 30, 'GitHub bắt đầu chép lời', True)
    mp4 = os.path.join(MEDIA, 'vid', name + '.mp4')
    base.update(src='youtube', yt=m['yt']) if m.get('yt') else base.update(src='file', file=f'am/vid/{name}.mp4')
    vtt = os.path.join(MEDIA, 'vid', name + '.ja.vtt')
    segs, cach = (vtt_segs(vtt), 'phụ đề gốc') if os.path.exists(vtt) else (whisper(mp4), 'whisper')
    if m.get('yt') and os.path.exists(mp4): os.remove(mp4)  # YouTube phát bằng khung nhúng, không cần giữ file
    segs = split_long(segs)
    bao(name, 'chep', 75, f'Đã chép {len(segs)} câu, chờ dịch', True)
    base.update(cach=cach, segs=[{'s': g['s'], 'e': g['e'], 'm': markup(g['x']), 't': ''} for g in segs])
    if not segs: base['loi'] = 'Video không có lời nói (chỉ có nhạc và chữ trên màn hình)'
    return base

def lam(name, url, note):
    pre = os.path.join(MEDIA, 'vid', name + '.info.json')
    if os.path.exists(pre): return lam_san(name, url, note, pre)
    r = run('yt-dlp', '-J', '--no-playlist', url)
    info = json.loads(r.stdout or '{}')
    if not info and 'not a bot' in r.stderr:
        return {'loi': 'YouTube không cho máy chủ GitHub tải video. Hãy quay màn hình video này trên điện thoại rồi dùng nút Chọn video trong máy.'}
    if not info: print(r.stderr[-800:]); return {'loi': 'Không mở được link: ' + (r.stderr.strip().split('\n') or [''])[-1][-200:]}
    dur = info.get('duration') or 0
    base = {'id': name, 'url': url, 'note': note, 'title': info.get('title') or '', 'dur': dur,
            'kenh': info.get('uploader') or info.get('channel') or '', 'nen': info.get('extractor_key', '')}
    if dur > TOI_DA: return {**base, 'loi': f'Video dài {int(dur // 60)} phút, quá giới hạn {TOI_DA // 60} phút'}
    yt = info.get('extractor_key') == 'Youtube'
    work = os.path.join(TMP, name); os.makedirs(work, exist_ok=True)
    segs, cach = None, 'whisper'
    subs = info.get('subtitles') or {}
    lang = next((k for k in subs if k == 'ja' or k.startswith('ja-')), None)
    if lang:
        run('yt-dlp', '--skip-download', '--write-subs', '--sub-langs', lang, '--sub-format', 'vtt', '-o', f'{work}/s', url)
        f = glob.glob(f'{work}/s*.vtt')
        if f: segs, cach = vtt_segs(f[0]), 'phụ đề gốc'
    if yt:
        base.update(src='youtube', yt=info['id'])
    else:
        os.makedirs(os.path.join(MEDIA, 'vid'), exist_ok=True)
        dst = os.path.join(MEDIA, 'vid', name + '.mp4')
        r = run('yt-dlp', '-f', 'b[height<=480][ext=mp4]/bv*[height<=480]+ba/b[height<=480]/b', '-S', 'vcodec:h264,res:480',
                '--merge-output-format', 'mp4', '-o', dst, url)
        if not os.path.exists(dst): return {**base, 'loi': 'Không tải được video: ' + r.stderr[-200:]}
        if os.path.getsize(dst) > 90e6: os.remove(dst); return {**base, 'loi': 'Video nặng quá 90MB'}
        base.update(src='file', file=f'am/vid/{name}.mp4')
    if segs is None:
        audio = f'{work}/a.m4a'
        if not yt: audio = os.path.join(MEDIA, 'vid', name + '.mp4')
        else: run('yt-dlp', '-f', 'ba', '-x', '--audio-format', 'm4a', '-o', audio, url)
        if not os.path.exists(audio): return {**base, 'loi': 'Không tải được tiếng của video'}
        segs = whisper(audio)
    segs = split_long(segs)
    base.update(cach=cach, segs=[{'s': g['s'], 'e': g['e'], 'm': markup(g['x']), 't': ''} for g in segs])
    return base

os.makedirs(OUT, exist_ok=True)
for name, url, note in links():
    path = os.path.join(OUT, name + '.json')
    if os.path.exists(path):
        old = json.load(open(path, encoding='utf-8'))
        if not old.get('loi') or old.get('url') == url and old.get('thu', 0) >= 3: continue
    if time.time() > HET: print('Hết giờ, lần sau làm tiếp'); break
    t0 = time.time()
    try: data = lam(name, url, note)
    except Exception as e: data = {'id': name, 'url': url, 'loi': str(e)[:300]}
    if data.get('loi') and os.path.exists(path): data['thu'] = json.load(open(path, encoding='utf-8')).get('thu', 0) + 1
    json.dump(data, open(path, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
    print(name, url, data.get('loi') or f"{len(data['segs'])} câu, {data['cach']}", f'{time.time() - t0:.0f}s', flush=True)
