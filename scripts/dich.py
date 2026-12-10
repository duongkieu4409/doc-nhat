# Dịch phụ đề video bằng Gemini: điền t (nghĩa câu), c (nghĩa từng cụm), vt (tên tiếng Việt),
# lv (cấp độ đoán) và vocab cho các file src/data/video/*.json còn thiếu nghĩa.
# Cần biến môi trường GEMINI_API_KEY. Không có khoá thì bỏ qua, không báo lỗi.
import urllib.error, json, os, re, sys, glob, time, urllib.request
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from bao import bao

OUT = sys.argv[1] if len(sys.argv) > 1 else 'src/data/video'
KEY = os.environ.get('GEMINI_API_KEY', '')
# Gói miễn phí: mỗi mẫu có hạn mức riêng mỗi ngày (khoảng 20 lượt). Hết lượt mẫu này thì chuyển mẫu sau;
# hết cả thì dừng, video còn lại dịch nốt ở lần chạy sau (quy trình chạy lại mỗi 6 giờ).
MODELS = [os.environ.get('GEMINI_MODEL', 'gemini-3.8-flash'), 'gemini-3.5-flash-lite', 'gemini-3.1-flash-lite']
LO = 60  # số câu mỗi lần gọi

class HetLuot(Exception): pass

def goi(prompt):
    # Mẫu đang bận (503) thì thử mẫu dự phòng cho lần gọi này; hết lượt ngày thì bỏ hẳn mẫu đó
    i = 0
    while i < len(MODELS):
        try:
            r = goi1(prompt, MODELS[i])
            if r is not None: return r
            print('Mẫu', MODELS[i], 'đang bận, thử mẫu khác', flush=True); i += 1
        except HetLuot:
            print('Hết lượt miễn phí hôm nay của', MODELS.pop(i), flush=True)
    if not MODELS: raise HetLuot()
    return None

def goi1(prompt, MODEL):
    url = f'https://generativelanguage.googleapis.com/v1beta/models/{MODEL}:generateContent'
    body = json.dumps({'contents': [{'parts': [{'text': prompt}]}],
                       'generationConfig': {'responseMimeType': 'application/json', 'temperature': 0.2}}).encode()
    for thu in range(3):
        try:
            req = urllib.request.Request(url, body, {'Content-Type': 'application/json', 'x-goog-api-key': KEY})
            r = json.load(urllib.request.urlopen(req, timeout=180))
            return json.loads(r['candidates'][0]['content']['parts'][0]['text'])
        except urllib.error.HTTPError as e:
            m = e.read().decode('utf-8', 'ignore')
            if e.code == 429 and 'per day' in m.lower() or e.code == 404: raise HetLuot()
            print('Gemini lỗi, thử lại:', e.code, m[:200], flush=True); time.sleep(10 * (thu + 1))
        except Exception as e:
            print('Gemini lỗi, thử lại:', str(e)[:200], flush=True); time.sleep(10 * (thu + 1))
    return None

chu = lambda m: re.sub(r'\[([^:\]]+):[^\]]*\]', r'\1', m).replace('/', '')
goc = lambda m: [x[1] or x[0] for x in re.findall(r'\[([^:\]]+):[^:\]]*(?::([^\]]+))?\]', m)]

LUAT = '''Bạn dịch phụ đề tiếng Nhật sang tiếng Việt cho người Việt học tiếng Nhật.
Mỗi câu có "i", "jp" (câu tiếng Nhật) và "cum" (các cụm của câu, theo thứ tự).
Trả về JSON {"cau":[{"i":số,"t":"nghĩa cả câu","c":["nghĩa cụm 1","nghĩa cụm 2",...]}]}.
- "t": tiếng Việt tự nhiên, đọc cả câu trước và sau để hiểu đúng. Câu bị cắt giữa chừng thì dịch phần có.
- "c": đúng bằng số cụm trong "cum", mỗi phần tử là nghĩa của cụm đó trong câu này, ngắn gọn.
- Không dùng gạch ngang dài, không thêm chú thích.'''

