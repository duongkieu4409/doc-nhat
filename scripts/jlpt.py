# Bổ sung dữ liệu cho tab Từ vựng PDF bằng Gemini (gói miễn phí):
#  1. Dịch nghĩa tiếng Việt và âm Hán Việt cho từ JLPT N1, N2 còn thiếu (src/data/jlpt/n1.json, n2.json).
#     Mỗi mục: [từ, cách đọc ('' nếu giống từ), Hán Việt, nghĩa tiếng Việt, nghĩa tiếng Anh gốc].
#  2. Viết câu ví dụ kaiwa và cụm hay đi kèm cho từng nghĩa (src/data/jlpt/vd.json), theo thứ tự bài học,
#     viết trước các bài sắp học.
# Mỗi lần chạy chỉ gọi tối đa GIOI_HAN lượt để chừa lượt cho việc dịch video.
import json, os, re, sys, time, urllib.error, urllib.request

KEY = os.environ.get('GEMINI_API_KEY', '')
GIOI_HAN = int(os.environ.get('GIOI_HAN', '12'))
MODELS = [os.environ.get('GEMINI_MODEL', 'gemini-3.8-flash'), 'gemini-3.5-flash-lite', 'gemini-3.1-flash-lite']
D = 'src/data/jlpt'
BAI = 26  # số từ mỗi bài
LO_CHAM = int(os.environ.get('LO_CHAM', '250'))
LO_DICH, LO_VD = int(os.environ.get('LO_DICH', '100')), int(os.environ.get('LO_VD', '10'))

class HetLuot(Exception): pass
luot = 0

def goi1(prompt, model):
    url = f'https://generativelanguage.googleapis.com/v1beta/models/{model}:generateContent'
    body = json.dumps({'contents': [{'parts': [{'text': prompt}]}],
                       'generationConfig': {'responseMimeType': 'application/json', 'temperature': 0.3}}).encode()
    for thu in range(3):
        try:
            req = urllib.request.Request(url, body, {'Content-Type': 'application/json', 'x-goog-api-key': KEY})
            r = json.load(urllib.request.urlopen(req, timeout=240))
            return json.loads(r['candidates'][0]['content']['parts'][0]['text'])
        except urllib.error.HTTPError as e:
            m = e.read().decode('utf-8', 'ignore')
            if e.code == 429 and 'per day' in m.lower() or e.code == 404: raise HetLuot()
            print('Gemini lỗi, thử lại:', e.code, m[:150], flush=True); time.sleep(15 * (thu + 1))
        except Exception as e:
            print('Gemini lỗi, thử lại:', str(e)[:150], flush=True); time.sleep(15 * (thu + 1))
    return None

def goi(prompt, ds=None):
    """ds: danh sách model riêng (phần cần chất lượng), mặc định dùng MODELS"""
    global luot
    MODELS = globals()['MODELS'] if ds is None else ds
    if not MODELS: raise HetLuot()
    if luot >= GIOI_HAN: raise HetLuot()
    luot += 1
    i = 0
    while i < len(MODELS):
        try:
            r = goi1(prompt, MODELS[i])
            if r is not None: time.sleep(6); return r
            i += 1
        except HetLuot:
            try: print('Hết lượt hôm nay của', MODELS.pop(i), flush=True)  # nhiều luồng có thể bỏ cùng lúc
            except IndexError: pass
    if not MODELS: raise HetLuot()
    return None

def doc(f, mac):
    try: return json.load(open(f, encoding='utf-8'))
    except FileNotFoundError: return mac

def ghi(f, d):
    json.dump(d, open(f, 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))

DICH = '''Bạn soạn từ điển Nhật - Việt cho người Việt ôn thi JLPT.
Với mỗi từ trong danh sách (kèm cách đọc và nghĩa tiếng Anh để tham khảo), trả về JSON {"từ":["HÁN VIỆT","nghĩa tiếng Việt"]}.
- HÁN VIỆT: âm Hán Việt viết hoa của phần chữ Hán (ví dụ 予約 → DỰ ƯỚC). Từ không có chữ Hán thì để "".
- Nghĩa: 1 đến 3 nghĩa hay dùng nhất, ngắn, cách nhau bằng dấu phẩy, viết thường. Không dùng gạch ngang dài.
- Giữ nguyên khoá đúng như từ đã cho, đủ mọi từ.'''

VD = '''Bạn viết ví dụ kaiwa (hội thoại đời thường) cho người Việt học từ vựng JLPT.
Với mỗi từ, liệt kê các nghĩa hay dùng (1 đến 3 nghĩa, nghĩa nào hiếm thì bỏ). Mỗi nghĩa một câu nói chuyện thật,
ngắn (dưới 30 chữ), tự nhiên như người Nhật nói hằng ngày, có thể dùng thể thường hoặc lịch sự.
Trả về JSON {"từ":[{"n":"nghĩa tiếng Việt ngắn","j":"câu tiếng Nhật","v":"nghĩa tiếng Việt của câu","g":"bạn bè|gia đình|công sở|lịch sự","k":["cụm hay đi kèm 1","cụm 2"]}]}.
- "j": ghi cách đọc cho MỌI chữ Hán theo dạng [漢字:かんじ], ví dụ [予約:よやく]を[取:と]った。 Phần kana để nguyên.
- "k": 1 đến 3 cụm từ hay đi cùng từ này ở nghĩa đó (ví dụ 予約を取る), chỉ tiếng Nhật, không ghi nghĩa.
- Không dùng gạch ngang dài. Giữ nguyên khoá đúng như từ đã cho.'''

