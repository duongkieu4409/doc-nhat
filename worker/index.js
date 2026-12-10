// Cloudflare Worker cho tab Quét của web Đọc Nhật Mỗi Ngày
// GET  /quet?url=...  mở trang, tìm video trong trang (link video thì trả về chính nó)
// POST /them          {url, note} hoặc {may} (phụ đề video trong máy): xếp vào hàng đợi (KV)
// GET  /hang-doi      GitHub Actions (quy trình nhan-link.yml) lấy hàng đợi về, ghi nguon/ và video-may/
// POST /nhan          {ids} GitHub đã nhận: xoá khỏi hàng đợi, đánh dấu đang làm
// GET  /quet với link kênh: xếp việc lấy danh sách cho máy Mac; GET /kenh?id= web hỏi kết quả; POST /kenh-kq Mac gửi kết quả
// GET  /tien-do?ids=  trạng thái từng mã: cho (chờ GitHub nhận) hoặc dang (GitHub đang làm)
// Cần: KV tên Q, secret MA (mã người dùng nhập trên web). Không cần khoá GitHub.
const CHO_PHEP = ['https://duongkieu4409.github.io', 'http://localhost:5173'];
const VIDEO_HOST = /(^|\.)(youtube\.com|youtu\.be|tiktok\.com|facebook\.com|fb\.watch|instagram\.com|x\.com|twitter\.com|nicovideo\.jp|vimeo\.com|dailymotion\.com|tver\.jp)$/;

const cors = (o) => ({ 'Access-Control-Allow-Origin': CHO_PHEP.includes(o) ? o : CHO_PHEP[0], 'Access-Control-Allow-Headers': 'content-type,x-ma', 'Access-Control-Allow-Methods': 'GET,POST,OPTIONS', Vary: 'Origin' });
const json = (d, o, st = 200) => new Response(JSON.stringify(d), { status: st, headers: { 'content-type': 'application/json; charset=utf-8', ...cors(o) } });

// Mã theo giờ Nhật: 20261210-153012
const ma = () => new Date(Date.now() + 9 * 3600e3).toISOString().slice(0, 19).replace(/[-:]/g, '').replace('T', '-');
const tuyetDoi = (u, goc) => { try { return new URL(u.replace(/&amp;/g, '&'), goc).href; } catch { return null; } };
const meta = (h, k) => (h.match(new RegExp(`<meta[^>]+(?:property|name)=["']${k}["'][^>]*content=["']([^"']+)`, 'i')) || h.match(new RegExp(`<meta[^>]+content=["']([^"']+)["'][^>]+(?:property|name)=["']${k}["']`, 'i')) || [])[1];
const giai = (s) => (s || '').replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').trim();

