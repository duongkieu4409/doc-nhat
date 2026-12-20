# Soạn kho src/data/shadow.json cho 2 tab nhỏ của "Câu thông dụng" (luyện shadowing, tầm N2 đến N1):
#  t=1 Phản xạ & sắc thái: rào đón, từ chối khéo, góp ý, phàn nàn nhẹ...
#  t=2 Cụm từ cố định: cặp từ, quán dụng người Việt hay ghép sai
# Model lấy từ MODEL bên dưới. Mỗi lượt gồm 2 lần gọi Gemini: 1 lần soạn, 1 lần soát lại. Câu không qua soát thì bỏ.
import json, os, random, re
from jlpt import goi

F = 'src/data/shadow.json'
TOI_DA = int(os.environ.get('TOI_DA_SHADOW', '500'))  # mỗi tab
LO = 12
# Chỉ dùng model tốt: model lite viết câu gượng và tự soát vẫn để lọt. Hết lượt thì nghỉ, hôm sau soạn tiếp
MODEL = ['gemini-3.8-flash', 'gemini-3.5-flash']

CD = {
    1: ['Từ chối khéo', 'Nhắc việc', 'Góp ý', 'Phàn nàn nhẹ', 'Nhờ vả', 'Xin lỗi, giải thích', 'Kể chuyện xui', 'Động viên', 'Đổi hẹn', 'Hỏi dò', 'Không đồng ý', 'Lẩm bẩm'],
    2: ['Tập trung', 'Họp hành', 'Sự cố công việc', 'Điện thoại', 'Thói quen', 'Cơ thể, sức khoẻ', 'Cảm xúc', 'Quan hệ', 'Tiền bạc', 'Nhà cửa', 'Đi lại', 'Ăn uống'],
}
TINH_HUONG = ['đồ trong nhà hỏng', 'giặt giũ, phơi đồ', 'đổ rác, phân loại rác', 'điện nước ga mạng', 'chuyển nhà', 'côn trùng, nấm mốc', 'cảm cúm, ốm vặt', 'bỏng, đứt tay', 'ăn kiêng, cân nặng',
              'dị ứng phấn hoa', 'có em bé', 'chê khen món ăn', 'đặt đồ ăn về nhà', 'xe đạp, ô tô', 'lạc đường', 'quên đồ, mất đồ', 'động đất, bão', 'mua online, đổi trả', 'mỹ phẩm, da dẻ',
              'máy tính, điện thoại hỏng', 'cãi nhau, làm lành', 'cưới hỏi, đám tang', 'phỏng vấn, chuyển việc', 'phim, nhạc, game', 'lễ hội, Tết', 'đi khám bệnh', 'nha sĩ', 'hiệu thuốc', 'siêu thị, konbini',
              'quán ăn, izakaya', 'tàu trễ, tàu đông', 'hẹn hò', 'hạn chót', 'họp kéo dài', 'sếp giao việc gấp', 'người mới vào công ty', 'ca làm thêm', 'hàng xóm ồn', 'nấu ăn', 'mua quần áo', 'cắt tóc',
              'trường của con', 'nhóm LINE', 'du lịch, onsen', 'thủ tục ở phường', 'ngủ không đủ', 'tiết kiệm tiền', 'tập gym', 'bố mẹ già', 'thú cưng', 'đặt chỗ, huỷ chỗ', 'làm việc ở nhà', 'gửi nhầm mail',
              'mượn đồ, trả đồ', 'chia tiền ăn', 'dọn nhà cuối năm', 'mất ngủ vì nóng', 'ô để quên', 'hàng xếp dài', 'quà cáp']
TAM_TRANG = ['mệt rã', 'áy náy', 'hơi bực', 'ngại', 'sốt ruột', 'tiếc', 'bối rối', 'nhẹ cả người', 'chán nản', 'buồn cười', 'lo lo', 'bình thản']
BOI_CANH = ['sáng sớm', 'giữa trưa nắng gắt', 'chiều mưa', 'đêm muộn', 'ngày gió lạnh', 'mùa mưa ẩm', 'cuối tuần', 'cuối năm bận rộn', 'ngay trước giờ về', 'trên đường đi']

