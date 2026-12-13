// Cloudflare Worker cho tab Quét của web Đọc Nhật Mỗi Ngày
// GET  /quet?url=...  mở trang, tìm video trong trang (link video thì trả về chính nó)
// POST /them          {url, note} hoặc {may} (phụ đề video trong máy): xếp vào hàng đợi (KV)
// GET  /hang-doi      GitHub Actions (quy trình nhan-link.yml) lấy hàng đợi về, ghi nguon/ và video-may/
// POST /nhan          {ids} GitHub đã nhận: xoá khỏi hàng đợi, đánh dấu đang làm
// Kênh: /quet với link kênh tạo bản ghi kenh:<slug> và xếp việc cho máy Mac; GET /kenh-ds; POST /kenh-sua, /them-nhieu;
// POST /kenh-kq (Mac gửi danh sách), /kenh-tu-dong (Mac xếp việc lấy video mới cho kênh lâu chưa cập nhật)
// GET  /tien-do?ids=  trạng thái từng mã: cho (chờ GitHub nhận) hoặc dang (GitHub đang làm)
// POST /tao         nhờ Gemini lấy từ vựng từ chữ, danh sách từ hoặc ảnh (tab Từ vựng PDF)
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
const KENH = /tiktok\.com\/@[^/?#]+\/?(\?|#|$)|youtube\.com\/(@[^/?#]+|channel\/[^/?#]+|c\/[^/?#]+)(\/(videos|shorts|streams))?\/?(\?|#|$)|facebook\.com\/[^/?#]+\/(videos|reels)\/?(\?|#|$)/;
// Mã kênh từ link: tt-nhk_news, yt-annnewsch, fb-fnn
function slugKenh(url) {
  const u = new URL(url), p = u.pathname.split('/').filter(Boolean);
  const nen = /tiktok/.test(u.hostname) ? 'tt' : /youtube/.test(u.hostname) ? 'yt' : 'fb';
  const ten = (p[0] === 'channel' || p[0] === 'c' ? p[1] : p[0]).replace(/^@/, '');
  return nen + '-' + ten.toLowerCase().replace(/[^\w.-]/g, '').slice(0, 60);
}
const NEN = { tt: 'TikTok', yt: 'YouTube', fb: 'Facebook' };
async function layKenh(env, slug) {
  const id = 'k-' + ma() + '-' + slug;
  await env.Q.put('q:' + id, JSON.stringify({ id, ts: Date.now(), kenh: (await env.Q.get('kenh:' + slug, 'json')).url, slug }));
  return id;
}
// Mỗi kênh một bản ghi: {slug, url, nen, ten, ds:[{url,title,anh,dur}], moi:[url], gui:{url:id}, capNhat, tuLam, cho}
async function taoKenh(env, url) {
  const slug = slugKenh(url), k = await env.Q.get('kenh:' + slug, 'json');
  if (!k) await env.Q.put('kenh:' + slug, JSON.stringify({ slug, url, nen: NEN[slug.slice(0, 2)], ten: slug.slice(3), ds: [], moi: [], gui: {}, capNhat: 0, tuLam: false, tao: Date.now() }));
  await suaKenh(env, slug, (x) => { x.cho = Date.now(); });
  await layKenh(env, slug);
  return slug;
}
async function suaKenh(env, slug, f) {
  const k = await env.Q.get('kenh:' + slug, 'json');
  if (!k) throw new Error('Không có kênh này');
  await f(k);
  await env.Q.put('kenh:' + slug, JSON.stringify(k));
  return k;
}
async function dsKenh(env) {
  const { keys } = await env.Q.list({ prefix: 'kenh:' });
  return { ds: (await Promise.all(keys.map((x) => env.Q.get(x.name, 'json')))).filter(Boolean).sort((a, b) => a.tao - b.tao) };
}
// Gửi nhiều video của kênh đi làm bài trong một lần
async function themNhieu(env, b) {
  const ids = {}, ds = (b.ds || []).slice(0, 150), goc = ma();
  for (let i = 0; i < ds.length; i++) {
    if (!/^https?:\/\//.test(ds[i].url || '')) continue;
    const id = goc + '-' + (i + 1);
    await env.Q.put('q:' + id, JSON.stringify({ id, ts: Date.now(), url: ds[i].url, note: (ds[i].title || '').replace(/\n/g, ' ').slice(0, 300) }));
    await env.Q.put('st:' + id, 'cho', { expirationTtl: 86400 * 3 });
    ids[ds[i].url] = id;
  }
  if (b.slug) await suaKenh(env, b.slug, (k) => { Object.assign(k.gui, ids); });
  return { ids };
}
// Máy Mac gọi định kỳ: kênh nào lâu chưa cập nhật (3 giờ) thì xếp việc lấy video mới
async function tuDong(env) {
  const { ds } = await dsKenh(env), q = (await hangDoi(env)).ds;
  let n = 0;
  for (const k of ds) {
    if (Date.now() - (k.capNhat || 0) < 3 * 3600e3 || q.some((x) => x.slug === k.slug)) continue;
    await layKenh(env, k.slug); n++;
  }
  return { n };
}
async function quet(env, url) {
  const u = new URL(url);
  if (KENH.test(url)) return { trang: url, kenh: await taoKenh(env, url), ds: [] };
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

// Máy Mac gửi danh sách video của kênh: gộp vào bản ghi kênh, đánh dấu video mới, tự làm bài nếu kênh bật
async function kenhKq(env, b) {
  const id = String(b.id || '').replace(/[^\w.-]/g, '');
  const job = await env.Q.get('q:' + id, 'json');
  await env.Q.delete('q:' + id);
  if (!job?.slug) return { ok: true };
  let moi = [];
  const k = await suaKenh(env, job.slug, (k) => {
    k.cho = 0;
    if (b.loi && !(b.ds || []).length) { k.loi = b.loi; return; }
    k.loi = '';
    const cu = new Set(k.ds.map((x) => x.url)), dauTien = !k.ds.length;
    const ds = (b.ds || []).slice(0, 300);
    moi = dauTien ? [] : ds.filter((x) => !cu.has(x.url)).map((x) => x.url);
    const giu = k.ds.filter((x) => !ds.some((y) => y.url === x.url));
    k.ds = [...ds, ...giu].slice(0, 400);
    k.moi = [...new Set([...moi, ...(k.moi || [])])];
    if (b.ten) k.ten = k.tenRieng || b.ten;
    k.capNhat = Date.now();
  });
  if (k.tuLam && moi.length) await themNhieu(env, { slug: k.slug, ds: k.ds.filter((x) => moi.includes(x.url) && !k.gui[x.url]) });
  return { ok: true };
}
async function kenhSua(env, b) {
  const slug = String(b.slug || '');
  if (b.xoa) { await env.Q.delete('kenh:' + slug); return { ok: true }; }
  if (b.lay) { await suaKenh(env, slug, (k) => { k.cho = Date.now(); }); await layKenh(env, slug); return { ok: true }; }
  return { kenh: await suaKenh(env, slug, (k) => {
    if (typeof b.tuLam === 'boolean') k.tuLam = b.tuLam;
    if (b.ten) { k.ten = String(b.ten).slice(0, 60); k.tenRieng = k.ten; }
    if (b.daXem) k.moi = [];
  }) };
}
// Tiến độ: st:<id> là trạng thái chung (cho, dang); td:<id> là {buoc: tai|chep|dich|xong, pct 0-100, ct, t} do Mac và GitHub báo.
// mac: lần cuối máy Mac hỏi hàng đợi (ghi tối đa 10 phút một lần vì KV miễn phí chỉ cho 1000 lượt ghi mỗi ngày).
async function tienDo(env, ids, coTd) {
  const st = {}, td = {};
  await Promise.all(ids.slice(0, 40).map(async (id) => {
    st[id] = (await env.Q.get('st:' + id)) || '';
    if (coTd) { const x = await env.Q.get('td:' + id, 'json'); if (x) td[id] = x; }
  }));
  return { st, td, mac: +(await env.Q.get('mac')) || 0 };
}
async function baoTienDo(env, b) {
  const id = String(b.id || '').replace(/[^\w.-]/g, '');
  if (!id) throw new Error('Thiếu mã video');
  await env.Q.put('td:' + id, JSON.stringify({ buoc: String(b.buoc || ''), pct: Math.max(0, Math.min(100, +b.pct || 0)), ct: String(b.ct || '').slice(0, 160), t: Date.now() }), { expirationTtl: 86400 * 3 });
  return { ok: true };
}
async function macSong(env) {
  if (Date.now() - (+(await env.Q.get('mac')) || 0) > 540e3) await env.Q.put('mac', String(Date.now()));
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


// POST /tao {loai:'chu'|'tu'|'anh', chu, anh (base64), mime}: nhờ Gemini lấy từ vựng (và câu) cho tab Từ vựng PDF > Tự tạo
// Cần secret GEMINI_API_KEY
const MODELS = ['gemini-3.8-flash', 'gemini-3.5-flash-lite', 'gemini-3.1-flash-lite'];
const LUAT = 'Mỗi từ: w (dạng từ điển), r (hiragana, rỗng nếu w toàn kana), hv (âm Hán Việt VIẾT HOA, rỗng nếu không có kanji), m (1 đến 3 nghĩa tiếng Việt ngắn, cách nhau dấu phẩy). ';
async function tao(env, b) {
  if (!env.GEMINI_API_KEY) throw new Error('Máy chủ chưa có khoá Gemini');
  const loai = b.loai, chu = String(b.chu || '').slice(0, 12000);
  let hoi, parts = [];
  if (loai === 'tu') hoi = 'Danh sách từ tiếng Nhật dưới đây (mỗi dòng một từ). Trả JSON {"tu":[...]} đúng thứ tự, giữ mọi từ. ' + LUAT + '\n\n' + chu;
  else hoi = (loai === 'anh' ? 'Đọc chữ tiếng Nhật trong ảnh. ' : 'Đoạn tiếng Nhật dưới đây. ')
    + 'Trả JSON {"tu":[...],"cau":[...]}. "tu": mọi từ vựng đáng học từ trình độ N4 trở lên (bỏ trợ từ, từ quá cơ bản, tên riêng), không trùng, theo thứ tự xuất hiện. ' + LUAT
    + '"cau": từng câu trong bài, mỗi câu {"j": câu gốc, chữ Hán có cách đọc dạng [漢字:かんじ], "v": nghĩa tiếng Việt tự nhiên}.' + (loai === 'anh' ? '' : '\n\n' + chu);
  parts.push({ text: hoi });
  if (loai === 'anh') parts.push({ inline_data: { mime_type: b.mime || 'image/jpeg', data: String(b.anh || '') } });
  let loi = '';
  for (const m of MODELS) {
    const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${m}:generateContent?key=${env.GEMINI_API_KEY}`, {
      method: 'POST', headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ contents: [{ parts }], generationConfig: { responseMimeType: 'application/json', temperature: 0.2 } }),
    });
    if (!r.ok) { loi = r.status === 429 ? 'Gemini hết lượt hôm nay, mai thử lại' : 'Gemini lỗi ' + r.status; continue; }
    const d = await r.json();
    try { const x = JSON.parse(d.candidates[0].content.parts.map((p) => p.text || '').join('')); return { tu: x.tu || [], cau: x.cau || [] }; }
    catch { loi = 'Gemini trả lời lạ'; }
  }
  throw new Error(loi);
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
      if (p.pathname === '/tao' && req.method === 'POST') return json(await tao(env, await req.json()), o);
      if (p.pathname === '/them' && req.method === 'POST') return json(await them(env, await req.json()), o);
      if (p.pathname === '/hang-doi') { if (/may-nha/.test(req.headers.get('user-agent') || '')) await macSong(env); return json(await hangDoi(env), o); }
      if (p.pathname === '/tien-do-bao' && req.method === 'POST') return json(await baoTienDo(env, await req.json()), o);
      if (p.pathname === '/nhan' && req.method === 'POST') return json(await nhan(env, (await req.json()).ids), o);
      if (p.pathname === '/kenh-kq' && req.method === 'POST') return json(await kenhKq(env, await req.json()), o);
      if (p.pathname === '/kenh-ds') return json(await dsKenh(env), o);
      if (p.pathname === '/kenh-sua' && req.method === 'POST') return json(await kenhSua(env, await req.json()), o);
      if (p.pathname === '/them-nhieu' && req.method === 'POST') return json(await themNhieu(env, await req.json()), o);
      if (p.pathname === '/kenh-tu-dong' && req.method === 'POST') return json(await tuDong(env), o);
      if (p.pathname === '/tien-do') return json(await tienDo(env, (p.searchParams.get('ids') || '').split(',').filter(Boolean), p.searchParams.has('td')), o);
      return json({ loi: 'Không có đường này' }, o, 404);
    } catch (e) {
      return json({ loi: String(e.message || e) }, o, 500);
    }
  },
};
