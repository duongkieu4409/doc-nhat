# Soạn kho cho 2 tab bằng Gemini:
#  src/data/cau.json  tab "Câu thông dụng": câu kaiwa đời thường, mỗi câu 1 từ khoá đáng học
#  src/data/bjt.json  tab "BJT": câu hỏi luyện thi BJT tầm J2 (N2) và J1 (N1), 3 phần nghe, nghe đọc, đọc
# Chữ Hán viết kèm cách đọc dạng [漢字:よみ]. Mỗi lần chạy gọi tối đa GIOI_HAN lượt.
import json, os, random, re, sys
sys.path.insert(0, os.path.dirname(__file__))
import jlpt
from jlpt import goi, doc, ghi, HetLuot

FC, FB = 'src/data/cau.json', 'src/data/bjt.json'
TOI_DA_CAU, TOI_DA_BJT = int(os.environ.get('TOI_DA_CAU', '1200')), int(os.environ.get('TOI_DA_BJT', '1000'))

CHU_DE = ['Đi khám bệnh', 'Nha sĩ', 'Hiệu thuốc', 'Konbini', 'Siêu thị', 'Quán ăn', 'Izakaya, nhậu', 'Quán cà phê', 'Tàu xe, đi lại',
          'Thời tiết, mùa', 'Than thở, cảm xúc', 'Bạn bè tán gẫu', 'Hẹn hò, người yêu', 'Công ty, đồng nghiệp', 'Làm thêm', 'Hàng xóm, nhà ở',
          'Nấu ăn, việc nhà', 'Mua quần áo', 'Tiệm cắt tóc', 'Con cái, trường học', 'Điện thoại, LINE', 'Du lịch, onsen', 'Thủ tục ở phường, ngân hàng',
          'Sức khoẻ, cơ thể', 'Ngủ, mệt mỏi', 'Tiền bạc, tiết kiệm', 'Thể thao, gym', 'Mạng xã hội, giới trẻ', 'Gia đình, bố mẹ', 'Thú cưng']

LUAT = '''Viết cho người Việt đang sống ở Nhật học tiếng Nhật giao tiếp.
- Tiếng Nhật là câu người Nhật thật sự nói ngoài đời, tự nhiên như người bản xứ: văn nói, có rút gọn và đuôi câu đời thường (〜ちゃった, 〜てて, 〜っぽい, 〜かも, 〜んです, 〜じゃん...), lược chủ ngữ như người Nhật hay làm. Không viết kiểu sách giáo khoa cứng nhắc (私は〜です, あなたは〜). Câu ngắn, dưới 25 chữ.
- Mọi chữ Hán trong câu tiếng Nhật viết kèm cách đọc dạng [漢字:よみ], ví dụ [歯:は]がしみる. Không ghi cách đọc cho hiragana, katakana.
- Tiếng Việt đời thường, dịch thoát ý cho tự nhiên, không dịch từng chữ. Không dùng gạch ngang dài, không emoji.
Chỉ trả về JSON đúng mẫu.'''

CAU = LUAT + '''

Soạn {n} câu nói thông dụng chủ đề "{cd}". Mỗi câu xoay quanh 1 từ khoá đáng học mà người học hay không biết cách nói (ví dụ: しみる buốt răng, つる chuột rút, こる mỏi vai, 寝落ち ngủ quên, 人身事故 tai nạn tàu, 試着 mặc thử, 生 bia tươi...). Mỗi câu một tình huống khác nhau.
Không dùng lại các từ khoá đã có: {da}.
Mẫu JSON: {{"cau":[{{"j":"[冷:つめ]たいものを[飲:の]むと、[歯:は]がしみるんです。","vn":"Uống đồ lạnh vào là tôi bị buốt răng.","ai":"Nói với nha sĩ (ai nói với ai, tối đa 6 chữ)",
 "tk":{{"w":"しみる","r":"","m":"buốt, ê (răng); xót (vết thương)"}},
 "them":[{{"j":"[目:め]にしみる","vn":"cay mắt"}}],
 "tach":[{{"j":"[冷:つめ]たいもの","m":"đồ lạnh"}},{{"j":"[飲:の]むと","m":"hễ uống là"}},{{"j":"〜んです","m":"giải thích tình trạng của mình"}}],
 "dap":{{"j":"どの[歯:は]ですか。","vn":"Răng nào ạ?"}}}}]}}
"tk": từ khoá, "w" viết chữ thường, cách đọc hiragana để ở "r" ("" nếu không có chữ Hán). "them": 0 đến 2 cách dùng khác của từ khoá. "tach": 2 đến 4 cụm trong câu. "dap": câu người kia hay nói lại hoặc hỏi lại.'''

