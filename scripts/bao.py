# Báo tiến độ từng video về máy chủ quét (Cloudflare Worker) để tab Quét hiện %.
# Tổng 100%: tải video 0-30 (máy Mac), chép lời 30-75 (GitHub), dịch nghĩa 75-100 (Gemini).
# Không có QUET_URL, QUET_MA thì bỏ qua. Báo thưa (mỗi 15% hoặc 60 giây) vì KV miễn phí giới hạn lượt ghi.
import json, os, time, urllib.request

URL = os.environ.get('QUET_URL', '').rstrip('/')
MA = os.environ.get('QUET_MA', '')
_cu = {}

def bao(vid, buoc, pct, ct='', ngay=False):
    if not (URL and MA and vid): return
    pct = int(max(0, min(100, pct)))
    c = _cu.get(vid)
    if not ngay and c and c[0] == buoc and pct - c[1] < 15 and time.time() - c[2] < 60: return
    _cu[vid] = (buoc, pct, time.time())
    try:
        req = urllib.request.Request(URL + '/tien-do-bao', json.dumps({'id': vid, 'buoc': buoc, 'pct': pct, 'ct': ct}).encode(),
                                     {'x-ma': MA, 'content-type': 'application/json', 'user-agent': 'doc-nhat-github'})
        urllib.request.urlopen(req, timeout=10)
    except Exception as e:
        print('Không báo được tiến độ:', str(e)[:100], flush=True)
