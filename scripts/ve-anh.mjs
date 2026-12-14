// Vẽ ảnh 9:16 cho mọi bài trong src/data/dang.json và ghi danh sách anh-dang/ds.json (cho Klipo lấy đăng).
// Chạy sau `npm run build`: node scripts/ve-anh.mjs [thư mục ra, mặc định dist]
// Bài không đổi so với lần trước thì tải lại ảnh cũ từ web thay vì vẽ lại (nhanh hơn nhiều).
// Cần Chrome trên máy (máy chạy GitHub ubuntu-latest có sẵn).
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { chromium } from 'playwright-core';
import { trangCua } from './mau-anh.mjs';

const WEB = process.env.WEB || 'https://duongkieu4409.github.io/doc-nhat/';
const RA = process.argv[2] || 'dist';
const CU = process.env.DS_CU || WEB + 'anh-dang/ds.json'; // danh sách lần trước
const kho = JSON.parse(readFileSync(process.env.KHO || 'src/data/dang.json', 'utf8'));
mkdirSync(`${RA}/anh-dang`, { recursive: true });
const MAU = createHash('sha1').update(readFileSync(new URL('./mau-anh.mjs', import.meta.url))).digest('hex').slice(0, 6);
const bam = (b) => createHash('sha1').update(MAU + JSON.stringify(b)).digest('hex').slice(0, 8);

// Ngày theo giờ Nhật
const ngay = (d) => new Date(d.getTime() + 9 * 3600e3).toISOString().slice(0, 10);
const cong = (s, n) => ngay(new Date(Date.parse(s + 'T00:00:00+09:00') + n * 864e5));
const thu = (s) => new Date(Date.parse(s + 'T12:00:00+09:00')).getUTCDay();
const LICH = { tv: [0, 1, 2, 3, 4, 5, 6], pb: [2, 5], kw: [0] }; // tv mỗi ngày, pb thứ 3 và 6, kw chủ nhật
const THU_TU = { tv: 1, pb: 2, kw: 3 };

const cu = await fetch(CU).then((r) => (r.ok ? r.json() : { bai: [] })).catch(() => ({ bai: [] }));
const cuTheoId = Object.fromEntries((cu.bai || []).map((x) => [x.id, x]));
const homNay = ngay(new Date());
const moi = [];
const browser = await chromium.launch({ channel: 'chrome' });
const page = await browser.newPage({ viewport: { width: 1080, height: 1920 } });
let ve = 0, giu = 0;

for (const loai of ['tv', 'pb', 'kw']) {
  let cuoi = null; // ngày gợi ý gần nhất đã xếp của loại này
  for (const b of kho[loai] || []) {
    const h = bam(b);
    const old = cuTheoId[b.id];
    const thuMuc = `anh-dang/${b.id}-${h}`;
    mkdirSync(`${RA}/${thuMuc}`, { recursive: true });
    const trang = trangCua(loai, b);
    const anh = trang.map((_, i) => `${WEB}${thuMuc}/${i + 1}.png`);
    let xong = false;
    if (old && old.hash === h && old.anh?.length === anh.length) {
      try {
        for (let i = 0; i < anh.length; i++) {
          const r = await fetch(anh[i]);
          if (!r.ok) throw new Error(r.status);
          writeFileSync(`${RA}/${thuMuc}/${i + 1}.png`, Buffer.from(await r.arrayBuffer()));
        }
        xong = true; giu++;
      } catch { /* tải không được thì vẽ lại */ }
    }
    if (!xong) {
      for (let i = 0; i < trang.length; i++) {
        await page.setContent(trang[i], { waitUntil: 'networkidle' });
        await page.evaluate(async () => {
          await document.fonts.ready;
          // Chữ dài quá thì thu nhỏ dần các khối cho vừa khung
          const k = document.querySelector('.k');
          let z = 1;
          while (k.scrollHeight > 1925 && z > 0.6) { z -= 0.03; for (const c of k.children) c.style.zoom = z; }
        });
        await page.screenshot({ path: `${RA}/${thuMuc}/${i + 1}.png` });
      }
      ve++;
    }
    // Ngày đăng gợi ý: giữ ngày cũ, bài mới xếp vào ngày trống kế tiếp theo lịch
    let g = old?.ngay_goi_y;
    if (!g) {
      g = cuoi ? cong(cuoi, 1) : homNay;
      while (!LICH[loai].includes(thu(g))) g = cong(g, 1);
    }
    cuoi = !cuoi || g > cuoi ? g : cuoi;
    const capGoc = b.cap || '';
    const tag = (capGoc.match(/#\S+/g) || []).slice(0, 5).join(' ');
    const loi = capGoc.replace(/#\S+/g, '').trim();
    const cauDau = (loi.match(/^[^.!?]+[.!?]?/) || [loi])[0].trim();
    moi.push({
      id: b.id, loai, hash: h, tieu: b.hook,
      anh, kich_thuoc: '1080x1920',
      cap_fb: capGoc, cap_tt: [cauDau, tag].filter(Boolean).join('\n'),
      dap_an: loai === 'tv' && b.do ? `${'ABC'[b.do.dap]}. ${b.do.chon[b.do.dap].replace(/\[([^:\]]+):[^\]]+\]/g, '$1')}` : undefined,
      ngay_goi_y: g, thu_tu: THU_TU[loai],
      sua: old && old.hash === h ? old.sua : new Date().toISOString(),
    });
  }
}
await browser.close();
moi.sort((a, b) => (a.ngay_goi_y + a.thu_tu < b.ngay_goi_y + b.thu_tu ? 1 : -1)); // mới trước
writeFileSync(`${RA}/anh-dang/ds.json`, JSON.stringify({ cap_nhat: new Date().toISOString(), bai: moi }, null, 1));
console.log(`Ảnh bài đăng: vẽ mới ${ve} bài, giữ ${giu} bài, tổng ${moi.length} bài`);
