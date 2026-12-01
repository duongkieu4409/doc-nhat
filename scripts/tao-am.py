# Tạo file âm thanh còn thiếu: python3 scripts/tao-am.py ds.json public/am
# Giọng Nanami và Keita của Microsoft Edge (miễn phí), nén mp3 32 kbps một kênh cho nhẹ
import asyncio, json, os, subprocess, sys, time
import edge_tts

VOICES = {'nanami': 'ja-JP-NanamiNeural', 'keita': 'ja-JP-KeitaNeural'}
# CHI_GIONG=keita để chỉ tạo một giọng (chạy nhiều tiến trình song song)
if os.environ.get('CHI_GIONG'):
    VOICES = {k: v for k, v in VOICES.items() if k == os.environ['CHI_GIONG']}
items = json.load(open(sys.argv[1], encoding='utf-8'))
out = sys.argv[2]
sem = asyncio.Semaphore(int(os.environ.get('SONG_SONG', '8')))
# GIOI_HAN_GIAY: quá thời gian thì thôi tạo tiếp, lần chạy sau làm nốt
LIMIT = float(os.environ.get('GIOI_HAN_GIAY', '0'))
START = time.time()
done = fail = 0

async def one(vdir, voice, h, t):
    global done, fail
    dst = os.path.join(out, vdir, h + '.mp3')
    if os.path.exists(dst):
        return
    async with sem:
        if LIMIT and time.time() - START > LIMIT:
            return
        for attempt in range(4):
            try:
                buf = b''
                async for c in edge_tts.Communicate(t, voice).stream():
                    if c['type'] == 'audio':
                        buf += c['data']
                if not buf:
                    raise RuntimeError('rỗng')
                p = await asyncio.create_subprocess_exec(
                    'ffmpeg', '-loglevel', 'error', '-y', '-i', 'pipe:0', '-ac', '1', '-b:a', '32k', dst,
                    stdin=subprocess.PIPE)
                await p.communicate(buf)
                if p.returncode != 0:
                    raise RuntimeError('ffmpeg lỗi')
                done += 1
                if done % 200 == 0:
                    print('đã tạo', done, flush=True)
                return
            except Exception as e:
                await asyncio.sleep(2 * (attempt + 1))
        fail += 1
        print('LỖI', vdir, h, t[:30], flush=True)

async def main():
    for v in VOICES:
        os.makedirs(os.path.join(out, v), exist_ok=True)
    await asyncio.gather(*(one(v, VOICES[v], it['h'], it['t']) for v in VOICES for it in items))
    print('xong: tạo mới', done, 'lỗi', fail)

asyncio.run(main())
