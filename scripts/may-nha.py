# Chạy nền trên máy Mac ở nhà: lấy link mới từ tab Quét (Cloudflare Worker), tải video bằng mạng nhà
# (YouTube, TikTok chặn máy chủ GitHub nhưng không chặn mạng nhà), đẩy video lên nhánh am-thanh,
# ghi nguon/<mã>.md lên main rồi gọi quy trình "Lam phu de video" để GitHub chép lời và dịch.
# Cần: yt-dlp, gh (đã đăng nhập), file ~/.doc-nhat-ma.txt (mã máy chủ quét).
import base64, json, os, subprocess, sys, tempfile, time, urllib.request
from pathlib import Path

REPO = 'duongkieu4409/doc-nhat'
URL = 'https://doc-nhat-quet.duongkieu4409.workers.dev'
MA = (Path.home() / '.doc-nhat-ma.txt').read_text().strip()
COOKIE = Path.home() / '.yt-cookies.txt'
TOI_DA = 1200  # giây
PATH = os.environ.get('PATH', '') + ':/opt/homebrew/bin:/usr/local/bin:/Library/Frameworks/Python.framework/Versions/Current/bin'
ENV = {**os.environ, 'PATH': PATH}

def log(*a): print(time.strftime('%m-%d %H:%M:%S'), *a, flush=True)
def run(*a, **k): return subprocess.run(a, capture_output=True, text=True, env=ENV, **k)

def api(path, body=None):
    req = urllib.request.Request(URL + path, json.dumps(body).encode() if body is not None else None,
                                 {'x-ma': MA, 'content-type': 'application/json', 'user-agent': 'doc-nhat-may-nha'})
    return json.load(urllib.request.urlopen(req, timeout=30))

def gh_put(path, data, branch, msg):
    """Ghi một file vào kho GitHub qua API (không cần bản sao kho trên máy)."""
    sha = run('gh', 'api', f'repos/{REPO}/contents/{path}?ref={branch}', '-q', '.sha').stdout.strip()
    body = {'message': msg, 'branch': branch, 'content': base64.b64encode(data).decode()}
    if sha: body['sha'] = sha
    with tempfile.NamedTemporaryFile('w', suffix='.json', delete=False) as f: json.dump(body, f)
    r = run('gh', 'api', '-X', 'PUT', f'repos/{REPO}/contents/{path}', '--input', f.name)
    os.unlink(f.name)
    if r.returncode: raise RuntimeError(f'Không ghi được {path}: {r.stderr[-200:]}')

def ytdlp(*a):
    r = run('yt-dlp', *a)
    if r.returncode and COOKIE.exists() and ('Sign in' in r.stderr or 'not a bot' in r.stderr):
        r = run('yt-dlp', '--cookies', str(COOKIE), *a)  # đăng nhập bằng tài khoản phụ của người dùng
    return r

def lam(x):
    i, url = x['id'], x['url']
    work = Path(tempfile.mkdtemp())
    r = ytdlp('-J', '--no-playlist', url)
    info = json.loads(r.stdout or '{}')
    if not info: raise RuntimeError('Không mở được link: ' + r.stderr.strip()[-200:])
    dur = info.get('duration') or 0
    if dur > TOI_DA: raise RuntimeError(f'Video dài {int(dur // 60)} phút, quá 20 phút')
    meta = {'url': url, 'title': info.get('title') or '', 'dur': dur, 'kenh': info.get('uploader') or info.get('channel') or '',
            'nen': info.get('extractor_key', ''), 'yt': info.get('id') if info.get('extractor_key') == 'Youtube' else None}
    subs = info.get('subtitles') or {}
    lang = next((k for k in subs if k == 'ja' or k.startswith('ja-')), None)
    if lang:
        ytdlp('--skip-download', '--no-playlist', '--write-subs', '--sub-langs', lang, '--sub-format', 'vtt', '-o', str(work / 's'), url)
        v = next(work.glob('s*.vtt'), None)
        if v: gh_put(f'vid/{i}.ja.vtt', v.read_bytes(), 'am-thanh', 'Them phu de goc')
    mp4 = work / 'v.mp4'
    ytdlp('--no-playlist', '-f', 'b[height<=480][ext=mp4]/bv*[height<=480]+ba/b[height<=480]/b', '-S', 'vcodec:h264,res:480',
          '--merge-output-format', 'mp4', '-o', str(mp4), url)
    if not mp4.exists(): raise RuntimeError('Không tải được video')
    if mp4.stat().st_size > 90e6: raise RuntimeError('Video nặng quá 90MB')
    gh_put(f'vid/{i}.mp4', mp4.read_bytes(), 'am-thanh', 'Them video tu may nha')
    gh_put(f'vid/{i}.info.json', json.dumps(meta, ensure_ascii=False).encode(), 'am-thanh', 'Them thong tin video')
    log(i, meta['title'][:40], f'{mp4.stat().st_size / 1e6:.1f}MB')

def vong():
    ds = [x for x in api('/hang-doi')['ds'] if x.get('url')]
    if not ds: return
    xong = []
    for x in ds:
        note = x.get('note', '')
        try: lam(x)
        except Exception as e:
            log(x['id'], 'lỗi:', e); note = (note + ' · ' if note else '') + 'Máy nhà: ' + str(e)[:150]
        gh_put(f'nguon/{x["id"]}.md', (x['url'] + '\n' + note + '\n').encode(), 'main', 'Them link tu tab Quet (may nha)')
        xong.append(x['id'])
    api('/nhan', {'ids': xong})  # file nguon/ mới trên main tự chạy quy trình Lam phu de video
    log('Đã gửi', len(xong), 'link')

if __name__ == '__main__':
    log('Bắt đầu')
    while True:
        try: vong()
        except Exception as e: log('Lỗi vòng:', e)
        if '--mot-lan' in sys.argv: break
        time.sleep(30)