def dich(L):
    can = [x for x in L if not x[3]]
    for k in range(0, len(can), LO_DICH):
        lo = can[k:k + LO_DICH]
        r = goi(DICH + '\n\n' + json.dumps([[x[0], x[1], x[4]] for x in lo], ensure_ascii=False))
        if not isinstance(r, dict): continue
        for x in lo:
            v = r.get(x[0])
            if isinstance(v, list) and len(v) >= 2 and str(v[1]).strip():
                x[2], x[3] = str(v[0]).strip(), str(v[1]).strip()
        print('Đã dịch', sum(1 for x in lo if x[3]), '/', len(lo), flush=True)
        yield

CHAM = '''Bạn là giáo viên tiếng Nhật. Chấm mức độ người Nhật dùng mỗi từ khi NÓI CHUYỆN ĐỜI THƯỜNG
(với bạn bè, gia đình, đồng nghiệp, mua sắm, ở nhà, đi lại), không tính tin tức, văn viết, phim hành động.
2 = rất hay nói hằng ngày; 1 = thỉnh thoảng nói; 0 = chủ yếu dùng trong văn viết, tin tức, chuyên ngành.
Trả về JSON {"từ": 0|1|2}, giữ nguyên khoá đúng như từ đã cho, đủ mọi từ.'''

def cham(ds, noi):
    can = [x for x in ds if x[0] not in noi]
    for k in range(0, len(can), LO_CHAM):
        lo = can[k:k + LO_CHAM]
        r = goi(CHAM + '\n\n' + json.dumps([[x[0], x[1], x[3] or x[4]] for x in lo], ensure_ascii=False))
        if not isinstance(r, dict): continue
        for x in lo:
            v = r.get(x[0])
            if v in (0, 1, 2, '0', '1', '2'): noi[x[0]] = int(v)
        print('Đã chấm', sum(1 for x in lo if x[0] in noi), '/', len(lo), flush=True)
        yield

def thu_tu(L2, L1):
    """Thứ tự học: bài 1 N2, bài 1 N1, bài 2 N2, ..."""
    out = []
    for i in range(0, max(len(L2), len(L1)), BAI):
        out += L2[i:i + BAI] + L1[i:i + BAI]
    return out

def hop_le(m):
    if not isinstance(m, list): return None
    ok = []
    for y in m[:3]:
        if not isinstance(y, dict) or not y.get('j') or not y.get('n'): continue
        k = [str(z) for z in (y.get('k') or []) if str(z).strip()][:3]
        ok.append([str(y['n']), str(y['j']), str(y.get('v') or ''), str(y.get('g') or ''), k])
    return ok or None

def vi_du(ds, vd):
    can = [x for x in ds if x[0] not in vd and x[3]]
    for k in range(0, len(can), LO_VD):
        lo = can[k:k + LO_VD]
        r = goi(VD + '\n\n' + json.dumps([[x[0], x[1], x[3]] for x in lo], ensure_ascii=False))
        if not isinstance(r, dict): continue
        for x in lo:
            m = hop_le(r.get(x[0]))
            if m: vd[x[0]] = m
        print('Đã viết ví dụ', sum(1 for x in lo if x[0] in vd), '/', len(lo), flush=True)
        yield

if __name__ == '__main__':
    if not KEY: print('Chưa có GEMINI_API_KEY, bỏ qua'); sys.exit(0)
    L2, L1 = doc(f'{D}/n2.json', []), doc(f'{D}/n1.json', [])
    vd = doc(f'{D}/vd.json', {})
    noi = doc(f'{D}/noi-gemini.json', {})
    ds = thu_tu(L2, L1)
    try:
        # Ví dụ cho 4 bài sắp học (chưa có ví dụ) đi trước, rồi dịch nghĩa, rồi viết thêm ví dụ
        # Chấm từ hay nói (ít lượt, làm trước)
        for _ in cham(ds, noi): ghi(f'{D}/noi-gemini.json', noi)
        sap = [] if os.environ.get('CHI_DICH') else [x for x in ds if x[0] not in vd][:BAI * 4]
        for _ in dich(sap): ghi(f'{D}/n2.json', L2); ghi(f'{D}/n1.json', L1)
        for _ in vi_du(sap, vd): ghi(f'{D}/vd.json', vd)
        for L, f in ((L2, 'n2'), (L1, 'n1')):
            for _ in dich(L): ghi(f'{D}/{f}.json', L)
        if not os.environ.get('CHI_DICH'):
            for _ in vi_du(ds, vd): ghi(f'{D}/vd.json', vd)
    except HetLuot:
        print('Dừng: hết lượt Gemini của lần chạy này', flush=True)
    print('Còn thiếu nghĩa:', sum(1 for x in L2 + L1 if not x[3]), '· có ví dụ:', len(vd), 'từ', flush=True)
