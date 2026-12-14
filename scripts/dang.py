# Soạn sẵn kho bài đăng Facebook, TikTok cho tab "Bài đăng" bằng Gemini (src/data/dang.json).
# 3 loại bài, mỗi bài là một chùm ảnh vuốt ngang:
#  tv: Từ vựng mỗi ngày (bìa, 5 trang từ kèm câu hay nói, bảng ôn, câu đố)
#  pb: Phân biệt 2 từ dễ nhầm (bìa, 2 trang từ, mẹo nhớ + câu đố)
#  kw: Kaiwa 1 phút (bìa, hội thoại, từ cần nhớ, điền từ)
# Chữ Hán có cách đọc viết dạng [漢字:よみ] giống vd.json.
# Mỗi lần chạy chỉ soạn thêm khi kho còn ít bài chưa dùng (GIU bài mỗi loại).
import json, os, random, re, sys
sys.path.insert(0, os.path.dirname(__file__))
import jlpt
from jlpt import goi, doc, ghi, HetLuot

F = 'src/data/dang.json'
GIU = int(os.environ.get('GIU', '14'))  # số bài mỗi loại muốn có sẵn
D = jlpt.D

CHUNG = '''Viết cho người Việt đang học tiếng Nhật (trình độ N3 đến N2), đăng lên Facebook và TikTok.
Luật viết:
- Tiếng Việt đời thường, câu ngắn, ai đọc cũng hiểu ngay. Không dùng gạch ngang dài, không emoji.
- Tiếng Nhật tự nhiên như người Nhật nói ngoài đời (văn nói thân mật hoặc lịch sự nhẹ), câu ngắn dưới 25 chữ.
- Mọi chữ Hán trong câu tiếng Nhật viết kèm cách đọc dạng [漢字:よみ], ví dụ [次:つぎ]の[駅:えき]で[乗:の]り[換:か]えだよ。 Không ghi cách đọc cho hiragana, katakana.
- Trường "w" (từ) viết chữ thường không kèm cách đọc, cách đọc để ở trường "r" bằng hiragana.
- "hv" là âm Hán Việt viết HOA (từ katakana thì để tiếng Anh gốc viết HOA).
- Caption "cap": 2 câu ngắn rủ người xem lưu bài và bình luận, rồi xuống dòng 4 đến 6 hashtag (#hoctiengnhat #tiengnhat ...).
Chỉ trả về JSON đúng mẫu.'''

TV = CHUNG + '''

Soạn {n} bài "Từ vựng mỗi ngày". Mỗi bài có 1 chủ đề đời thường ở Nhật (đi tàu, đi siêu thị, ở công ty, đi khám bệnh, thuê nhà, nhắn tin với bạn...) và đúng 5 từ LẤY TỪ DANH SÁCH bên dưới hợp với chủ đề. Không lặp chủ đề đã có: {da}.
Mẫu JSON: {{"bai":[{{"chu":"Đi tàu ở Nhật","tieu":"5 từ phải biết khi đi tàu ở Nhật",
 "tu":[{{"w":"改札","r":"かいさつ","hv":"CẢI TRÁT","m":"cổng soát vé (nghĩa ngắn, tối đa 5 chữ)",
   "cau":"câu hay nói có dùng từ này","vn":"nghĩa câu","kem":["[改札口:かいさつぐち] cửa soát vé"]}}, ... đủ 5 từ],
 "do":{{"cau":"một câu mới, chỗ cần điền viết ＿＿","vn":"nghĩa, chỗ trống viết ___","chon":["từ A","từ B","từ C"],"dap":0}},
 "cap":"..."}}]}}
"kem": 1 cụm hay đi kèm từ đó, viết "cụm tiếng Nhật nghĩa tiếng Việt". "do": 3 lựa chọn là 3 trong 5 từ của bài, "dap" là số thứ tự đáp án đúng (0, 1 hoặc 2).
Danh sách từ (từ | cách đọc | nghĩa):
{ds}'''

