# Soạn sẵn kho bài đăng Facebook, TikTok cho tab "Bài đăng" bằng Gemini (src/data/dang.json).
# 3 loại bài:
#  tv: Từ vựng kaiwa (bìa có hook, 5 trang từ, mỗi từ 3 đến 5 cách dùng kèm câu, bảng ôn, câu đố)
#  pb: Phân biệt 2 từ (1 ảnh: hook, điểm khác, 2 cột từ, nhớ nhanh)
#  kw: Kaiwa 1 phút (bìa, hội thoại, từ cần nhớ)
# Chữ Hán có cách đọc viết dạng [漢字:よみ] giống vd.json.
# Mỗi lần chạy chỉ soạn thêm khi kho còn ít bài (GIU bài mỗi loại).
import json, os, re, sys
sys.path.insert(0, os.path.dirname(__file__))
import jlpt
from jlpt import goi, doc, ghi, HetLuot

F = 'src/data/dang.json'
GIU = int(os.environ.get('GIU', '14'))

CHUNG = '''Viết bài đăng Facebook, TikTok cho người Việt học tiếng Nhật giao tiếp (đang ở hoặc sắp sang Nhật).
Luật viết:
- Tiếng Việt đời thường, câu ngắn, đọc là hiểu. Không dùng gạch ngang dài, không emoji, không bịa số liệu.
- Tiếng Nhật đúng kiểu người Nhật nói ngoài đời: văn nói thân mật (bạn bè, đồng nghiệp trẻ) hoặc lịch sự nhẹ ở cửa hàng, công ty. Câu ngắn dưới 25 chữ.
- Mọi chữ Hán trong câu tiếng Nhật viết kèm cách đọc dạng [漢字:よみ], ví dụ [席:せき][取:と]っといて！ Không ghi cách đọc cho hiragana, katakana.
- Câu tiếng Việt (trường "vn") phải đủ ý, đọc riêng vẫn hiểu ai nói với ai, cái gì, của ai. Câu nào cần bối cảnh thì thêm bối cảnh ngắn trong ngoặc ở đầu.
  Ví dụ dở: "Ghi tên công ty giúp tôi." Ví dụ tốt: "(Nhân viên hỏi ghi tên ai lên hoá đơn) Ghi tên công ty tôi đang làm nhé."
  Câu tiếng Nhật cũng phải đủ ý, không cụt đến mức đứng riêng không hiểu.
- Trường "w" viết chữ thường không kèm cách đọc, cách đọc để ở "r" bằng hiragana ("" nếu từ không có chữ Hán).
- Tiêu đề, hook phải gây tò mò, nói thẳng vào điều người học hay sai hoặc hay thắc mắc, đọc 2 giây là muốn vuốt xem. Ví dụ hook tốt:
  "Cùng là hoá đơn, bạn có biết khi nào phải xin 領収書 không?"
  "Sách không dạy, nhưng người Nhật nói cả ngày"
  "Nói 大丈夫 sai lúc, người Nhật hiểu ngược ý bạn"
  "Ở Nhật nghe 微妙 hoài mà không biết nghĩa là gì?"
- Caption "cap": 2 câu ngắn rủ người xem lưu bài và bình luận, rồi xuống dòng 4 đến 6 hashtag (#hoctiengnhat #tiengnhat #kaiwa ...).
Chỉ trả về JSON đúng mẫu.'''

TV = CHUNG + '''

Soạn {n} bài "Từ vựng kaiwa". Mỗi bài 5 từ người Nhật dùng nhiều trong nói chuyện hằng ngày: từ thông dụng có nhiều cách dùng (取る, かける, 気になる, ちゃんと, 微妙, 適当, 結構...) và từ giới trẻ hay nói (ウケる, エモい, ガチ, 推し, ドタキャン, ググる...). Mỗi bài có 1 chủ đề gom các từ (ví dụ: từ đa nghĩa nói cả ngày, từ giới trẻ trên mạng, từ hay nghe ở chỗ làm thêm, từ khi nhắn tin LINE...).
Không dùng lại các từ đã có: {da}.
Mỗi từ có 3 đến 5 cách dùng khác nhau hay gặp nhất (nghĩa khác nhau hoặc cụm đi kèm khác nhau, kiểu 責任を取る, 塩を取る, 席を取る, 休みを取る), mỗi cách dùng 1 câu nói đời thường.
Mẫu JSON: {{"bai":[{{"chu":"Nói mỗi ngày (nhãn chủ đề, tối đa 4 chữ)","hook":"Sách không dạy, nhưng người Nhật nói cả ngày","sub":"1 câu phụ, tối đa 10 chữ",
 "tu":[{{"w":"取る","r":"とる","hv":"THỦ (âm Hán Việt viết HOA, từ không có chữ Hán thì để trống)","m":"nghĩa chung ngắn, tối đa 6 chữ","nhan":"nhãn ngắn: '1 từ, 4 cách dùng' hoặc 'từ giới trẻ'","luu":"1 lưu ý ngắn khi dùng, tối đa 16 chữ (nói với ai, dễ nhầm với từ nào), chữ Hán viết [漢字:よみ]",
   "dung":[{{"y":"lấy đồ (tên cách dùng, tối đa 4 chữ)","cau":"そこの[塩:しお]、[取:と]って。","vn":"Lấy giùm mình lọ muối đó."}}, ... 3 đến 5 cách dùng]}}, ... đủ 5 từ],
 "do":{{"cau":"một câu mới, chỗ cần điền viết ＿＿","vn":"nghĩa, chỗ trống viết ___","chon":["[取:と]っ","ウケ","[微妙:びみょう]"],"dap":0}},
 "cap":"..."}}]}}
"do": 3 lựa chọn là 3 trong 5 từ của bài, viết đúng dạng điền vào câu và kèm cách đọc [漢字:よみ], "dap" là số thứ tự đáp án đúng (0, 1 hoặc 2).'''