CHUNG = '''Bạn là một người Nhật trưởng thành, 30 đến 35 tuổi, vốn từ phong phú, đang nói chuyện thật hoặc lẩm bẩm về việc hằng ngày. Người đọc là người Việt sống ở Nhật, trình độ N2 đến N1, dùng câu của bạn để luyện shadowing.

QUY TẮC CHO CÂU TIẾNG NHẬT "j":
1. Văn nói tự nhiên của người Nhật. Không viết câu sách giáo khoa, không viết câu người nước ngoài hay ghép. Lược chủ ngữ như người Nhật hay làm.
2. Cấm câu chỉ cần ghép từ vựng là ra, kiểu 外に出たとたん、眼鏡が真っ白に曇った。 Câu phải có sắc thái, cách rào đón hoặc quán dụng của người bản xứ.
3. 2 đến 3 vế nối ý tự nhiên, ngăn bằng dấu 、. Dài 28 đến 60 chữ, đọc được trong 1 hơi.
4. Mẫu nối ý có thể dùng: 〜はずなのに, 〜つもりだったんですが, 〜わけにもいかないし, 〜どころじゃなくて, 〜てたまらない, 〜かねない, 〜かと思いきや, 〜せいか, 〜あげく, 〜羽目になる, 〜わけじゃないんだけど, 〜かなって, 〜ちゃって. Mỗi câu tối đa 1 mẫu nặng kiểu luyện thi (あげく, 羽目になる, わけにはいかない, どころではない, かねない, かと思いきや, ざるを得ない, てたまらない). Cả lượt, mỗi mẫu nặng dùng tối đa 1 lần. Còn lại nối bằng けど, から, し, て, のに như nói thật.
5. Giọng "casual": nói với bạn, người nhà hoặc độc thoại, thể thường. Giọng "polite": です・ます mềm ở chỗ làm hoặc xã giao, không dùng kính ngữ nặng.
6. Mọi chữ Hán viết kèm cách đọc [漢字:よみ], ví dụ [話:はなし]が[噛:か]み[合:あ]わない. Không sót chữ Hán nào. Không ghi cách đọc cho kana. Không dùng chữ Latin.
7. Giữ một giọng từ đầu đến cuối câu. "polite" không kết bằng からさ, だよ, しようね. "casual" không có です, ます.
8. Đúng nghĩa của mẫu: 〜羽目になる chỉ dùng khi rơi vào việc không muốn (落ち着ける羽目になった là sai), 〜かねない chỉ dùng cho nguy cơ xấu. Không gắn mẫu vào câu cho có.
9. Các vế phải liên quan hợp lý với nhau, đúng một chuyện. Chuyện cho sẵn không hợp với kiểu câu thì được đổi chuyện.

TIẾNG VIỆT: đời thường, dịch thoát ý, không dịch từng chữ. Không gạch ngang dài, không emoji. Không khẳng định quá điều bạn chắc.
'''
RIENG = {
    1: '''TAB "PHẢN XẠ & SẮC THÁI". Độ khó nằm ở sắc thái, từ vựng có thể dễ. Dạy cách đưa đẩy, rào đón, giải thích lý do, phàn nàn nhẹ sao cho không cộc.
- "k": mẫu câu đáng học nhất trong câu. "m": nghĩa ngắn. "ng": "".
- "th": câu nói thẳng kiểu người Việt hay dịch ra, đúng ngữ pháp nhưng nghe cộc hoặc khô. "tv": nghĩa của câu đó.
- "gi": 2 đến 3 câu ngắn giải thích vì sao người Nhật nói vòng như vậy và câu "th" gây cảm giác gì. Nếu là câu độc thoại thì giải thích cảm xúc câu mang theo, câu "th" là cách nói khô khan.''',
    2: '''TAB "CỤM TỪ CỐ ĐỊNH". Mỗi câu xoay quanh 1 cụm cố định người Việt hay dịch thô thành sai (kiểu 気が散る, 話が噛み合わない, 身が入らない, 二度手間になる, 癖がつく). Cụm phải thông dụng và chỉ chọn cụm bạn chắc chắn.
- "k": cụm ở thể từ điển. "m": nghĩa ngắn. "ng": cách ghép, ví dụ "N に + 身が入らない".
- "th": cách ghép dễ nhầm. "tv": nói rõ cách đó là sai, hay là có thật nhưng khác nghĩa (khác thế nào). Không bịa lỗi: nếu cách ghép đó người Nhật có dùng thì phải ghi là khác nghĩa.
- "gi": 2 đến 3 câu ngắn về trợ từ, động từ đi cùng và khi nào dùng.''',
}
MAU = '''
Câu mẫu đúng độ khó (không chép lại):
{mau}

Soạn đúng {n} câu, mỗi câu theo một dòng sau. Tâm trạng và bối cảnh chỉ để gợi ý, không nhét vào câu nếu gượng:
{de}

Không dùng lại các cụm đã có: {da}.
Trả về JSON: {{"cau":[{{"so":1,"ai":"tình huống bằng tiếng Việt, tối đa 7 chữ","j":"","d":"đoạn của j chứa cụm chính, chép y nguyên cả ngoặc đọc","vn":"","k":"","m":"","ng":"","gi":"","th":"viết kèm [漢字:よみ]","tv":""}}]}}'''
SOAT = '''Bạn là biên tập viên người Nhật khó tính, giỏi tiếng Việt. Soát từng câu dành cho người Việt học N2 đến N1. Đánh rớt ("ok":false) nếu có 1 trong các lỗi:
- câu tiếng Nhật gượng, người Nhật không nói vậy, hoặc nhồi ngữ pháp
- cách đọc trong [漢字:よみ] sai
- câu quá dễ, không có sắc thái hay quán dụng gì đáng học
- nghĩa tiếng Việt sai, hoặc giọng "casual"/"polite" không khớp
- phần giải thích "gi", "ng", "tv" nói sai về tiếng Nhật, nhất là bảo sai một cách nói mà người Nhật vẫn dùng
Trả về JSON {"kq":[{"so":1,"ok":true,"loi":""}]}, đủ mọi câu.

'''
NANG = ['あげく', '羽目', 'わけにはいか', 'わけにもいか', 'どころではな', 'どころじゃな', 'てたまらな', 'かねない', 'かと思いきや', 'ざるを得', 'に越したこと']