def dich_file(f):
    d = json.load(open(f, encoding='utf-8'))
    segs = d.get('segs') or []
    can = [i for i, g in enumerate(segs) if not g.get('t') or len(g.get('c') or []) != len(g['m'].split('/'))]
    if not can and d.get('vocab') and d.get('vt'): return False
    print(f, len(can), 'câu cần dịch', flush=True)
    vid = os.path.basename(f)[:-5]
    bao(vid, 'dich', 75, f'Gemini đang dịch: 0 / {len(can)} câu', True)
    for k in range(0, len(can), LO):
        if k: bao(vid, 'dich', 75 + 20 * k / len(can), f'Gemini đang dịch: {k} / {len(can)} câu', True)
        lo = can[k:k + LO]
        ds = [{'i': i, 'jp': chu(segs[i]['m']), 'cum': [chu(x) for x in segs[i]['m'].split('/')]} for i in lo]
        canh = ' '.join(chu(segs[j]['m']) for j in range(max(0, lo[0] - 3), lo[0]))
        r = goi(f'{LUAT}\nTên video: {d.get("title", "")}\nCâu ngay trước đoạn này (chỉ để hiểu): {canh}\n\n{json.dumps(ds, ensure_ascii=False)}')
        if not r: continue
        if isinstance(r, list): r = {'cau': r}  # mẫu dự phòng đôi khi trả thẳng danh sách
        for x in r.get('cau', []):
            if not isinstance(x, dict): continue
            i = x.get('i')
            if i not in lo: continue
            n = len(segs[i]['m'].split('/'))
            c = [str(y) for y in (x.get('c') or [])][:n]
            segs[i]['t'] = str(x.get('t') or '').strip()
            segs[i]['c'] = c + [''] * (n - len(c))
    if not d.get('vocab') or not d.get('vt'):
        tu = sorted({w for g in segs for w in goc(g['m'])} | {w for g in segs for w in re.findall(r'[ァ-ヶー]{2,}', chu(g['m']))})
        r = goi('''Video tiếng Nhật tên: %s
Câu đầu: %s
Danh sách từ: %s
Trả về JSON {"vt":"tên video dịch sang tiếng Việt, ngắn","lv":"cấp JLPT đoán theo độ khó: N5, N4, N3, N2 hoặc N1","vocab":{"từ":["cách đọc hiragana","HÁN VIỆT viết hoa (katakana thì để trống)","nghĩa tiếng Việt ngắn"]}}
vocab có đủ mọi từ trong danh sách.''' % (d.get('title', ''), ' '.join(chu(g['m']) for g in segs[:5]), '、'.join(tu)))
        if isinstance(r, list): r = r[0] if r and isinstance(r[0], dict) else None
        if r:
            d['vt'] = r.get('vt') or d.get('vt', '')
            d['lv'] = r.get('lv') or d.get('lv', '')
            vc = r.get('vocab') or {}
            if isinstance(vc, list):  # mẫu dự phòng đôi khi trả danh sách [{"từ":..,"đọc":..}] thay cho đối tượng
                vc = {str(list(x.values())[0]): list(x.values())[1:4] for x in vc if isinstance(x, dict) and len(x) >= 4}
            vc = {k: (list(v.values()) if isinstance(v, dict) else v) for k, v in vc.items()}
            d['vocab'] = {k: [str(y) for y in v[:3]] for k, v in vc.items() if isinstance(v, list) and len(v) >= 3} or d.get('vocab') or {}
    json.dump(d, open(f, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
    xong = all(g.get('t') for g in segs) and d.get('vt')
    bao(vid, 'xong' if xong else 'dich', 100 if xong else 95, 'Xong, tải lại trang là có bài' if xong else 'Còn câu chưa dịch, dịch tiếp ở lượt sau', True)
    return True

if not KEY: print('Chưa có GEMINI_API_KEY, bỏ qua bước dịch'); sys.exit(0)
# Phụ đề video trong máy người dùng gửi lên (video-may/<mã>.json): tạo file video tương ứng để dịch
for f in sorted(glob.glob('video-may/*.json')):
    dst = os.path.join(OUT, os.path.basename(f))
    if os.path.exists(dst): continue
    v = json.load(open(f, encoding='utf-8'))
    json.dump({'id': v['id'], 'title': v.get('name', ''), 'dur': v.get('dur', 0), 'src': 'local', 'cach': 'whisper',
               'segs': [{'s': g['s'], 'e': g['e'], 'm': g['m'], 't': ''} for g in v.get('segs', [])]},
              open(dst, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
for f in sorted(glob.glob(os.path.join(OUT, '*.json'))):
    if json.load(open(f, encoding='utf-8')).get('loi'): continue
    try: dich_file(f)
    except HetLuot:
        bao(os.path.basename(f)[:-5], 'dich', 75, 'Hết lượt Gemini miễn phí hôm nay, tự dịch tiếp ở lượt sau (mỗi 6 giờ)', True)
        print('Hết lượt Gemini miễn phí hôm nay, các video còn lại dịch ở lần chạy sau'); break
