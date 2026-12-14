// Mẫu ảnh "Sổ tay" 9:16 (1080x1920) cho bài đăng TikTok, Facebook.
// trangCua(loai, bai) trả về danh sách trang HTML; scripts/ve-anh.mjs chụp từng trang thành PNG.
// Lề an toàn TikTok: trên 150px, dưới 170px, phải 140px (chỗ nút tim, bình luận).

const esc = (t = '') => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
// [漢字:よみ] → ruby
const R = (t = '') => esc(t).replace(/\[([^:\]]+):([^\]]+)\]/g, '<ruby>$1<rt>$2</rt></ruby>');
const tu = (x) => (x.r && x.r !== x.w ? `<ruby>${esc(x.w)}<rt>${esc(x.r)}</rt></ruby>` : esc(x.w));
// Chữ tiếng Việt có lẫn từ tiếng Nhật của bài: thêm furigana cho các từ đó
function chen(t = '', ds = []) {
  const co = ds.filter((x) => x.w && t.includes(x.w)).sort((a, b) => b.w.length - a.w.length);
  if (!co.length) return esc(t);
  const re = new RegExp('(' + co.map((x) => x.w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|') + ')');
  return t.split(re).map((p, i) => (i % 2 ? `<span class="jp">${tu(co.find((x) => x.w === p))}</span>` : esc(p))).join('');
}
const GHIM = ['', ' x', ' l'];
const chan = (trai = 'Đọc Nhật Mỗi Ngày', phai = 'Vuốt →') => `<div class="chan"><span>${trai}</span><span>${phai}</span></div>`;
const bang = '<i class="bd"></i><i class="bd x"></i>';

export const CSS = `
*{box-sizing:border-box;margin:0;padding:0}
html,body{width:1080px;height:1920px;overflow:hidden}
.k{width:1080px;height:1920px;position:relative;overflow:hidden;display:flex;flex-direction:column;justify-content:space-between;gap:24px;padding:150px 140px 170px 70px;background:#fffdf6;font-family:"Mali","Yusei Magic";color:#2b2b2b}
.k::before{content:"";position:absolute;inset:0;background-image:linear-gradient(#e3eefb 2px,transparent 2px),linear-gradient(90deg,#e3eefb 2px,transparent 2px);background-size:54px 54px;z-index:0}
.k>*{position:relative;z-index:1}
.jp,ruby{font-family:"Yusei Magic"}
rt{font-family:"Yusei Magic";color:#e8590c}
.bd{position:absolute !important;width:200px;height:56px;background:rgba(255,183,77,.75);transform:rotate(-8deg);top:70px;left:40px}
.bd.x{background:rgba(116,192,252,.7);left:auto;right:170px;top:80px;transform:rotate(9deg)}
mark{background:linear-gradient(transparent 55%,#ffe066 55%);color:inherit}
.the{background:#fff;box-shadow:0 8px 20px rgba(0,0,0,.12)}
.ghim{position:absolute;top:-16px;right:24px;width:34px;height:34px;border-radius:50%;background:#fa5252;box-shadow:0 3px 0 #c92a2a}
.ghim.x{background:#4dabf7;box-shadow:0 3px 0 #1c7ed6}.ghim.l{background:#51cf66;box-shadow:0 3px 0 #2f9e44}
.chan{display:flex;justify-content:space-between;font:700 32px "Mali","Yusei Magic";color:#495057}
.dau-trang{display:flex;justify-content:space-between;font:700 34px "Mali","Yusei Magic"}.dau-trang span:last-child{color:#868e96}
.luu{padding:24px 32px;background:#fff9db;font:700 36px/1.5 "Mali","Yusei Magic";transform:rotate(-1deg)}.luu rt{font-size:15px}
h1{font:700 112px/1.15 "Mali","Yusei Magic"}h1 rt{font-size:30px}
h2{font:700 76px/1.25 "Mali","Yusei Magic"}h2 rt{font-size:24px}
.sub{font:600 46px/1.35 "Mali","Yusei Magic";color:#495057;margin-top:28px}
.nhan-nho{font:700 32px "Mali","Yusei Magic";color:#868e96;letter-spacing:.04em}
.chips{display:flex;flex-wrap:wrap;gap:50px 46px;justify-content:center;padding:0 10px}
.chip{padding:24px 42px;font-size:88px;position:relative;font-family:"Yusei Magic"}.chip rt{font-size:26px}
.chip:nth-child(odd){transform:rotate(-4deg)}.chip:nth-child(even){transform:rotate(3deg)}
.to{padding:34px 40px;display:flex;align-items:center;gap:36px;transform:rotate(-1deg)}
.to .w{font-size:150px;line-height:1.3;white-space:nowrap;flex:none;font-family:"Yusei Magic"}.to .w rt{font-size:32px}
.to .m{font:700 50px/1.25 "Mali","Yusei Magic";color:#1864ab}.to .hv{font:700 30px "Mali","Yusei Magic";color:#868e96;letter-spacing:.08em}
.to .tag{display:inline-block;font:700 28px "Mali","Yusei Magic";background:#2b2b2b;color:#fff;border-radius:999px;padding:4px 18px;margin-top:12px}
.lb{font:700 42px "Mali","Yusei Magic";margin-bottom:-6px}
.ds{display:grid;gap:20px}
.ds>div{background:#fff;border-radius:16px;padding:18px 30px;box-shadow:0 4px 12px rgba(0,0,0,.07);border-left:12px solid #ffd43b}
.ds>div:nth-child(5n+2){border-color:#74c0fc}.ds>div:nth-child(5n+3){border-color:#8ce99a}.ds>div:nth-child(5n+4){border-color:#faa2c1}.ds>div:nth-child(5n){border-color:#b197fc}
.ds b{font:700 33px "Mali","Yusei Magic";color:#e8590c}
.ds .jp{font-size:52px;line-height:1.7}.ds rt{font-size:20px}
.ds p{font:600 36px/1.35 "Mali","Yusei Magic";color:#495057}
.on{display:grid;gap:22px}
.on>div{display:flex;align-items:center;gap:30px;padding:28px 36px;border-radius:16px}
.on .jp{font-size:78px;line-height:1.5;white-space:nowrap}.on rt{font-size:22px}
.on .o{width:44px;height:44px;border:5px solid #2b2b2b;border-radius:8px;flex:none}
.on b{font:700 44px/1.3 "Mali","Yusei Magic";color:#1864ab}
.cau{padding:36px 40px;transform:rotate(-1deg)}
.cau .jp{font-size:64px;line-height:1.8}.cau rt{font-size:24px}
.cau p{font:600 40px/1.4 "Mali","Yusei Magic";color:#495057;margin-top:10px}
.chon{display:grid;gap:26px}
.chon>div{display:flex;align-items:center;gap:30px;padding:24px 36px;border-radius:18px;font-size:64px;line-height:1.6}.chon rt{font-size:22px}
.chon i{font:700 56px "Mali","Yusei Magic";font-style:normal;width:84px;height:84px;border-radius:50%;background:#ffe066;display:grid;place-items:center;flex:none}
.goi{font:700 44px/1.4 "Mali","Yusei Magic";text-align:center}
.khac{padding:22px 26px;text-align:center;font:700 44px "Mali","Yusei Magic";background:#2b2b2b;color:#fff;border-radius:16px;transform:rotate(-1deg)}
.khac mark{background:linear-gradient(transparent 55%,#e8590c 55%)}
.hai{display:grid;grid-template-columns:1fr 1fr;gap:30px;align-items:stretch}
.cot{border-radius:12px;overflow:hidden}.cot:first-child{transform:rotate(-1.5deg)}.cot:last-child{transform:rotate(1.5deg)}
.cot .dau{padding:24px 16px 18px;text-align:center;color:#fff}
.cot .dau .w{font-size:80px;line-height:1.4;font-family:"Yusei Magic"}.cot .dau rt{color:#fff;font-size:24px;opacity:.9}
.cot .dau .m{font:700 30px/1.3 "Mali","Yusei Magic"}
.cot .than{padding:18px 24px 30px}
.cot .khi{font:700 40px "Mali","Yusei Magic";padding:10px 0 16px;border-bottom:3px dashed #dee2e6;text-align:center}
.cot .khi span{display:block;font:700 26px "Mali","Yusei Magic";color:#868e96}
.cot .vd{margin-top:26px}
.cot .vd .jp{font-size:38px;line-height:1.7}.cot .vd rt{font-size:15px}
.cot .vd p{font:600 30px/1.35 "Mali","Yusei Magic";color:#495057}
.nho{padding:28px 34px;background:#fff9db;font:700 40px/1.6 "Mali","Yusei Magic";transform:rotate(1deg)}.nho rt{font-size:16px}
.thoai{display:grid;gap:30px}
.bong{max-width:88%;padding:22px 32px;border-radius:28px;position:relative}
.bong .ai{font:700 30px "Mali","Yusei Magic";color:#868e96}
.bong .jp{font-size:54px;line-height:1.7}.bong rt{font-size:20px}
.bong p{font:600 34px/1.35 "Mali","Yusei Magic";color:#495057}
.bong.A{background:#fff;border-bottom-left-radius:6px;box-shadow:0 6px 16px rgba(0,0,0,.1)}
.bong.B{background:#d3f9d8;justify-self:end;border-bottom-right-radius:6px;box-shadow:0 6px 16px rgba(0,0,0,.08)}
.tu3{display:grid;gap:28px}
.tu3>div{padding:26px 34px;border-radius:18px;position:relative}
.tu3 .w{font-size:72px;line-height:1.5;font-family:"Yusei Magic"}.tu3 .w rt{font-size:24px}
.tu3 .m{font:700 40px "Mali","Yusei Magic";color:#1864ab;margin-left:20px}
.tu3 .jp{font-size:46px;line-height:1.7}.tu3 .jp rt{font-size:18px}
.tu3 p{font:600 32px/1.35 "Mali","Yusei Magic";color:#495057}
`;

function trangTv(b) {
  const ds = b.tu || [];
  const n = ds.length;
  const bia = `${bang}<div><div class="nhan-nho">TỪ VỰNG KAIWA</div><h1 style="margin-top:24px">${chen(b.hook, ds)}</h1>${b.sub ? `<p class="sub">${esc(b.sub)}</p>` : ''}</div>
    <div class="chips">${ds.map((x, i) => `<div class="the chip"><i class="ghim${GHIM[i % 3]}"></i>${tu(x)}</div>`).join('')}</div>${chan()}`;
  const tus = ds.map((x, i) => `<div class="dau-trang"><span><mark>${esc(b.chu || 'Nói mỗi ngày')}</mark></span><span>${i + 1} / ${n}</span></div>
    <div class="the to" style="transform:rotate(${i % 2 ? 1 : -1}deg)"><i class="ghim${GHIM[i % 3]}"></i><div class="w" style="font-size:${[170, 170, 170, 150, 122, 104][Math.min(x.w.length, 5)]}px">${tu(x)}</div><div>${x.hv ? `<div class="hv">${esc(x.hv)}</div>` : ''}<div class="m">${esc(x.m)}</div>${x.nhan ? `<span class="tag">${esc(x.nhan)}</span>` : ''}</div></div>
    <div class="lb">Người Nhật nói thế này</div>
    <div class="ds">${(x.dung || []).map((d) => `<div><b>${esc(d.y)}</b><div class="jp">${R(d.cau)}</div><p>${esc(d.vn)}</p></div>`).join('')}</div>
    ${x.luu ? `<div class="luu the"><i class="ghim l"></i>Lưu ý: ${R(x.luu)}</div>` : ''}${chan()}`);
  const on = `${bang}<h2>Ôn lại ${n} từ hôm nay</h2>
    <div class="on">${ds.map((x) => `<div class="the"><i class="o"></i><span class="jp">${tu(x)}</span><b>${esc(x.m)}</b></div>`).join('')}</div>
    <div class="luu the"><i class="ghim"></i>Lưu lại, tối nay che nghĩa đọc thử nhé</div>${chan()}`;
  const d = b.do || { chon: [] };
  const cauDo = `${bang}<h2>Đố bạn điền từ nào?</h2>
    <div class="the cau"><i class="ghim x"></i><div class="jp">${R(d.cau)}</div><p>${esc(d.vn)}</p></div>
    <div class="chon">${d.chon.map((c, i) => `<div class="the"><i>${'ABC'[i]}</i><span class="jp">${R(c)}</span></div>`).join('')}</div>
    <div class="goi">Comment A, B hay C nhé.<br>Mai có đáp án</div>${chan('Đọc Nhật Mỗi Ngày', '')}`;
  return [bia, ...tus, on, cauDo];
}

function trangPb(b) {
  const ds = [b.a, b.b];
  const cot = (x, mau) => `<div class="cot the"><div class="dau" style="background:${mau}"><div class="w">${tu(x)}</div><div class="m">${esc(x.m)}</div></div>
    <div class="than"><div class="khi"><span>Dùng khi</span>${esc(x.khi)}</div>${x.vd.map((v) => `<div class="vd"><div class="jp">${R(v.cau)}</div><p>${esc(v.vn)}</p></div>`).join('')}</div></div>`;
  return [`${bang}<h2>${chen(b.hook, ds)}</h2><div class="khac">Khác nhau ở chỗ: <mark>${esc(b.khac)}</mark></div>
    <div class="hai">${cot(b.a, '#e03131')}${cot(b.b, '#1c7ed6')}</div>
    <div class="nho the"><i class="ghim l"></i>Nhớ nhanh:<br>${b.nho.map((t) => chen(t, ds)).join('<br>')}</div>${chan('Lưu lại kẻo nhầm nha', 'Đọc Nhật Mỗi Ngày')}`];
}

function trangKw(b) {
  const bong = (x, vn = true) => `<div class="bong ${x.ai === 'B' ? 'B' : 'A'}"><div class="ai">${esc(x.ai)}</div><div class="jp">${R(x.j)}</div>${vn && x.vn ? `<p>${esc(x.vn)}</p>` : ''}</div>`;
  const bia = `${bang}<div><div class="nhan-nho">KAIWA 1 PHÚT · ${esc(b.tieu)}</div><h1 style="margin-top:24px">${chen(b.hook, b.tu)}</h1></div>
    <div class="thoai">${b.thoai.slice(0, 2).map((x) => bong(x, false)).join('')}</div>
    <div><div class="lb" style="margin-bottom:30px">3 từ học được</div><div class="chips">${b.tu.map((x, i) => `<div class="the chip" style="font-size:72px"><i class="ghim${GHIM[i % 3]}"></i>${tu(x)}</div>`).join('')}</div></div>${chan()}`;
  const thoai = `<div class="dau-trang"><span><mark>${esc(b.tieu)}</mark></span><span>Hội thoại</span></div>
    <div class="thoai">${b.thoai.map((x) => bong(x)).join('')}</div>
    <div class="luu the"><i class="ghim l"></i>Đọc to theo 3 lần cho quen miệng</div>${chan()}`;
  const tus = `${bang}<h2>Từ cần nhớ</h2>
    <div class="tu3">${b.tu.map((x, i) => `<div class="the"><i class="ghim${GHIM[i % 3]}"></i><span class="w">${tu(x)}</span><span class="m">${esc(x.m)}</span><div class="jp">${R(x.cau)}</div><p>${esc(x.vn)}</p></div>`).join('')}</div>${chan('Đọc Nhật Mỗi Ngày', 'Lưu lại nha')}`;
  return [bia, thoai, tus];
}

export function trangCua(loai, b) {
  const ds = loai === 'tv' ? trangTv(b) : loai === 'pb' ? trangPb(b) : trangKw(b);
  return ds.map((than) => `<!DOCTYPE html><html lang="vi"><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Mali:wght@500;600;700&family=Yusei+Magic&display=swap" rel="stylesheet">
<style>${CSS}</style></head><body><section class="k">${than}</section></body></html>`);
}
