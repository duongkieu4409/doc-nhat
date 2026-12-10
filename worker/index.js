// Cloudflare Worker cho tab Quét của web Đọc Nhật Mỗi Ngày
// GET  /quet?url=...  mở trang, tìm video trong trang (link video thì trả về chính nó)
// POST /them          {url, note} ghi nguon/<mã>.md hoặc {may} ghi video-may/<mã>.json vào kho GitHub
// GET  /tien-do       link đang chờ làm và lần chạy gần nhất của quy trình "Lam phu de video"
// Biến môi trường (secret): GH_TOKEN (khoá GitHub chỉ cho kho doc-nhat), MA (mã người dùng nhập trên web)
const REPO = 'duongkieu4409/doc-nhat';
const CHO_PHEP = ['https://duongkieu4409.github.io', 'http://localhost:5173'];
const VIDEO_HOST = /(^|\.)(youtube\.com|youtu\.be|tiktok\.com|facebook\.com|fb\.watch|instagram\.com|x\.com|twitter\.com|nicovideo\.jp|vimeo\.com|dailymotion\.com|tver\.jp)$/;

const cors = (o) => ({ 'Access-Control-Allow-Origin': CHO_PHEP.includes(o) ? o : CHO_PHEP[0], 'Access-Control-Allow-Headers': 'content-type,x-ma', 'Access-Control-Allow-Methods': 'GET,POST,OPTIONS', Vary: 'Origin' });
const json = (d, o, st = 200) => new Response(JSON.stringify(d), { status: st, headers: { 'content-type': 'application/json; charset=utf-8', ...cors(o) } });

async function gh(env, path, init = {}) {
  const r = await fetch(`https://api.github.com/repos/${REPO}/${path}`, { ...init, headers: { authorization: `Bearer ${env.GH_TOKEN}`, accept: 'application/vnd.github+json', 'user-agent': 'doc-nhat-quet', ...(init.headers || {}) } });
  return r.ok ? r.json() : Promise.reject(new Error(`GitHub ${r.status}`));
}

// Mã theo giờ Nhật: 20261210-153012
const ma = () => new Date(Date.now() + 9 * 3600e3).toISOString().slice(0, 19).replace(/[-:]/g, '').replace('T', '-');
const b64 = (s) => { const u = new TextEncoder().encode(s); let x = ''; for (let i = 0; i < u.length; i += 8192) x += String.fromCharCode(...u.subarray(i, i + 8192)); return btoa(x); };
const tuyetDoi = (u, goc) => { try { return new URL(u.replace(/&amp;/g, '&'), goc).href; } catch { return null; } };
const meta = (h, k) => (h.match(new RegExp(`<meta[^>]+(?:property|name)=["']${k}["'][^>]*content=["']([^"']+)`, 'i')) || h.match(new RegExp(`<meta[^>]+content=["']([^"']+)["'][^>]+(?:property|name)=["']${k}["']`, 'i')) || [])[1];
const giai = (s) => (s || '').replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').trim();

async function quet(url) {
  const u = new URL(url);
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
  const id = ma() + (b.so ? '-' + b.so : '');
  if (b.may) {
    const v = { ...b.may, id: b.may.id || id };
    await gh(env, `contents/video-may/${v.id}.json`, { method: 'PUT', body: JSON.stringify({ message: 'Them phu de video trong may', content: b64(JSON.stringify(v)) }) });
    return { id: v.id };
  }
  if (!/^https?:\/\//.test(b.url || '')) throw new Error('Link không hợp lệ');
  const md = `${b.url}\n${(b.note || '').replace(/\n/g, ' ').slice(0, 300)}\n`;
  await gh(env, `contents/nguon/${id}.md`, { method: 'PUT', body: JSON.stringify({ message: 'Them link video tu tab Quet', content: b64(md) }) });
  return { id };
}

async function tienDo(env) {
  const [ng, vd, runs] = await Promise.all([
    gh(env, 'contents/nguon'), gh(env, 'contents/src/data/video').catch(() => []),
    gh(env, 'actions/workflows/video.yml/runs?per_page=1'),
  ]);
  const xong = new Set(vd.map((f) => f.name.replace(/\.json$/, '')));
  const cho = ng.filter((f) => f.name.endsWith('.md') && !f.name.startsWith('_')).map((f) => f.name.slice(0, -3)).filter((id) => !xong.has(id));
  const r = runs.workflow_runs?.[0];
  return { cho, chay: r ? { trang_thai: r.status, ket_qua: r.conclusion, luc: r.updated_at } : null };
}

export default {
  async fetch(req, env) {
    const o = req.headers.get('origin') || '';
    if (req.method === 'OPTIONS') return new Response(null, { headers: cors(o) });
    if (!env.MA || req.headers.get('x-ma') !== env.MA) return json({ loi: 'Sai mã. Nhập lại mã trong Cài đặt.' }, o, 401);
    const p = new URL(req.url);
    try {
      if (p.pathname === '/quet') return json(await quet(p.searchParams.get('url') || ''), o);
      if (p.pathname === '/them' && req.method === 'POST') return json(await them(env, await req.json()), o);
      if (p.pathname === '/tien-do') return json(await tienDo(env), o);
      return json({ loi: 'Không có đường này' }, o, 404);
    } catch (e) {
      return json({ loi: String(e.message || e) }, o, 500);
    }
  },
};
