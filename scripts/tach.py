# Tách từ cho tab Câu thông dụng để chạm từ, bôi đen, tô vàng được như bài đọc:
#  src/data/cau-tach.json  { mã câu: câu đã tách, dạng [chữ:cách đọc:từ gốc] và dấu / giữa các cụm }
#  src/data/tu-cau.json    { từ: [cách đọc, Hán Việt, nghĩa] } cho các từ kho chung chưa có
# Từ thiếu nghĩa lấy ở danh sách JLPT trước, còn lại nhờ Gemini (không có khoá thì để lần sau).
import json, os, re, subprocess, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import jlpt
from jlpt import goi, doc, ghi, HetLuot
import fugashi

FT, FV = 'src/data/cau-tach.json', 'src/data/tu-cau.json'
KANJI = re.compile(r'[一-龯々〆ヶ]')
KANA = re.compile(r'[ぁ-ゟァ-ヿー]+')
DINH = ('助詞', '助動詞', '接尾辞')
hira = lambda s: ''.join(chr(ord(c) - 0x60) if 'ァ' <= c <= 'ヶ' else c for c in s)
tg = fugashi.Tagger()

def manh(j):
    """[漢字:よみ]かな → [(chữ, cách đọc)], mỗi chữ kana một mảnh"""
    out, i = [], 0
    for m in re.finditer(r'\[([^:\]]+):([^\]]+)\]', j):
        out += [(c, c) for c in j[i:m.start()]] + [(m[1], m[2])]; i = m.end()
    return out + [(c, c) for c in j[i:]]

def tach(j):
    ms = manh(j); chu = ''.join(s for s, _ in ms)
    ranh, p = {0: 0}, 0  # vị trí chữ → số mảnh, chỉ ở ranh giới mảnh
    for k, (s, _) in enumerate(ms): p += len(s); ranh[p] = k + 1
    gom, p, a, cho = [], 0, 0, []
    for w in tg(chu):
        p = chu.index(w.surface, p) + len(w.surface); cho.append(w)
        if p in ranh: gom.append((a, p, cho)); a, cho = p, []  # từ cắt ngang chữ có cách đọc thì gộp với từ sau
    cum, truoc = [], ''
    for a, b, ws in gom:
        s = chu[a:b]; f = ws[-1].feature; pos = ws[0].feature.pos1 or ''
        r = ''.join(x for _, x in ms[ranh[a]:ranh[b]])
        if KANJI.search(r) and s != r or r == s and KANJI.search(s): r = ''.join(hira(w.feature.kana or w.surface) for w in ws)  # câu gốc sót cách đọc
        go = ''.join(w.surface for w in ws[:-1]) + (f.orthBase or ws[-1].surface)
        that = pos in ('動詞', '形容詞', '副詞', '名詞', '形状詞', '感動詞', '連体詞', '接続詞') and f.pos2 not in ('非自立可能', '助動詞語幹', '数詞')
        if KANJI.search(s) or that and len(s) >= 2 and KANA.fullmatch(s): tok = f'[{s}:{r}]' if go == s else f'[{s}:{r}:{go}]'
        else: tok = s
        dau = pos == '補助記号' or not re.search(r'[\wぁ-ヿ一-龯]', s)
        so = f.pos2 == '数詞'
        noi = cum and (pos in DINH or dau or pos == '動詞' and f.pos2 == '非自立可能' and truoc != 'dau' or truoc == 'pre' or truoc == 'so' and pos in ('名詞', '接尾辞'))
        truoc = 'dau' if dau else 'so' if so else 'pre' if pos == '接頭辞' else ''
        if noi: cum[-1] += tok
        else: cum.append(tok)
    return '/'.join(cum)

def cac_cau():
    for c in doc('src/data/shadow.json', {}).get('cau', []): yield c['id'], c['j']; yield c['id'] + '-th', c['th']
    for c in doc('src/data/cau.json', {}).get('cau', []):
        yield c['id'], c['j']
        if c.get('dap'): yield c['id'] + '-dap', c['dap']['j']

goc = lambda m: [x[1] or x[0] for x in re.findall(r'\[([^:\]]+):[^:\]]*(?::([^\]]+))?\]', m)]
NGHIA = '''Soạn từ điển Nhật - Việt cho người Việt ở Nhật. Với mỗi từ (kèm một câu có từ đó), trả về JSON {"từ":["cách đọc hiragana","HÁN VIỆT viết hoa (không có chữ Hán thì để trống)","nghĩa tiếng Việt ngắn, 1 đến 3 nghĩa hay dùng"]}.
Nghĩa viết thường, không dùng gạch ngang dài. Giữ nguyên khoá, đủ mọi từ.
'''

if __name__ == '__main__':
    T = {k: tach(j) for k, j in cac_cau()}
    for k, j in cac_cau():  # tách sai làm đổi chữ hay cách đọc thì bỏ, web dùng câu gốc
        ten = lambda m: ''.join(x for _, x in manh(re.sub(r'\[([^:\]]+):([^:\]]+):[^\]]+\]', r'[\1:\2]', m.replace('/', ''))))
        if ten(T[k]) != ten(j) and not KANJI.search(re.sub(r'\[[^\]]+\]', '', j)): print('Tách lệch, bỏ:', k, T[k]); del T[k]
    ghi(FT, T)
    V = doc(FV, {}); co = set(json.loads(subprocess.run(['node', 'scripts/tu-co.mjs'], capture_output=True, text=True, check=True).stdout))
    vd = {}
    for m in T.values():
        for w in goc(m): vd.setdefault(w, re.sub(r'\[([^:\]]+):[^\]]*\]', r'\1', m).replace('/', ''))
    J = {x[0]: x for n in ('n2', 'n1') for x in doc(f'src/data/jlpt/{n}.json', [])}
    for w in vd:
        if w not in co and w not in V and w in J and J[w][3]: V[w] = [J[w][1] or w, J[w][2], J[w][3]]
    # Cụm cố định của tab 2 cũng là một mục tra được, cách đọc ghép từ furigana trong câu
    for c in doc('src/data/shadow.json', {}).get('cau', []):
        if c['t'] != 2 or c['k'] in co: continue
        r = c['k']
        for a, b in sorted(re.findall(r'\[([^:\]]+):([^\]]+)\]', c['j']), key=lambda x: -len(x[0])): r = r.replace(a, b)
        if KANA.fullmatch(r): V[c['k']] = [r, '', c['m']]
        else: print('Cụm chưa ghép được cách đọc:', c['k'], r)
    thieu = [w for w in vd if w not in co and w not in V]
    print(len(T), 'câu đã tách,', len(vd), 'từ, còn thiếu nghĩa', len(thieu), flush=True)
    if '--in' in sys.argv: print(json.dumps({w: vd[w] for w in thieu}, ensure_ascii=False, indent=0))
    try:
        for i in range(0, len(thieu) if jlpt.KEY else 0, 80):
            r = goi(NGHIA + json.dumps([[w, vd[w]] for w in thieu[i:i + 80]], ensure_ascii=False))
            for w in thieu[i:i + 80]:
                v = r.get(w) if isinstance(r, dict) else None
                if isinstance(v, list) and len(v) >= 3 and KANA.fullmatch(str(v[0])) and str(v[2]).strip(): V[w] = [str(x).strip() for x in v[:3]]
    except HetLuot: print('Hết lượt Gemini, từ còn lại để lần sau', flush=True)
    ghi(FV, V)
