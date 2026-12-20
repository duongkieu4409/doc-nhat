# Soạn kho cho 2 tab bằng Gemini:
#  src/data/shadow.json  tab "Câu thông dụng": câu luyện shadowing tầm N2, N1 (prompt ở scripts/shadow.py)
#  src/data/bjt.json  tab "BJT": câu hỏi luyện thi BJT tầm J2 (N2) và J1 (N1), 3 phần nghe, nghe đọc, đọc
# Chữ Hán viết kèm cách đọc dạng [漢字:よみ]. Mỗi lần chạy gọi tối đa GIOI_HAN lượt.
import os, random, sys
sys.path.insert(0, os.path.dirname(__file__))
import jlpt, shadow
from jlpt import goi, doc, ghi, HetLuot
from shadow import s, jp, furi_ok

FB = 'src/data/bjt.json'  # kho câu ngắn cũ src/data/cau.json giữ nguyên, không soạn thêm
TOI_DA_BJT = int(os.environ.get('TOI_DA_BJT', '1000'))

LUAT = '''Viết cho người Việt đang sống ở Nhật học tiếng Nhật giao tiếp.
- Tiếng Nhật là câu người Nhật thật sự nói ngoài đời, tự nhiên như người bản xứ: văn nói, có rút gọn và đuôi câu đời thường (〜ちゃった, 〜てて, 〜っぽい, 〜かも, 〜んです, 〜じゃん...), lược chủ ngữ như người Nhật hay làm. Không viết kiểu sách giáo khoa cứng nhắc (私は〜です, あなたは〜). Câu ngắn, dưới 25 chữ.
- Mọi chữ Hán trong câu tiếng Nhật viết kèm cách đọc dạng [漢字:よみ], ví dụ [歯:は]がしみる. Không ghi cách đọc cho hiragana, katakana.
- Tiếng Việt đời thường, dịch thoát ý cho tự nhiên, không dịch từng chữ. Không dùng gạch ngang dài, không emoji.
Chỉ trả về JSON đúng mẫu.'''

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

def tao_bjt(kb, cap, phan):
    ten, dang = PHAN[phan]
    da = '; '.join(x['tieu'] for x in kb['q'] if x['phan'] == phan)[-2500:] or 'chưa có'
    return [q for q in (sach_bjt(x, phan) for x in lay(goi(BJT.format(n=8, ten=ten, cap=cap, muc=CAP[cap], dang=dang, da=da)), 'q')) if q]

if __name__ == '__main__':
    import time
    from concurrent.futures import ThreadPoolExecutor
    if not jlpt.KEY: print('Chưa có GEMINI_API_KEY, bỏ qua'); sys.exit(0)
    SONG = int(os.environ.get('SONG_SONG', '1'))  # số lượt gọi Gemini chạy cùng lúc cho mỗi loại
    HET_GIO = time.time() + (int(os.environ.get('THOI_GIAN') or 0) or 10 ** 9)  # chạy tối đa bao nhiêu giây
    ks, kb = doc(shadow.F, {'cau': []}), doc(FB, {'q': []})
    loai_bjt = [(c, p) for c in ('J2', 'J1') for p in ('nghe', 'nghedoc', 'doc')]
    def an_toan(fn, *a):
        try: return fn(*a)
        except HetLuot: raise
        except Exception as e: print('Lỗi một lượt:', str(e)[:120], flush=True); return []
    nghi = False  # model tốt hết lượt: ngừng câu shadowing, BJT vẫn chạy tiếp
    try:
        with ThreadPoolExecutor(SONG * 2) as ex:
            while ((not nghi and shadow.chon_tab(ks['cau'])) or len(kb['q']) < TOI_DA_BJT) and time.time() < HET_GIO:
                # Mỗi vòng: SONG lượt câu shadowing và SONG lượt BJT (loại đang ít nhất), chạy cùng lúc
                tab = None if nghi else shadow.chon_tab(ks['cau'])
                demb = {k: sum(1 for x in kb['q'] if (x['cap'], x['phan']) == k) for k in loai_bjt}
                bs = sorted(loai_bjt, key=lambda k: (demb[k], random.random()))[:SONG] if len(kb['q']) < TOI_DA_BJT else []
                fc = [ex.submit(an_toan, shadow.tao, list(ks['cau']), tab) for _ in range(SONG)] if tab else []
                fb = [(k, ex.submit(an_toan, tao_bjt, kb, *k)) for k in bs]
                het = False
                for f in fc:
                    try: shadow.them(ks['cau'], f.result() or [])
                    except HetLuot: nghi = True; print('shadow: model tốt hết lượt, nghỉ', flush=True)
                for (cap, phan), f in fb:
                    try: ds = f.result()
                    except HetLuot: het = True; continue
                    for q in ds or []:
                        kb['q'].append({'id': f'b{so_moi(kb["q"], "b")}', 'cap': cap, 'phan': phan, **q})
                ghi(shadow.F, ks); ghi(FB, kb); print('shadow:', len(ks['cau']), 'bjt:', len(kb['q']), flush=True)
                if het: raise HetLuot()
    except HetLuot:
        print('Dừng: hết lượt Gemini của lần chạy này', flush=True)
    print('Kho:', len(ks['cau']), 'câu shadowing,', len(kb['q']), 'câu BJT', flush=True)