PHAN = {
    'nghe': ('Nghe hiểu 聴解', '''Dạng 発言聴解: tình huống ở công ty hoặc với khách hàng. "bai" là 1 câu người kia nói (sẽ đọc bằng giọng máy). "hoi" để trống. "chon" là 3 câu đáp lại, chỉ 1 câu đúng về kính ngữ, phép lịch sự công sở hoặc ý nghĩa; câu sai phải là lỗi người học hay mắc.'''),
    'nghedoc': ('Nghe đọc 聴読解', '''Dạng 資料聴読解: có 1 bảng tài liệu ("bang": tiêu đề, tên cột, 3 đến 5 dòng số liệu hoặc lịch) và 1 đoạn nói ngắn trong cuộc họp hay cuộc gọi ("bai", 2 đến 3 câu, sẽ đọc bằng giọng máy). "hoi" hỏi về điều người nói quyết định hay muốn làm, phải nhìn bảng và nghe mới trả lời được. 4 lựa chọn.'''),
    'doc': ('Đọc hiểu 読解', '''Trộn 2 dạng. 語彙・文法: "bai" là 1 câu trong email hay tài liệu công ty có chỗ trống ＿＿＿, "hoi" để trống, 4 lựa chọn về kính ngữ, từ vựng thương mại, mẫu câu. 総合読解: "bai" là email, thông báo nội bộ hoặc tài liệu ngắn (dòng đầu là tiêu đề, xuống dòng bằng \\n, 3 đến 5 câu), "hoi" hỏi ý chính hoặc việc người đọc phải làm, 4 lựa chọn.'''),
}
BJT = LUAT.replace('Tiếng Nhật là câu người Nhật thật sự nói ngoài đời, tự nhiên như người bản xứ: văn nói, có rút gọn và đuôi câu đời thường (〜ちゃった, 〜てて, 〜っぽい, 〜かも, 〜んです, 〜じゃん...), lược chủ ngữ như người Nhật hay làm. Không viết kiểu sách giáo khoa cứng nhắc (私は〜です, あなたは〜). Câu ngắn, dưới 25 chữ.',
                   'Tiếng Nhật thương mại đúng như đề BJT thật và như ở công ty Nhật: kính ngữ, email, điện thoại, cuộc họp, tài liệu.') + '''

Soạn {n} câu hỏi luyện thi BJT phần {ten}, trình độ {cap} ({muc}).
{dang}
Không lặp tình huống đã có: {da}.
Mẫu JSON: {{"q":[{{"dang":"発言聴解","tieu":"Khách gọi điện hỏi trưởng phòng (tình huống, tối đa 10 chữ)",
 "bai":"お[世話:せわ]になっております。ABC[商事:しょうじ]の[山本:やまもと]ですが、[田中:たなか][課長:かちょう]はいらっしゃいますか。",
 "bai_vn":"nghĩa tiếng Việt của bai",
 "bang":null,
 "hoi":"",
 "chon":["[申:もう]し[訳:わけ]ございません。[田中:たなか]はただいま[席:せき]を[外:はず]しております。","..."],
 "dap":0,
 "giai":"giải thích bằng tiếng Việt vì sao đúng, vì sao các câu kia sai, 2 đến 3 câu",
 "tu":[{{"w":"席を外す","r":"せきをはずす","m":"vắng mặt khỏi chỗ ngồi"}}]}}]}}
"bang" (chỉ dạng 資料聴読解, các dạng khác để null): {{"tieu":"[新商品:しんしょうひん]アンケート","cot":["[項目:こうもく]","[満足:まんぞく]"],"dong":[["[価格:かかく]","45%"],["デザイン","70%"]]}}.
"dap" là số thứ tự đáp án đúng, đặt ngẫu nhiên. "tu": 1 đến 3 từ đáng học trong bài.'''
CAP = {'J2': 'tầm N2, 320 đến 419 điểm', 'J1': 'tầm N1, 420 đến 529 điểm, khó hơn, kính ngữ và văn bản phức tạp hơn'}

s = lambda x: str(x or '').strip()
TRAN = lambda j: re.sub(r'\[([^:\]]+):[^\]]+\]', r'\1', j)
def jp(t): return re.sub(r'[ 　]+', '', s(t))
def furi_ok(j, latin=False): return bool(j) and '[' not in TRAN(j) and (latin or not re.search(r'[A-Za-z]', TRAN(j))) and all(re.fullmatch(r'[ぁ-ゟァ-ヿー]+', m) for m in re.findall(r'\[[^:\]]+:([^\]]+)\]', j))
def goc(w):
    k = re.match(r'[一-龯々]+', w)
    return k.group(0) if k else (w[:-1] if len(w) > 2 else w)