PB = CHUNG + '''

Soạn {n} bài "Phân biệt 2 từ": mỗi bài là 1 cặp từ người Việt hay dùng nhầm (ví dụ 領収書 và レシート, 見る và 見える, 直す và 治す, 作る và 造る, 暑い và 熱い, 思う và 考える...). Không lặp cặp đã có: {da}.
Phần giải thích cực ngắn và dễ hiểu: so với thứ quen thuộc ở Việt Nam, nói khi nào dùng. Mẹo nhớ đúng 2 dòng ngắn, đối nhau.
Mẫu JSON: {{"bai":[{{"tieu":"Cùng là \\"hoá đơn\\" nhưng khác nhau đó",
 "a":{{"w":"領収書","r":"りょうしゅうしょ","hv":"LĨNH THU THƯ","giong":"Hoá đơn đỏ (giống cái gì ở Việt Nam, tối đa 8 chữ)","dung":"Mua đồ cho công ty, cần nộp lại để lấy tiền (tối đa 14 chữ)","cau":"[領収書:りょうしゅうしょ]ください。","vn":"Cho tôi xin hoá đơn."}},
 "b":{{...giống a}},
 "meo":["Công ty trả tiền → 領収書","Mình trả tiền → レシート"],
 "do":{{"hoi":"câu hỏi tình huống tiếng Việt, ví dụ: Mua cơm trưa cho mình ở konbini thì xin gì?","dap":1}},
 "cap":"..."}}]}}
"dap" là 0 nếu đáp án là từ a, 1 nếu là từ b.'''

KW = CHUNG + '''

Soạn {n} bài "Kaiwa 1 phút": mỗi bài là 1 tình huống đời thường ở Nhật (đi karaoke, hẹn bạn đi ăn, xin nghỉ làm, hỏi đường, mua điện thoại...), hội thoại 4 câu giữa A và B. Không lặp tình huống đã có: {da}.
Chọn 3 từ đáng học (N3 đến N2, người Nhật hay nói) có trong hội thoại.
Mẫu JSON: {{"bai":[{{"tieu":"Đi karaoke, sắp hết giờ (tối đa 6 chữ)",
 "thoai":[{{"ai":"A","j":"あと10[分:ぷん]だって。","vn":"Còn 10 phút nữa đấy."}}, ... đủ 4 câu A, B, A, B],
 "tu":[{{"w":"延長","r":"えんちょう","m":"gia hạn, kéo dài","cau":"một câu khác dùng từ này","vn":"nghĩa"}}, ... đủ 3 từ],
 "dien":[{{"dong":1,"tu":"延長"}},{{"dong":2,"tu":"終電"}}],
 "cap":"..."}}]}}
"dien": 2 chỗ để người xem điền, "dong" là số thứ tự câu (0 đến 3), "tu" là chữ có thật trong câu đó (viết y hệt, không kèm cách đọc).'''

s = lambda x: str(x or '').strip()
TRAN = lambda j: re.sub(r'\[([^:\]]+):[^\]]+\]', r'\1', j)  # bỏ cách đọc

def cau_ok(j): return bool(j) and '[' not in TRAN(j) and len(TRAN(j)) <= 40

def sach_tv(b, hop):
    tu = []
    for x in b.get('tu') or []:
        w = s(x.get('w'))
        if w not in hop or not cau_ok(s(x.get('cau'))): continue
        tu.append({'w': w, 'r': s(x.get('r')) or hop[w][1], 'hv': s(x.get('hv')), 'm': s(x.get('m')), 'cau': s(x.get('cau')), 'vn': s(x.get('vn')),
                   'kem': [s(k) for k in (x.get('kem') or []) if s(k)][:1]})
    d = b.get('do') or {}
    chon = [s(c) for c in d.get('chon') or []]
    if len(tu) != 5 or len(chon) != 3 or d.get('dap') not in (0, 1, 2) or '＿' not in s(d.get('cau')): return None
    return {'chu': s(b.get('chu')), 'tieu': s(b.get('tieu')), 'tu': tu,
            'do': {'cau': s(d['cau']), 'vn': s(d.get('vn')), 'chon': chon, 'dap': d['dap']}, 'cap': s(b.get('cap'))}

