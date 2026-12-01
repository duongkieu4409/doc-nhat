// N4 · Khó · Tài khoản ngân hàng
const K = 'từ thuần Nhật, không có Hán Việt';
export default {
  passage: {
    id: 'p26120100562', lv: 'N4', diff: 'Khó', title: 'カードをなくしました', vt: 'Tôi làm mất thẻ', genre: 'Tài khoản ngân hàng',
    paras: [[
      { m: '[職員:しょくいん]：「お[電話:でんわ]ありがとうございます。/さくら[銀行:ぎんこう]でございます。」', c: ['Nhân viên: "Cảm ơn quý khách đã gọi', 'Ngân hàng Sakura xin nghe."'], t: 'Nhân viên: "Cảm ơn quý khách đã gọi. Ngân hàng Sakura xin nghe."' },
      { m: '[私:わたし]：「もしもし、/[昨日:きのう][財布:さいふ]を[落として:おとして:落とす]{しまった:g261201005606}と{思います:おもいます:g261201005607}。」', c: ['Tôi: "A lô', 'hôm qua hình như tôi làm rơi ví mất rồi."'], t: 'Tôi: "A lô, hôm qua hình như tôi làm rơi mất ví rồi."' },
      { m: '[職員:しょくいん]：「[家:いえ]の[中:なか]は[探して:さがして:探す]みましたか。」', c: ['Nhân viên: "Quý khách đã thử tìm trong nhà chưa?"'], t: 'Nhân viên: "Quý khách đã thử tìm trong nhà chưa?"' },
      { m: '[私:わたし]：「はい、/[家:いえ]を[探し:さがし:探す]{たり:g261201005605}、/[駅:えき]に[電話:でんわ]し{たり:g261201005605}しましたが、/ありませんでした。」', c: ['Tôi: "Rồi', 'tôi đã vừa tìm trong nhà', 'vừa gọi điện đến nhà ga', 'nhưng đều không thấy."'], t: 'Tôi: "Rồi, tôi đã tìm trong nhà, gọi điện đến nhà ga nữa, nhưng đều không thấy."' },
    ], [
      { m: '[職員:しょくいん]：「[分かりました:わかりました:分かる]。/では、すぐにカードを[止めます:とめます:止める]。/お[名前:なまえ]と[電話番号:でんわばんごう]を[教えて:おしえて:教える]{ください:g261201005608}。」', c: ['Nhân viên: "Tôi hiểu rồi', 'vậy tôi sẽ khóa thẻ ngay', 'xin quý khách cho biết họ tên và số điện thoại."'], t: 'Nhân viên: "Tôi hiểu rồi. Vậy tôi sẽ khóa thẻ ngay. Xin quý khách cho biết họ tên và số điện thoại."' },
      { m: '[私:わたし]：「[名前:なまえ]はグエン・ヴァン・ミンで、/[電話番号:でんわばんごう]は、/この[電話:でんわ]の[番号:ばんごう]です。」', c: ['Tôi: "Tên tôi là Nguyen Van Minh', 'còn số điện thoại', 'là số của máy đang gọi này."'], t: 'Tôi: "Tên tôi là Nguyen Van Minh, còn số điện thoại là số của máy đang gọi này."' },
      { m: '[職員:しょくいん]：「カードを[止めました:とめました:止める]。/[新しい:あたらしい]カードは[申し込み:もうしこみ]が[必要:ひつよう]です。」', c: ['Nhân viên: "Tôi đã khóa thẻ rồi', 'thẻ mới thì cần phải đăng ký."'], t: 'Nhân viên: "Tôi đã khóa thẻ rồi. Còn thẻ mới thì cần phải đăng ký."' },
    ], [
      { m: '[私:わたし]：「[新しい:あたらしい]カードが[届く:とどく]まで、/[何日:なんにち]ぐらいかかりますか。」', c: ['Tôi: "Cho đến khi thẻ mới được gửi tới', 'mất khoảng mấy ngày ạ?"'], t: 'Tôi: "Thẻ mới gửi tới mất khoảng mấy ngày ạ?"' },
      { m: '[職員:しょくいん]：「[1週間:いっしゅうかん]ぐらいです。/[財布:さいふ]を[落とした:おとした:落とす][時:とき]は、/[警察:けいさつ]にも[被害届:ひがいとどけ]を[出して:だして:出す]{ください:g261201005608}。」', c: ['Nhân viên: "Khoảng một tuần', 'khi làm rơi ví', 'xin quý khách cũng nộp đơn trình báo cho cảnh sát nữa."'], t: 'Nhân viên: "Khoảng một tuần. Khi làm rơi ví, xin quý khách cũng nộp đơn trình báo cho cảnh sát nữa."' },
    ]],
  },
  vocab: {
    '昨日': ['きのう', 'TẠC NHẬT', 'hôm qua'],
    '家': ['いえ', 'GIA', 'nhà'],
    '探す': ['さがす', 'THÁM', 'tìm', [['なくした鍵を探している。', 'Tôi đang tìm chiếc chìa khóa làm mất.'], ['新しい仕事を探す。', 'Tôi tìm việc mới.']]],
    '止める': ['とめる', 'CHỈ', 'dừng, khóa, ngưng (dịch vụ)', [['クレジットカードを止めてもらった。', 'Tôi nhờ họ khóa thẻ tín dụng.'], ['車を駅の前に止めた。', 'Tôi đỗ xe trước ga.']]],
    '電話番号': ['でんわばんごう', 'ĐIỆN THOẠI PHIÊN HIỆU', 'số điện thoại', [['電話番号を教えてください。', 'Xin cho tôi biết số điện thoại.'], ['電話番号が変わりました。', 'Số điện thoại của tôi đã đổi.']]],
    '申し込み': ['もうしこみ', 'THÂN NHẬP', 'đăng ký, đơn xin', [['申し込みは今日までです。', 'Hạn đăng ký là đến hôm nay.'], ['申し込みの紙に名前を書いた。', 'Tôi viết tên vào tờ đơn đăng ký.']]],
    '何日': ['なんにち', 'HÀ NHẬT', 'mấy ngày; ngày mấy', [['何日ぐらいかかりますか。', 'Mất khoảng mấy ngày ạ?'], ['今日は何日ですか。', 'Hôm nay là ngày mấy?']]],
    '1週間': ['いっしゅうかん', 'NHẤT CHU GIAN', 'một tuần', [['1週間ぐらい日本にいる。', 'Tôi ở Nhật khoảng một tuần.'], ['1週間前に注文した。', 'Tôi đã đặt hàng một tuần trước.']]],
    '被害届': ['ひがいとどけ', 'BỊ HẠI GIỚI', 'đơn trình báo bị hại (nộp cho cảnh sát)', [['警察に被害届を出した。', 'Tôi đã nộp đơn trình báo cho cảnh sát.'], ['盗まれたので、被害届を出したい。', 'Vì bị trộm nên tôi muốn nộp đơn trình báo.']]],
  },
  grammar: {
    g261201005605: { p: '〜たり〜たりする', m: 'lúc thì…lúc thì…; làm việc này, việc kia…', n: 'Kể ra vài việc làm làm ví dụ, thường dùng hai vế. Khi kể một chuỗi việc đã làm thì thêm する ở cuối (hoặc した).', ex: [['休みの日は、本を読んだり、散歩したりします。', 'Ngày nghỉ tôi lúc thì đọc sách, lúc thì đi dạo.'], ['友達に電話したり、メールしたりして探した。', 'Tôi gọi điện cho bạn, nhắn tin cho bạn để tìm.']] },
    g261201005606: { p: '〜てしまう', m: 'lỡ…mất, …mất rồi', n: 'Nói việc xảy ra ngoài ý muốn hoặc đã xong hẳn, thường kèm cảm giác tiếc hoặc hối hận.', ex: [['電車にかさを忘れてしまいました。', 'Tôi để quên ô trên tàu mất rồi.'], ['全部食べてしまった。', 'Tôi ăn hết sạch mất rồi.']] },
    g261201005607: { p: '〜と思います', m: 'tôi nghĩ là…, hình như…', n: 'Nói ý kiến hoặc phỏng đoán của mình một cách nhẹ nhàng. Thể thường là 〜と思う.', ex: [['明日は雨が降ると思います。', 'Tôi nghĩ ngày mai trời sẽ mưa.'], ['この店は安いと思う。', 'Tôi thấy quán này rẻ.']] },
    g261201005608: { p: '〜てください', m: 'xin hãy…, làm ơn…', n: 'Dùng để nhờ hoặc yêu cầu lịch sự. Thể ます bỏ ます rồi thêm て.', ex: [['ここに名前を書いてください。', 'Xin hãy viết tên vào đây.'], ['ちょっと待ってください。', 'Xin chờ một chút.']] },
  },
};