def sach_cau(x):
    j, tk = jp(x.get('j')), x.get('tk') or {}
    w = s(tk.get('w'))
    if not (furi_ok(j) and len(TRAN(j)) <= 40 and w and goc(w) in TRAN(j) and s(x.get('vn'))): return None
    them = [{'j': jp(t.get('j')), 'vn': s(t.get('vn'))} for t in x.get('them') or [] if furi_ok(jp(t.get('j')))][:2]
    tach = [{'j': jp(t.get('j')), 'm': s(t.get('m'))} for t in x.get('tach') or [] if s(t.get('j'))][:4]
    d = x.get('dap') or {}
    dap = {'j': jp(d.get('j')), 'vn': s(d.get('vn'))} if furi_ok(jp(d.get('j'))) else None
    return {'j': j, 'vn': s(x.get('vn')), 'ai': s(x.get('ai')), 'tk': {'w': w, 'r': s(tk.get('r')), 'm': s(tk.get('m'))}, 'them': them, 'tach': tach, 'dap': dap}

def sach_bjt(x, phan):
    bai, chon = s(x.get('bai')).replace('\\n', '\n'), [jp(c) for c in x.get('chon') or []]
    so = 3 if phan == 'nghe' else 4
    if not bai or len(chon) != so or x.get('dap') not in range(so): return None
    if not all(furi_ok(l, True) for l in [jp(l) for l in bai.split('\n')] + chon if l): return None
    b = x.get('bang') if phan == 'nghedoc' else None
    if phan == 'nghedoc':
        if not isinstance(b, dict) or not b.get('dong'): return None
        b = {'tieu': jp(b.get('tieu')), 'cot': [jp(c) for c in b.get('cot') or []], 'dong': [[jp(c) for c in d] for d in b['dong'] if isinstance(d, list)]}
    return {'dang': s(x.get('dang')), 'tieu': s(x.get('tieu')), 'bai': '\n'.join(jp(l) for l in bai.split('\n')), 'bai_vn': s(x.get('bai_vn')),
            'bang': b, 'hoi': jp(x.get('hoi')), 'chon': chon, 'dap': x['dap'], 'giai': s(x.get('giai')),
            'tu': [{'w': s(t.get('w')), 'r': s(t.get('r')), 'm': s(t.get('m'))} for t in x.get('tu') or [] if s(t.get('w'))][:3]}

def lay(r, k):
    if isinstance(r, dict): r = r.get(k, [])
    return [x for x in r if isinstance(x, dict)] if isinstance(r, list) else []

def so_moi(ds, _):
    return max([int(x['id'][1:]) for x in ds] + [0]) + 1

if __name__ == '__main__':
    if not jlpt.KEY: print('Chưa có GEMINI_API_KEY, bỏ qua'); sys.exit(0)
    kc, kb = doc(FC, {'cau': []}), doc(FB, {'q': []})
    try:
        # Xen kẽ: 1 lượt câu thông dụng, 1 lượt BJT, đến khi hết lượt hoặc đủ kho
        loai_bjt = [(c, p) for c in ('J2', 'J1') for p in ('nghe', 'nghedoc', 'doc')]
        while len(kc['cau']) < TOI_DA_CAU or len(kb['q']) < TOI_DA_BJT:
            if len(kc['cau']) < TOI_DA_CAU:
                dem = {c: sum(1 for x in kc['cau'] if x['cd'] == c) for c in CHU_DE}
                cd = min(CHU_DE, key=lambda c: (dem[c], random.random()))  # chủ đề đang ít câu nhất
                da = '、'.join(sorted({x['tk']['w'] for x in kc['cau']})) or 'chưa có'
                ds = [c for c in (sach_cau(x) for x in lay(goi(CAU.format(n=15, cd=cd, da=da[-3000:])), 'cau')) if c]
                co = {x['tk']['w'] for x in kc['cau']}
                for c in ds:
                    if c['tk']['w'] in co: continue
                    co.add(c['tk']['w'])
                    kc['cau'].append({'id': f'c{so_moi(kc["cau"], "c")}', 'cd': cd, **c})
                ghi(FC, kc); print('cau:', len(kc['cau']), cd, flush=True)
            if len(kb['q']) < TOI_DA_BJT:
                dem = {k: sum(1 for x in kb['q'] if (x['cap'], x['phan']) == k) for k in loai_bjt}
                cap, phan = min(loai_bjt, key=lambda k: (dem[k], random.random()))
                ten, dang = PHAN[phan]
                da = '; '.join(x['tieu'] for x in kb['q'] if x['phan'] == phan)[-2500:] or 'chưa có'
                ds = [q for q in (sach_bjt(x, phan) for x in lay(goi(BJT.format(n=8, ten=ten, cap=cap, muc=CAP[cap], dang=dang, da=da)), 'q')) if q]
                for q in ds:
                    kb['q'].append({'id': f'b{so_moi(kb["q"], "b")}', 'cap': cap, 'phan': phan, **q})
                ghi(FB, kb); print('bjt:', len(kb['q']), cap, phan, flush=True)
    except HetLuot:
        print('Dừng: hết lượt Gemini của lần chạy này', flush=True)
    print('Kho:', len(kc['cau']), 'câu,', len(kb['q']), 'câu BJT', flush=True)
