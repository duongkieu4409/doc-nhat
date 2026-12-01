// N4 · Trung bình · Phòng hành chính
const K = 'từ thuần Nhật, không có Hán Việt';
export default {
  passage: {
    id: 'p26120101375', lv: 'N4', diff: 'Trung bình', title: '保険料の払い方', vt: 'Cách đóng phí bảo hiểm', genre: 'Phòng hành chính',
    paras: [[
      { m: '[先月:せんげつ]、/[会社:かいしゃ]を[辞めて:やめて:辞める]、/[国民健康保険:こくみんけんこうほけん]に[入りました:はいりました:入る]。', c: ['Tháng trước', 'tôi nghỉ việc ở công ty', 'và tham gia bảo hiểm y tế quốc dân'], t: 'Tháng trước tôi nghỉ việc ở công ty và tham gia bảo hiểm y tế quốc dân.' },
      { m: '[区役所:くやくしょ]の[人:ひと]は/「[毎月:まいつき]、[保険料:ほけんりょう]を[払わ:はらわ:払う]{なければなりません:g261201013709}」/{と言いました:といいました:g261201013706}。', c: ['Nhân viên phòng hành chính quận', '"Mỗi tháng anh/chị phải đóng phí bảo hiểm"', 'đã nói như vậy'], t: 'Nhân viên phòng hành chính quận nói: "Mỗi tháng anh/chị phải đóng phí bảo hiểm."' },
      { m: '[保険証:ほけんしょう]は/[2週間:にしゅうかん]ぐらいで/[届く:とどく]{そうです:g261201013710}。', c: ['Nghe nói thẻ bảo hiểm', 'khoảng hai tuần', 'sẽ được gửi tới'], t: 'Nghe nói thẻ bảo hiểm khoảng hai tuần sẽ được gửi tới.' },
    ], [
      { m: '[保険証:ほけんしょう]が[届く:とどく]まで、/[病院:びょういん]では/[全部:ぜんぶ]の[お金:おかね]を[払います:はらいます:払う]。', c: ['Cho đến khi thẻ bảo hiểm được gửi tới', 'ở bệnh viện', 'tôi phải trả toàn bộ chi phí'], t: 'Cho đến khi thẻ bảo hiểm được gửi tới, ở bệnh viện tôi phải trả toàn bộ chi phí.' },
      { m: '[保険証:ほけんしょう]を[持って:もって:持つ]いけば、/[3割:さんわり]だけ[払えば:はらえば:払う]{いい:g261201005613}です。', c: ['Nếu mang theo thẻ bảo hiểm', 'thì chỉ cần trả ba phần mười'], t: 'Nếu mang theo thẻ bảo hiểm thì chỉ cần trả ba phần mười chi phí.' },
    ], [
      { m: '[払い込み:はらいこみ]の[紙:かみ]は/コンビニでも[使えます:つかえます:使える]。', c: ['Giấy nộp tiền', 'cũng dùng được ở cửa hàng tiện lợi'], t: 'Giấy nộp tiền cũng dùng được ở cửa hàng tiện lợi.' },
      { m: '[忘れない:わすれない:忘れる]{ように:g261201013703}、/スマホにメモして{おきました:g261201005611}。', c: ['Để không bị quên', 'tôi đã ghi sẵn vào điện thoại'], t: 'Để khỏi quên, tôi đã ghi sẵn vào điện thoại.' },
      { m: '[払わない:はらわない:払う]と、/[保険証:ほけんしょう]が/[使えなく:つかえなく:使える]なる{ことがあります:g261201005615}。', c: ['Nếu không đóng', 'thẻ bảo hiểm', 'có khi sẽ không dùng được'], t: 'Nếu không đóng thì có khi thẻ bảo hiểm sẽ không dùng được.' },
    ]],
  },
  vocab: {
    '辞める': ['やめる', 'TỪ', 'nghỉ việc, thôi (công việc)', [['先月、会社を辞めた。', 'Tháng trước tôi đã nghỉ việc.'], ['アルバイトを辞めたいと思っている。', 'Tôi đang muốn nghỉ việc làm thêm.']]],
    '毎月': ['まいつき', 'MỖI NGUYỆT', 'mỗi tháng, hằng tháng', [['毎月、家賃を払う。', 'Tháng nào tôi cũng đóng tiền nhà.'], ['毎月一回、国に電話する。', 'Mỗi tháng tôi gọi về nước một lần.']]],
    '保険料': ['ほけんりょう', 'BẢO HIỂM LIỆU', 'phí bảo hiểm', [['保険料が高くて困っている。', 'Phí bảo hiểm cao quá nên tôi khó khăn.'], ['保険料は毎月二十五日までに払う。', 'Phí bảo hiểm đóng trước ngày 25 hằng tháng.']]],
    '3割': ['さんわり', 'TAM CÁT', 'ba phần mười, 30%', [['病院では3割だけ払えばいい。', 'Ở bệnh viện chỉ cần trả 30%.'], ['給料の3割が家賃で消える。', 'Ba phần mười lương bay vào tiền nhà.']]],
    '払い込み': ['はらいこみ', 'PHẤT NHẬP', 'việc nộp tiền, thanh toán', [['払い込みの用紙が届いた。', 'Giấy nộp tiền đã được gửi tới.'], ['払い込みは今月末までです。', 'Hạn nộp tiền là cuối tháng này.']]],
    '忘れる': ['わすれる', 'VONG', 'quên', [['財布を忘れてしまった。', 'Tôi lỡ quên ví.'], ['締め切りを忘れないでね。', 'Đừng quên hạn chót nhé.']]],
  },
  grammar: {
    g261201013709: { p: '〜なければなりません', m: 'phải…', n: 'Nói về nghĩa vụ. Nói thân mật thì rút thành 〜なきゃ.', ex: [['毎日薬を飲まなければなりません。', 'Mỗi ngày tôi phải uống thuốc.'], ['明日までに書類を出さなければなりません。', 'Tôi phải nộp giấy tờ trước ngày mai.']] },
    g261201013710: { p: '〜そうです', m: 'nghe nói…', n: 'Truyền đạt tin mình nghe được. Gắn sau thể thường. Khác với 〜そうだ nghĩa "trông có vẻ".', ex: [['天気予報によると、明日は雨だそうです。', 'Theo dự báo thời tiết, nghe nói mai mưa.'], ['あの店は安いそうです。', 'Nghe nói quán đó rẻ.']] },
  },
};