s = lambda x: str(x or '').strip()
TRAN = lambda j: re.sub(r'\[([^:\]]+):[^\]]+\]', r'\1', j)
def jp(t): return re.sub(r'[ 　]+', '', s(t))
def furi_ok(j, latin=False): return bool(j) and '[' not in TRAN(j) and (latin or not re.search(r'[A-Za-z]', TRAN(j))) and all(re.fullmatch(r'[ぁ-ゟァ-ヿー]+', m) for m in re.findall(r'\[[^:\]]+:([^\]]+)\]', j))
def du_doc(j): return furi_ok(j) and not re.search(r'[一-龯々]', re.sub(r'\[[^\]]+\]', '', j))  # không sót chữ Hán nào thiếu cách đọc
def hai(j): t = re.sub(r'[、。…？！]', '', TRAN(j)); return {t[i:i + 2] for i in range(len(t) - 1)}
def giong(a, b): a, b = hai(a), hai(b); return len(a & b) / max(1, len(a | b))

def sach(x, t, g, cd):
    """Trả về câu đã làm sạch, hoặc None nếu sai mẫu"""
    c = {k: s(x.get(k)) for k in ('ai', 'vn', 'k', 'm', 'ng', 'gi', 'tv')}
    j, d, th = jp(x.get('j')), jp(x.get('d')), jp(x.get('th'))
    if not (du_doc(j) and du_doc(th)) or not all(c[k] for k in ('vn', 'k', 'm', 'gi', 'tv')): return None
    if not 25 <= len(TRAN(j)) <= 66 or '、' not in j: return None
    if sum(n in TRAN(j) for n in NANG) > 1: return None
    if t == 2 and not c['ng']: return None
    lich = re.search(r'です|ます|ました|まし[てょ]|ません|でしょう|ください', TRAN(j))
    if bool(lich) != (g == 'polite'): return None
    c['k'], c['ng'] = TRAN(c['k']), TRAN(c['ng']) if t == 2 else ''
    return {'t': t, 'g': g, 'cd': cd, 'ai': c['ai'], 'j': j, 'd': d if d in j else '', 'vn': c['vn'], 'k': c['k'], 'm': c['m'], 'ng': c['ng'], 'gi': c['gi'], 'th': th, 'tv': c['tv']}

