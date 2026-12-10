# Chạy nền trên máy Mac ở nhà: lấy link mới từ tab Quét (Cloudflare Worker), tải video bằng mạng nhà
# (YouTube, TikTok chặn máy chủ GitHub nhưng không chặn mạng nhà), đẩy video lên nhánh am-thanh,
# ghi nguon/<mã>.md lên main rồi gọi quy trình "Lam phu de video" để GitHub chép lời và dịch.
# Cần: yt-dlp, gh (đã đăng nhập), file ~/.doc-nhat-ma.txt (mã máy chủ quét).
import base64, json, os, re, ssl, subprocess, sys, tempfile, time, urllib.request
from pathlib import Path

REPO = 'duongkieu4409/doc-nhat'
URL = 'https://doc-nhat-quet.duongkieu4409.workers.dev'
MA = (Path.home() / '.doc-nhat-ma.txt').read_text().strip()
COOKIE = Path.home() / '.yt-cookies.txt'
TOI_DA = 1200  # giây
PATH = os.environ.get('PATH', '') + ':/opt/homebrew/bin:/usr/local/bin:/Library/Frameworks/Python.framework/Versions/Current/bin'
ENV = {**os.environ, 'PATH': PATH}
try:
    import certifi; SSL = ssl.create_default_context(cafile=certifi.where())
except ImportError:
    SSL = ssl.create_default_context()

def log(*a): print(time.strftime('%m-%d %H:%M:%S'), *a, flush=True)
def run(*a, **k): return subprocess.run(a, capture_output=True, text=True, env=ENV, **k)

def api(path, body=None):
    req = urllib.request.Request(URL + path, json.dumps(body).encode() if body is not None else None,
                                 {'x-ma': MA, 'content-type': 'application/json', 'user-agent': 'doc-nhat-may-nha'})
    return json.load(urllib.request.urlopen(req, timeout=30, context=SSL))

def gh_put(path, data, branch, msg):
    """Ghi một file vào kho GitHub qua API (không cần bản sao kho trên máy)."""
    sha = run('gh', 'api', f'repos/{REPO}/contents/{path}?ref={branch}', '-q', '.sha').stdout.strip()
    body = {'message': msg, 'branch': branch, 'content': base64.b64encode(data).decode()}
    if sha: body['sha'] = sha
    with tempfile.NamedTemporaryFile('w', suffix='.json', delete=False) as f: json.dump(body, f)
    r = run('gh', 'api', '-X', 'PUT', f'repos/{REPO}/contents/{path}', '--input', f.name)
    os.unlink(f.name)
    if r.returncode: raise RuntimeError(f'Không ghi được {path}: {r.stderr[-200:]}')

KHO = Path.home() / 'Library/Application Support/doc-nhat-may/am'
def git(*a, check=True):
    r = run('git', '-C', str(KHO), *a)
    if check and r.returncode: raise RuntimeError('git ' + a[0] + ': ' + r.stderr[-200:])
    return r.stdout.strip()

def day_am(files, msg):
    """Đẩy file (video lớn) lên nhánh am-thanh bằng git mà không tải cả nhánh về: chỉ lấy cây thư mục, thêm blob mới."""
    if not (KHO / 'HEAD').exists() and not (KHO / '.git').exists():
        KHO.parent.mkdir(parents=True, exist_ok=True)
        r = run('git', 'clone', '--bare', '--filter=blob:none', '--depth', '1', '--single-branch', '--branch', 'am-thanh',
                f'https://github.com/{REPO}.git', str(KHO))
        if r.returncode: raise RuntimeError('git clone: ' + r.stderr[-200:])
    for lan in range(3):
        git('fetch', '-q', '--depth', '1', '--filter=blob:none', 'origin', 'am-thanh')
        env_idx = str(KHO / 'may-nha.index')
        os.environ['GIT_INDEX_FILE'] = env_idx; ENV['GIT_INDEX_FILE'] = env_idx
        try:
            git('read-tree', 'FETCH_HEAD')
            for path, data in files.items():
                p = subprocess.run(['git', '-C', str(KHO), 'hash-object', '-w', '--stdin'], input=data, capture_output=True, env=ENV)
                git('update-index', '--add', '--cacheinfo', f'100644,{p.stdout.decode().strip()},{path}')
            tree = git('write-tree')
            c = git('commit-tree', tree, '-p', 'FETCH_HEAD', '-m', msg)
        finally:
            os.environ.pop('GIT_INDEX_FILE', None); ENV.pop('GIT_INDEX_FILE', None)
        if run('git', '-C', str(KHO), 'push', '-q', 'origin', f'{c}:refs/heads/am-thanh').returncode == 0:
            return
        time.sleep(5)
    raise RuntimeError('Không đẩy được video lên nhánh am-thanh')

_bao = {}
def bao(vid, buoc, pct, ct='', ngay=False):
    """Báo % về tab Quét (tải video là 0-30% của cả quá trình). Báo thưa vì KV miễn phí giới hạn lượt ghi."""
    c = _bao.get(vid)
    if not ngay and c and pct - c[0] < 10 and time.time() - c[1] < 30: return
    _bao[vid] = (pct, time.time())
    try: api('/tien-do-bao', {'id': vid, 'buoc': buoc, 'pct': int(pct), 'ct': ct})
    except Exception as e: log('Không báo được tiến độ:', e)

