// Ảnh minh hoạ cho thẻ bài: chọn theo từ khoá trong thể loại, tên bài; không khớp thì lấy ảnh phong cảnh Nhật theo mã bài.
// Ảnh lấy từ Openverse (giấy phép mở), nguồn và tác giả ghi trong public/anh/nguon.json
const T = [
  ['luadao', /lừa đảo|giả mạo|scam|詐欺/],
  ['hoc', /thư viện|sách|lớp học|tin học|bài giảng|giảng|ghi chú|viết tay|chữ viết|本|講座|図書/],
  ['thientai', /động đất|bão|thiên tai|sóng thần|mưa lớn|lũ|台風|地震|災害/],
  ['benhvien', /bệnh|bác sĩ|thuốc|sức kh|đau|khám|cấp cứu|y tế|病院|医/],
  ['nganhang', /ngân hàng|tài khoản|tiền|thuế|lương|thẻ tín|銀行|税/],
  ['canhsat', /cảnh sát|mất đồ|nhặt|đồn|an ninh|trộm|警察|交番/],
  ['hanhchinh', /hành chính|thủ tục|xuất nhập cảnh|cư trú|đăng ký|giấy|hồ sơ|đại sứ|hợp đồng|pháp lý|区役所|市役所|届/],
  ['buudien', /bưu|giao hàng|bưu kiện|hàng hoá|nhận hàng|đặt hàng|配達|荷物/],
  ['giaothong', /tàu|xe|ga |giao thông|đường|lái|chuyến|đi lại|nhường chỗ|電車|駅|自転車/],
  ['dienthoai', /điện thoại|tin nhắn|mạng|app|ứng dụng|online|sns|スマホ|携帯/],
  ['congnghe', /máy tính|tin học|công nghệ|ai |trí tuệ|kỹ thuật|robot|パソコン/],
  ['nha', /nhà|phòng|chuyển|thuê|hàng xóm|chung cư|rác|cắt nước|điện nước|住|部屋|断水/],
  ['muasam', /mua|cửa hàng|siêu thị|tiện lợi|giảm giá|tiêu dùng|コンビニ|買/],
  ['anuong', /ăn|nhà hàng|quán|cơm|bếp|nấu|món|dị ứng|cà phê|食/],
  ['nuoicon', /con |con cái|nuôi|trẻ|trường|học sinh|gia đình|bố mẹ|mẹ|子/],
  ['congviec', /công việc|công ty|họp|sếp|làm thêm|đồng nghiệp|phỏng vấn|nghỉ việc|làm việc|会社|仕事|会議/],
  ['dulich', /du lịch|đi chơi|núi|biển|suối|nghỉ dưỡng|旅/],
  ['thiennhien', /hoa|mùa|cây|thiên nhiên|môi trường|thời tiết|季節|桜/],
  ['xahoi', /xã hội|người già|dân số|cộng đồng|thành phố|im lặng|thói quen|cách nghĩ|社会/],
];
const G = ['g1', 'g2', 'g3', 'g4', 'g5', 'g6', 'g7', 'g8', 'g9', 'g10'];
const base = import.meta.env.BASE_URL;
const memo = new Map();
export function imgFor(p) {
  if (memo.has(p.id)) return memo.get(p.id);
  const s = `${p.genre || ''} ${p.vt || ''} ${p.title || ''}`.toLowerCase();
  let k = T.find(([, re]) => re.test(s))?.[0];
  if (!k) { let h = 0; for (const c of p.id) h = (h * 31 + c.charCodeAt(0)) >>> 0; k = G[h % G.length]; }
  const u = `${base}anh/${k}.jpg`;
  memo.set(p.id, u);
  return u;
}