def hop_le(c, kho, nang):
    """Chống trùng: cụm đã có, câu gần giống, mẫu nặng lặp quá 2 lần trong một lượt"""
    if any(c['k'] == x['k'] or giong(c['j'], x['j']) > .45 for x in kho): return False
    for n in NANG:
        if n in TRAN(c['j']):
            if nang.get(n, 0) >= 2: return False
            nang[n] = nang.get(n, 0) + 1
    return True

def chon_tab(kho):
    """Tab 1 đi trước: 2 phần Tab 1, 1 phần Tab 2. Tab nào đủ thì thôi"""
    dem = {t: sum(1 for c in kho if c['t'] == t) for t in (1, 2)}
    con = [t for t in (1, 2) if dem[t] < TOI_DA]
    return min(con, key=lambda t: dem[t] / (2 if t == 1 else 1)) if con else None

def ds(r, k): r = r.get(k) if isinstance(r, dict) else r; return [x for x in r if isinstance(x, dict)] if isinstance(r, list) else []

def tao(kho, t):
    """1 lượt soạn và soát, trả về các câu đạt (chưa có id)"""
    dem = {c: sum(1 for x in kho if x['t'] == t and x['cd'] == c) for c in CD[t]}
    cds = sorted(CD[t], key=lambda c: (dem[c], random.random()))
    cds = (cds * LO)[:LO]; giongs = ['casual', 'polite'] * (LO // 2); random.shuffle(giongs)
    ths = random.sample(TINH_HUONG, LO)
    de = [f'{i + 1}. giọng {giongs[i]}, kiểu "{cds[i]}", chuyện: {ths[i]}, tâm trạng: {random.choice(TAM_TRANG)}, bối cảnh: {random.choice(BOI_CANH)}' for i in range(LO)]
    cung = [c for c in kho if c['t'] == t]
    mau = '\n'.join(json.dumps({k: c[k] for k in ('j', 'd', 'vn', 'k', 'm', 'ng', 'gi', 'th', 'tv')}, ensure_ascii=False) for c in random.sample(cung[:6], min(3, len(cung))))
    da = '、'.join(c['k'] for c in cung)[-4000:] or 'chưa có'
    out = {}
    for x in ds(goi(CHUNG + RIENG[t] + MAU.format(mau=mau, n=LO, de='\n'.join(de), da=da), MODEL), 'cau'):
        try: i = int(x.get('so')) - 1
        except (TypeError, ValueError): continue
        if 0 <= i < LO and i not in out:
            c = sach(x, t, giongs[i], cds[i])
            if c: out[i] = c
    if not out: print('shadow: cả lượt sai mẫu', flush=True); return []
    r = goi(SOAT + json.dumps([{'so': i + 1, **{k: c[k] for k in ('g', 'ai', 'j', 'vn', 'k', 'm', 'ng', 'gi', 'th', 'tv')}} for i, c in out.items()], ensure_ascii=False), MODEL)
    dat = {str(x.get('so')) for x in ds(r, 'kq') if x.get('ok') is True}
    for x in ds(r, 'kq'):
        if x.get('ok') is not True: print('shadow rớt:', s(x.get('loi'))[:120], flush=True)
    print(f'shadow tab {t}: đúng mẫu {len(out)}/{LO}, qua soát {len(dat)}', flush=True)
    return [c for i, c in out.items() if str(i + 1) in dat]

def them(kho, moi):
    nang = {}
    for c in moi:
        if hop_le(c, kho, nang):
            kho.append({'id': f's{max([int(x["id"][1:]) for x in kho] + [0]) + 1}', **c})