PB = CHUNG + '''

Soạn {n} bài "Phân biệt 2 từ", mỗi bài gói trong 1 ảnh. Mỗi bài là 1 cặp từ người Việt hay dùng nhầm khi nói chuyện (ví dụ 領収書 và レシート, 見る và 見える, 聞く và 聴く, 直す và 治す, 暑い và 熱い, 思う và 考える, あげる và くれる, 知る và わかる...). Không lặp cặp đã có: {da}.
Giải thích bằng đúng 1 điểm khác nhau quan trọng nhất, nói cực ngắn để ai cũng nhớ.
Mẫu JSON: {{"bai":[{{"hook":"Cùng là hoá đơn, bạn có biết khi nào phải xin 領収書 không?","khac":"AI TRẢ TIỀN (điểm khác, tối đa 5 chữ, viết HOA)",
 "a":{{"w":"領収書","r":"りょうしゅうしょ","m":"giấy biên nhận, như hoá đơn đỏ (tối đa 8 chữ)","khi":"Công ty trả tiền (tối đa 6 chữ)",
      "vd":[{{"cau":"[領収書:りょうしゅうしょ]ください。","vn":"Cho tôi xin hoá đơn."}},{{"cau":"...","vn":"..."}}]}},
 "b":{{...giống a, đúng 2 câu vd}},
 "nho":["Đi công tác, tiếp khách → 領収書","Đi chợ, mua đồ cho mình → レシート"],
 "cap":"..."}}]}}
"nho": đúng 2 dòng ngắn, mỗi dòng là 1 tình huống cụ thể dẫn tới 1 từ.'''

KW = CHUNG + '''

Soạn {n} bài "Kaiwa 1 phút": mỗi bài 1 tình huống đời thường ở Nhật (đi karaoke, hẹn bạn đi ăn, xin nghỉ làm thêm, nhắn LINE huỷ hẹn, hỏi đường...), hội thoại 4 câu giữa A và B. Không lặp tình huống đã có: {da}.
Chọn 3 từ hoặc cụm đáng học (người Nhật hay nói, có thể là từ giới trẻ) có trong hội thoại.
Mẫu JSON: {{"bai":[{{"hook":"Tiêu đề bìa gây tò mò, tối đa 10 chữ","tieu":"Tên tình huống ngắn, ví dụ: Đi karaoke, sắp hết giờ",
 "thoai":[{{"ai":"A","j":"あと10[分:ぷん]だって。","vn":"Còn 10 phút nữa đấy."}}, ... đủ 4 câu A, B, A, B],
 "tu":[{{"w":"延長","r":"えんちょう","m":"gia hạn, kéo dài","cau":"một câu khác dùng từ này","vn":"nghĩa"}}, ... đủ 3 từ],
 "cap":"..."}}]}}'''

s = lambda x: str(x or '').strip()
TRAN = lambda j: re.sub(r'\[([^:\]]+):[^\]]+\]', r'\1', j)  # bỏ cách đọc
def cau_ok(j): return bool(j) and '[' not in TRAN(j) and len(TRAN(j)) <= 40 and not re.search(r'[A-Za-z]', TRAN(j)) and all(re.fullmatch(r'[ぁ-ゟァ-ヿー]+', m) for m in re.findall(r'\[[^:\]]+:([^\]]+)\]', j))
def jp(t): return re.sub(r'[ 　]+', '', s(t))  # câu tiếng Nhật không có dấu cách
def cau(x): return {'cau': jp(x.get('cau')), 'vn': s(x.get('vn'))}
def goc(w):  # phần chắc chắn có trong câu dùng từ w (từ chia đuôi vẫn khớp)
    k = re.match(r'[一-龯々]+', w)
    return k.group(0) if k else (w[:-1] if len(w) > 2 else w)
def luu_ok(t): return s(t) if s(t) and '漢字' not in t and 'よみ' not in t else ''