def sach_pb(b):
    out = {'tieu': s(b.get('tieu')), 'cap': s(b.get('cap'))}
    for k in 'ab':
        x = b.get(k) or {}
        out[k] = {f: s(x.get(f)) for f in ('w', 'r', 'hv', 'giong', 'dung', 'cau', 'vn')}
        if not out[k]['w'] or not cau_ok(out[k]['cau']): return None
    out['meo'] = [s(m) for m in b.get('meo') or []][:2]
    d = b.get('do') or {}
    if len(out['meo']) != 2 or d.get('dap') not in (0, 1): return None
    out['do'] = {'hoi': s(d.get('hoi')), 'dap': d['dap']}
    return out

def sach_kw(b):
    th = [{'ai': s(x.get('ai')) or 'AB'[i % 2], 'j': s(x.get('j')), 'vn': s(x.get('vn'))} for i, x in enumerate(b.get('thoai') or [])]
    tu = [{f: s(x.get(f)) for f in ('w', 'r', 'm', 'cau', 'vn')} for x in b.get('tu') or []]
    dien = [{'dong': x.get('dong'), 'tu': s(x.get('tu'))} for x in b.get('dien') or []]
    if len(th) != 4 or len(tu) != 3 or not all(cau_ok(x['j']) for x in th): return None
    dien = [x for x in dien if isinstance(x['dong'], int) and 0 <= x['dong'] < 4 and x['tu'] and x['tu'] in TRAN(th[x['dong']]['j'])]
    if not dien: return None
    return {'tieu': s(b.get('tieu')), 'thoai': th, 'tu': tu, 'dien': dien[:2], 'cap': s(b.get('cap'))}

def them(kho, loai, ds):
    for b in ds:
        if b: kho[loai].append({'id': f'{loai}{len(kho[loai]) + 1}', **b})

if __name__ == '__main__':
    if not jlpt.KEY: print('Chưa có GEMINI_API_KEY, bỏ qua'); sys.exit(0)
    kho = doc(F, {'tv': [], 'pb': [], 'kw': []})
    L2, L1 = doc(f'{D}/n2.json', []), doc(f'{D}/n1.json', [])
    gem = doc(f'{D}/noi-gemini.json', {})
    hop = {x[0]: x for x in L2 + L1 if x[3] and gem.get(x[0]) == 2 and x[0][0] != '～'}
    dung = {t['w'] for b in kho['tv'] for t in b['tu']}
    try:
        while len(kho['tv']) < GIU * 3:  # bài từ vựng đăng mỗi ngày nên giữ nhiều hơn
            can = [x for w, x in hop.items() if w not in dung]
            if len(can) < 30: break
            random.seed(len(kho['tv'])); lo = random.sample(can, 80)
            r = goi(TV.format(n=4, da=', '.join(b['chu'] for b in kho['tv'][-40:]) or 'chưa có',
                              ds='\n'.join(f'{x[0]} | {x[1] or x[0]} | {x[3]}' for x in lo)))
            ds = [sach_tv(b, hop) for b in (r or {}).get('bai', [])]
            ds = [b for b in ds if b and not ({t['w'] for t in b['tu']} & dung)]
            for b in ds: dung |= {t['w'] for t in b['tu']}
            them(kho, 'tv', ds); ghi(F, kho); print('tv:', len(kho['tv']), flush=True)
        for loai, P, sach, ten in (('pb', PB, sach_pb, lambda b: b['a']['w'] + '/' + b['b']['w']), ('kw', KW, sach_kw, lambda b: b['tieu'])):
            while len(kho[loai]) < GIU:
                r = goi(P.format(n=5, da=', '.join(ten(b) for b in kho[loai]) or 'chưa có'))
                ds = [sach(b) for b in (r or {}).get('bai', [])]
                co = {ten(b) for b in kho[loai]}
                them(kho, loai, [b for b in ds if b and ten(b) not in co]); ghi(F, kho); print(loai + ':', len(kho[loai]), flush=True)
    except HetLuot:
        print('Dừng: hết lượt Gemini của lần chạy này', flush=True)
    print('Kho bài đăng:', {k: len(v) for k, v in kho.items()}, flush=True)
