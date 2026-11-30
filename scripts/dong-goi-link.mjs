// Tạo dist/app.html: bản trang để đăng lên claude.ai (không có thẻ html/head/body riêng)
import fs from 'fs';
const src = fs.readFileSync('dist/index.html', 'utf8');
const pick = (re) => [...src.matchAll(re)].map((m) => m[0].replace(/\s+crossorigin/g, '')).join('\n');
const out = [
  '<title>Đọc Nhật Mỗi Ngày</title>',
  '<meta name="claude:viewport-fit-sides" content="cover">',
  '<meta name="theme-color" content="#ECEEEA">',
  pick(/<link rel="preconnect"[^>]*>/g),
  pick(/<link rel="stylesheet"[^>]*>/g),
  '<div id="root"></div>',
  pick(/<script type="module"[^>]*><\/script>/g),
].join('\n');
fs.writeFileSync('dist/app.html', out + '\n');
console.log(out);