// Link kênh (TikTok, YouTube): máy chủ bị chặn nên nhờ máy Mac ở nhà lấy danh sách video
const KENH = /tiktok\.com\/@[^/?#]+\/?(\?|#|$)|youtube\.com\/(@[^/?#]+|channel\/[^/?#]+|c\/[^/?#]+)(\/(videos|shorts|streams))?\/?(\?|#|$)/;
async function quet(env, url) {
  const u = new URL(url);
  if (KENH.test(url)) {
    const id = 'k-' + ma();
    await env.Q.put('q:' + id, JSON.stringify({ id, ts: Date.now(), kenh: url }));
    return { trang: url, kenh: id, ds: [] };
  }
  if (VIDEO_HOST.test(u.hostname)) return { trang: url, ds: [{ url, title: '', loai: 'video' }] };
  const r = await fetch(url, { headers: { 'user-agent': 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 Version/18.0 Mobile Safari/604.1', 'accept-language': 'ja,vi;q=0.8' }, redirect: 'follow' });
  const ct = r.headers.get('content-type') || '';
  if (/video|audio|mpegurl/i.test(ct) || /\.(mp4|m3u8|mp3|m4a|webm)(\?|$)/i.test(u.pathname)) return { trang: url, ds: [{ url, title: u.pathname.split('/').pop(), loai: 'file' }] };
  const h = (await r.text()).replace(/\\u002F/gi, '/').replace(/\\\//g, '/');
  const tieuDe = giai(meta(h, 'og:title') || (h.match(/<title[^>]*>([^<]*)/i) || [])[1]);
  const anh = tuyetDoi(meta(h, 'og:image') || '', url);
  const ds = new Map();
  const them = (link, title, loai) => { const l = tuyetDoi(link, url); if (l && !ds.has(l)) ds.set(l, { url: l, title: giai(title) || tieuDe, loai, anh }); };
  const ov = meta(h, 'og:video:secure_url') || meta(h, 'og:video:url') || meta(h, 'og:video');
  if (ov) them(ov, tieuDe, 'video');
  for (const m of h.matchAll(/<(?:video|source)[^>]+src=["']([^"']+)["']/gi)) them(m[1], '', 'file');
  for (const m of h.matchAll(/<iframe[^>]+src=["']([^"']+)["']/gi)) {
    const yt = m[1].match(/youtube(?:-nocookie)?\.com\/embed\/([\w-]{11})/);
    if (yt) them('https://www.youtube.com/watch?v=' + yt[1], '', 'video');
    else if (/player\.vimeo|tiktok\.com\/embed|facebook\.com\/plugins\/video|nicovideo|dailymotion/.test(m[1])) them(m[1], '', 'video');
  }
  // Link YouTube trong trang: video nhắc nhiều lần nhất (thường là video chính của bài) lên trước
  const dem = {};
  for (const m of h.matchAll(/(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([\w-]{11})/g)) dem[m[1]] = (dem[m[1]] || 0) + 1;
  const yts = Object.keys(dem).sort((a, b) => dem[b] - dem[a]).slice(0, 12);
  const ten = await Promise.all(yts.map((id) => fetch(`https://www.youtube.com/oembed?format=json&url=https://www.youtube.com/watch?v=${id}`).then((x) => (x.ok ? x.json() : {})).catch(() => ({}))));
  yts.forEach((id, i) => { if (ten[i].title) them('https://www.youtube.com/watch?v=' + id, ten[i].title, 'video'); const v = ds.get('https://www.youtube.com/watch?v=' + id); if (v) v.anh = `https://i.ytimg.com/vi/${id}/mqdefault.jpg`; });
  for (const m of h.matchAll(/["'](https?:[^"'\s]+?\.(?:mp4|m3u8)(?:\?[^"'\s]*)?)["']/gi)) them(m[1].replace(/\\\//g, '/'), '', 'file');
  // Không thấy gì: để yt-dlp trên máy chủ tự tìm trong trang
  if (!ds.size) them(url, tieuDe, 'trang');
  return { trang: url, tieuDe, ds: [...ds.values()].slice(0, 20) };
}

async function them(env, b) {
  if (b.may) {
    const id = String(b.may.id || ma()).replace(/[^\w-]/g, '');
    await env.Q.put('q:' + id, JSON.stringify({ id, may: { ...b.may, id } }));
    await env.Q.put('st:' + id, 'cho', { expirationTtl: 86400 * 3 });
    return { id };
  }
  if (!/^https?:\/\//.test(b.url || '')) throw new Error('Link không hợp lệ');
  const id = ma() + (b.so ? '-' + b.so : '');
  await env.Q.put('q:' + id, JSON.stringify({ id, ts: Date.now(), url: b.url, note: (b.note || '').replace(/\n/g, ' ').slice(0, 300) }));
  await env.Q.put('st:' + id, 'cho', { expirationTtl: 86400 * 3 });
  return { id };
}

async function hangDoi(env) {
  const { keys } = await env.Q.list({ prefix: 'q:' });
  return { ds: (await Promise.all(keys.map((k) => env.Q.get(k.name, 'json')))).filter(Boolean) };
}

async function nhan(env, ids) {
  await Promise.all((ids || []).map(async (id) => { await env.Q.delete('q:' + id); await env.Q.put('st:' + id, 'dang', { expirationTtl: 86400 * 3 }); }));
  return { ok: true };
}

// Máy Mac gửi danh sách video của kênh; web hỏi lại bằng mã k-...
async function kenhKq(env, b) {
  const id = String(b.id || '').replace(/[^\w-]/g, '');
  await env.Q.put('kq:' + id, JSON.stringify({ ds: (b.ds || []).slice(0, 300), loi: b.loi || '', ten: b.ten || '' }), { expirationTtl: 86400 * 7 });
  await env.Q.delete('q:' + id);
  return { ok: true };
}
async function kenh(env, id) {
  const kq = await env.Q.get('kq:' + id, 'json');
  return kq || { cho: true };
}
async function tienDo(env, ids) {
  const out = {};
  await Promise.all(ids.slice(0, 40).map(async (id) => { out[id] = (await env.Q.get('st:' + id)) || ''; }));
  return { st: out };
}

// Tài khoản của người dùng cho tab Quét: tự tạo lần đầu, mật khẩu băm PBKDF2 lưu trong KV.
// Đăng nhập đúng thì trả mã MA để web lưu trên máy.
const b64 = (u) => btoa(String.fromCharCode(...new Uint8Array(u)));
async function bam(mk, salt) {
  const k = await crypto.subtle.importKey('raw', new TextEncoder().encode(mk), 'PBKDF2', false, ['deriveBits']);
  return b64(await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: new TextEncoder().encode(salt), iterations: 100000 }, k, 256));
}
async function taiKhoan(env, path, b) {
  const tk = JSON.parse((await env.Q.get('tai-khoan')) || 'null');
  if (path === '/tai-khoan') return { co: !!tk };
  const ten = String(b.tk || '').trim().toLowerCase(), mk = String(b.mk || '');
  if (path === '/dang-ky') {
    if (tk) throw new Error('Đã có tài khoản, hãy đăng nhập');
    if (ten.length < 3 || mk.length < 6) throw new Error('Tên ít nhất 3 ký tự, mật khẩu ít nhất 6 ký tự');
    const salt = crypto.randomUUID();
    await env.Q.put('tai-khoan', JSON.stringify({ ten, salt, bam: await bam(mk, salt) }));
    return { ma: env.MA };
  }
  const kSai = 'sai:' + new Date().toISOString().slice(0, 10), sai = +(await env.Q.get(kSai)) || 0;
  if (sai >= 20) throw new Error('Sai quá nhiều lần hôm nay, mai thử lại');
  if (tk && ten === tk.ten && (await bam(mk, tk.salt)) === tk.bam) return { ma: env.MA };
  await env.Q.put(kSai, String(sai + 1), { expirationTtl: 172800 });
  throw new Error('Tên hoặc mật khẩu chưa đúng');
}

export default {
  async fetch(req, env) {
    const o = req.headers.get('origin') || '';
    if (req.method === 'OPTIONS') return new Response(null, { headers: cors(o) });
    const p = new URL(req.url);
    if (['/tai-khoan', '/dang-ky', '/dang-nhap'].includes(p.pathname)) {
      try { return json(await taiKhoan(env, p.pathname, req.method === 'POST' ? await req.json() : {}), o); }
      catch (e) { return json({ loi: String(e.message || e) }, o, 400); }
    }
    if (!env.MA || req.headers.get('x-ma') !== env.MA) return json({ loi: 'Cần đăng nhập lại ở tab Quét' }, o, 401);
    try {
      if (p.pathname === '/quet') return json(await quet(env, p.searchParams.get('url') || ''), o);
      if (p.pathname === '/them' && req.method === 'POST') return json(await them(env, await req.json()), o);
      if (p.pathname === '/hang-doi') return json(await hangDoi(env), o);
      if (p.pathname === '/nhan' && req.method === 'POST') return json(await nhan(env, (await req.json()).ids), o);
      if (p.pathname === '/kenh-kq' && req.method === 'POST') return json(await kenhKq(env, await req.json()), o);
      if (p.pathname === '/kenh') return json(await kenh(env, (p.searchParams.get('id') || '').replace(/[^\w-]/g, '')), o);
      if (p.pathname === '/tien-do') return json(await tienDo(env, (p.searchParams.get('ids') || '').split(',').filter(Boolean)), o);
      return json({ loi: 'Không có đường này' }, o, 404);
    } catch (e) {
      return json({ loi: String(e.message || e) }, o, 500);
    }
  },
};
