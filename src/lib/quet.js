// Gọi Cloudflare Worker của tab Quét (mã nguồn trong worker/). Đăng nhập ở tab Quét thì mã máy chủ được lưu trong máy.
export const QUET_URL_MAC_DINH = 'https://doc-nhat-quet.duongkieu4409.workers.dev';
const K_URL = 'docnhat-quet-url', K_MA = 'docnhat-quet-ma';

export const quetCfg = () => ({ url: localStorage.getItem(K_URL) || QUET_URL_MAC_DINH, ma: localStorage.getItem(K_MA) || '' });
export const quetLuu = (url, ma) => { localStorage.setItem(K_URL, url.trim().replace(/\/$/, '')); localStorage.setItem(K_MA, ma.trim()); };

export async function quetApi(path, body) {
  const { url, ma } = quetCfg();
  const r = await fetch(url + path, body
    ? { method: 'POST', headers: { 'content-type': 'application/json', ...(ma && { 'x-ma': ma }) }, body: JSON.stringify(body) }
    : { headers: ma ? { 'x-ma': ma } : {} });
  const d = await r.json().catch(() => ({ loi: 'Máy chủ trả lời lạ (mã ' + r.status + ')' }));
  if (!r.ok || d.loi) throw new Error(d.loi || 'Lỗi ' + r.status);
  return d;
}
