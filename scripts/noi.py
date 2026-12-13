# Tạo src/data/jlpt/noi.json: từ hay dùng khi nói chuyện, đếm theo phụ đề phim và phim truyền hình tiếng Nhật.
# Nguồn: hermitdave/FrequencyWords (giấy phép MIT), danh sách tần suất từ phụ đề OpenSubtitles 2018.
# Danh sách đã tách đuôi động từ (言う → 言, 呆れる → 呆れ), nên web tra cả dạng bỏ chữ kana cuối.
# Chạy: python3 scripts/noi.py [file ja_full.txt đã tải sẵn]
import json, re, sys, urllib.request
URL = 'https://raw.githubusercontent.com/hermitdave/FrequencyWords/master/content/2018/ja/ja_full.txt'
NGUONG = 100  # số lần xuất hiện tối thiểu để tính là hay nói
CHU = re.compile(r'^[ぁ-んァ-ヶー一-龯々]{2,}$')
out = {}
chu = open(sys.argv[1], encoding='utf-8').read() if len(sys.argv) > 1 else urllib.request.urlopen(URL).read().decode('utf-8')
for l in chu.splitlines():
    p = l.split()
    if len(p) == 2 and int(p[1]) >= NGUONG and CHU.match(p[0]): out[p[0]] = int(p[1])
json.dump(out, open('src/data/jlpt/noi.json', 'w'), ensure_ascii=False, separators=(',', ':'))
print(len(out), 'từ')