def sach_tv(b):
    tu = []
    for x in b.get('tu') or []:
        w = s(x.get('w'))
        dung = [{'y': s(d.get('y')), **cau(d)} for d in x.get('dung') or [] if cau_ok(jp(d.get('cau'))) and goc(w) in TRAN(jp(d.get('cau')))][:5]
        if not s(x.get('w')) or len(dung) < 3: continue
        tu.append({'w': s(x.get('w')), 'r': s(x.get('r')), 'hv': s(x.get('hv')), 'm': s(x.get('m')), 'nhan': s(x.get('nhan')), 'luu': luu_ok(x.get('luu')), 'dung': dung})
    d = b.get('do') or {}
    chon = [s(c) for c in d.get('chon') or []]
    if len(tu) != 5 or len(chon) != 3 or d.get('dap') not in (0, 1, 2) or '＿' not in s(d.get('cau')): return None
    return {'chu': s(b.get('chu')), 'hook': s(b.get('hook')), 'sub': s(b.get('sub')), 'tu': tu,
            'do': {'cau': s(d['cau']), 'vn': s(d.get('vn')), 'chon': chon, 'dap': d['dap']}, 'cap': s(b.get('cap'))}

def sach_pb(b):
    out = {'hook': s(b.get('hook')), 'khac': s(b.get('khac')), 'cap': s(b.get('cap'))}
    for k in 'ab':
        x = b.get(k) or {}
        vd = [cau(v) for v in x.get('vd') or [] if cau_ok(jp(v.get('cau')))][:2]
        out[k] = {'w': s(x.get('w')), 'r': s(x.get('r')), 'm': s(x.get('m')), 'khi': s(x.get('khi')), 'vd': vd}
        if not out[k]['w'] or len(vd) < 2: return None
    out['nho'] = [s(m) for m in b.get('nho') or []][:2]
    return out if len(out['nho']) == 2 and out['hook'] else None

def sach_kw(b):
    th = [{'ai': s(x.get('ai')) or 'AB'[i % 2], 'j': jp(x.get('j')), 'vn': s(x.get('vn'))} for i, x in enumerate(b.get('thoai') or [])]
    tu = [{f: s(x.get(f)) for f in ('w', 'r', 'm', 'cau', 'vn')} for x in b.get('tu') or []]
    if len(th) != 4 or len(tu) != 3 or not all(cau_ok(x['j']) for x in th): return None
    return {'hook': s(b.get('hook')), 'tieu': s(b.get('tieu')), 'thoai': th, 'tu': tu, 'cap': s(b.get('cap'))}

def lay_bai(r):  # Gemini có khi trả về {bai:[...]}, có khi trả thẳng danh sách
    if isinstance(r, dict): r = r.get('bai', [])
    return [b for b in r if isinstance(b, dict)] if isinstance(r, list) else []

def them(kho, loai, ds):
    so = max([int(b['id'][2:]) for b in kho[loai]] + [0])  # id không trùng dù đã bỏ bài
    for b in ds:
        so += 1
        kho[loai].append({'id': f'{loai}{so}', **b})

if __name__ == '__main__':
    if not jlpt.KEY: print('Chưa có GEMINI_API_KEY, bỏ qua'); sys.exit(0)
    kho = doc(F, {'tv': [], 'pb': [], 'kw': []})
    # Soát lại bài cũ theo luật mới, bài không đạt thì bỏ (giữ id bài đạt)
    for loai, sach in (('tv', sach_tv), ('pb', sach_pb), ('kw', sach_kw)):
        kho[loai] = [{'id': b['id'], **c} for b in kho[loai] if (c := sach(b))]
    print('Sau khi soát lại:', {k: len(v) for k, v in kho.items()}, flush=True)
    try:
        dung = {t['w'] for b in kho['tv'] for t in b['tu']}
        while len(kho['tv']) < GIU * 3:  # bài từ vựng đăng mỗi ngày nên giữ nhiều hơn
            r = goi(TV.format(n=3, da='、'.join(sorted(dung)) or 'chưa có'))
            ds = [sach_tv(b) for b in lay_bai(r)]
            ds = [b for b in ds if b and not ({t['w'] for t in b['tu']} & dung)]
            for b in ds: dung |= {t['w'] for t in b['tu']}
            them(kho, 'tv', ds); ghi(F, kho); print('tv:', len(kho['tv']), flush=True)
        for loai, P, sach, ten in (('pb', PB, sach_pb, lambda b: b['a']['w'] + '/' + b['b']['w']), ('kw', KW, sach_kw, lambda b: b['tieu'])):
            while len(kho[loai]) < GIU:
                r = goi(P.format(n=5, da=', '.join(ten(b) for b in kho[loai]) or 'chưa có'))
                ds = [sach(b) for b in lay_bai(r)]
                co = {ten(b) for b in kho[loai]}
                them(kho, loai, [b for b in ds if b and ten(b) not in co]); ghi(F, kho); print(loai + ':', len(kho[loai]), flush=True)
    except HetLuot:
        print('Dừng: hết lượt Gemini của lần chạy này', flush=True)
    print('Kho bài đăng:', {k: len(v) for k, v in kho.items()}, flush=True)