def tai_co_tien_do(vid, *a):
    """Tải video bằng yt-dlp, đọc dòng [download] xx% để báo tiến độ."""
    def chay(extra):
        p = subprocess.Popen(['yt-dlp', *extra, '--newline', *a], stdout=subprocess.PIPE, stderr=subprocess.STDOUT, text=True, env=ENV)
        cao, out = 0, []
        for dong in p.stdout:
            out.append(dong)
            m = re.search(r'\[download\]\s+([\d.]+)%.*?(?:ETA\s+([\d:]+))?\s*$', dong)
            if m:
                cao = max(cao, float(m.group(1)))
                bao(vid, 'tai', 2 + 26 * cao / 100, 'Máy Mac đang tải: ' + str(int(cao)) + '%' + (' · còn ' + m.group(2) if m.group(2) else ''))
        p.wait()
        return p.returncode, ''.join(out[-20:])
    rc, err = chay([])
    if rc and COOKIE.exists() and ('Sign in' in err or 'not a bot' in err):
        rc, err = chay(['--cookies', str(COOKIE)])
    return rc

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
    files = {}
    subs = info.get('subtitles') or {}
    lang = next((k for k in subs if k == 'ja' or k.startswith('ja-')), None)
    if lang:
        ytdlp('--skip-download', '--no-playlist', '--write-subs', '--sub-langs', lang, '--sub-format', 'vtt', '-o', str(work / 's'), url)
        v = next(work.glob('s*.vtt'), None)
        if v: files[f'vid/{i}.ja.vtt'] = v.read_bytes()
    mp4 = work / 'v.mp4'
    bao(i, 'tai', 1, 'Máy Mac bắt đầu tải', True)
    tai_co_tien_do(i, '--no-playlist', '-f', 'b[height<=480][ext=mp4]/bv*[height<=480]+ba/b[height<=480]/b', '-S', 'vcodec:h264,res:480',
          '--merge-output-format', 'mp4', '-o', str(mp4), url)
    if not mp4.exists(): raise RuntimeError('Không tải được video')
    if mp4.stat().st_size > 90e6: raise RuntimeError('Video nặng quá 90MB')
    files[f'vid/{i}.mp4'] = mp4.read_bytes()
    files[f'vid/{i}.info.json'] = json.dumps(meta, ensure_ascii=False).encode()
    bao(i, 'tai', 28, 'Đang đưa video lên GitHub', True)
    day_am(files, 'Them video tu may nha')
    bao(i, 'tai', 30, 'Đã tải xong, chờ GitHub chép lời', True)
    log(i, meta['title'][:40], f'{mp4.stat().st_size / 1e6:.1f}MB')

def kenh(x):
    """Lấy danh sách video của kênh (tối đa 100 video mới nhất) gửi về máy chủ cho web hiện."""
    r = ytdlp('--flat-playlist', '-I', '1:100', '-J', x['kenh'])
    d = json.loads(r.stdout or '{}')
    ds = []
    for e in d.get('entries') or []:
        u = e.get('url') or ''
        if not u.startswith('http'): u = 'https://www.youtube.com/watch?v=' + e.get('id', '')
        th = e.get('thumbnails') or []
        anh = th[0].get('url') if th and e.get('ie_key') == 'TikTok' else (f"https://i.ytimg.com/vi/{e.get('id')}/mqdefault.jpg" if 'youtu' in u else '')
        ds.append({'url': u, 'title': (e.get('title') or e.get('description') or '')[:120], 'loai': 'video', 'anh': anh, 'dur': e.get('duration') or 0})
    ten = d.get('channel') or (d['entries'][0].get('channel') if d.get('entries') else '') or d.get('title') or ''
    api('/kenh-kq', {'id': x['id'], 'ds': ds, 'ten': ten, 'loi': '' if ds else 'Không lấy được video của kênh: ' + r.stderr.strip()[-150:]})
    log(x['id'], 'kênh', ten, len(ds), 'video')

def vong():
    ds = api('/hang-doi')['ds']
    # Việc lấy danh sách kênh trước (người dùng đang chờ trên web), rồi tải từng video.
    # Làm xong video nào báo máy chủ ngay video đó, nên tắt Mac giữa chừng thì lần sau làm tiếp phần còn lại.
    for x in [x for x in ds if x.get('kenh')]:
        try: kenh(x)
        except Exception as e: log(x['id'], 'lỗi kênh:', e)
    for x in sorted([x for x in ds if x.get('url')], key=lambda x: x['id']):
        note = x.get('note', '')
        try: lam(x)
        except Exception as e:
            log(x['id'], 'lỗi:', e); note = (note + ' · ' if note else '') + 'Máy nhà: ' + str(e)[:150]
        gh_put(f'nguon/{x["id"]}.md', (x['url'] + '\n' + note + '\n').encode(), 'main', 'Them link tu tab Quet (may nha)')
        api('/nhan', {'ids': [x['id']]})  # file nguon/ mới trên main tự chạy quy trình Lam phu de video
        log('Đã gửi', x['id'])

if __name__ == '__main__':
    log('Bắt đầu')
    lan_kenh = 0
    while True:
        # Mỗi 30 phút nhờ máy chủ xếp việc lấy video mới cho các kênh đã lưu (kênh nào quá 3 giờ chưa cập nhật)
        if time.time() - lan_kenh > 1800:
            try: log('Kênh cần lấy video mới:', api('/kenh-tu-dong', {})['n']); lan_kenh = time.time()
            except Exception as e: log('Lỗi kênh tự động:', e)
        try: vong()
        except Exception as e: log('Lỗi vòng:', e)
        if '--mot-lan' in sys.argv: break
        time.sleep(15)
