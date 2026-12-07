// N5 · Dễ · Nhật ký
const K = 'từ thuần Nhật, không có Hán Việt';
export default {
  passage: {
    id: 'p26120806071', lv: 'N5', diff: 'Dễ', title: 'コインランドリーで', vt: 'Ở tiệm giặt tự động', genre: 'Nhật ký',
    paras: [[
      { m: '[今日:きょう]は[雨:あめ]なので、/コインランドリーに[行きました:いきました:行く]。', c: ['Hôm nay trời mưa nên', 'tôi đã đến tiệm giặt tự động'], t: 'Hôm nay trời mưa nên tôi đã đến tiệm giặt tự động.' },
      { m: '[洗濯機:せんたくき]に[服:ふく]を[入れて:いれて:入れる]、/[お金:おかね]を[入れました:いれました:入れる]。', c: ['Cho quần áo vào máy giặt', 'rồi bỏ tiền vào'], t: 'Tôi cho quần áo vào máy giặt rồi bỏ tiền vào.' },
      { m: '[洗う:あらう]{のに:g261208060701}/[30分:さんじゅっぷん]かかります。', c: ['Để giặt xong', 'mất 30 phút'], t: 'Giặt xong mất 30 phút.' },
    ], [
      { m: '[待つ:まつ]{間:g261208060702}、/[本:ほん]を[読みました:よみました:読む]。', c: ['Trong lúc chờ', 'tôi đã đọc sách'], t: 'Trong lúc chờ, tôi đã đọc sách.' },
      { m: '[隣:となり]の[女性:じょせい]が/「[乾燥機:かんそうき]は[あちら:あちら]ですよ」と/[教えて:おしえて:教える]{くれました:g261201005612}。', c: ['Người phụ nữ bên cạnh', 'nói "Máy sấy ở đằng kia đấy"', 'và chỉ cho tôi'], t: 'Người phụ nữ bên cạnh chỉ cho tôi: "Máy sấy ở đằng kia đấy."' },
      { m: '[乾燥機:かんそうき]は/[100円:ひゃくえん]で[10分:じゅっぷん]です。', c: ['Máy sấy', '100 yên được 10 phút'], t: 'Máy sấy 100 yên được 10 phút.' },
    ], [
      { m: '[私:わたし]は/[300円:さんびゃくえん]を[入れました:いれました:入れる]。', c: ['Tôi', 'đã bỏ vào 300 yên'], t: 'Tôi bỏ vào 300 yên.' },
      { m: '[服:ふく]は[温かくて:あたたかくて:温かい]、/いい[匂い:におい]でした。', c: ['Quần áo ấm áp', 'và có mùi thơm'], t: 'Quần áo ấm áp và có mùi thơm.' },
      { m: '[雨:あめ]の[日:ひ]は、/コインランドリーが[便利:べんり]です。', c: ['Những ngày mưa', 'tiệm giặt tự động rất tiện'], t: 'Những ngày mưa thì tiệm giặt tự động rất tiện.' },
    ]],
  },
  vocab: {
    'あちら': ['あちら', K, 'phía kia, đằng kia (lịch sự)'],
  },
  grammar: {
    g261208060701: { p: '〜のに(目的)', m: 'để làm gì đó (mục đích, thường đi với かかる, 使う, 必要だ)', n: 'Động từ thể từ điển + のに + かかる/必要だ/便利だ. Dùng nói thời gian, tiền hay vật cần thiết để làm việc.', ex: [['駅まで行くのに十分かかります。', 'Đi đến ga mất mười phút.'], ['このナイフはパンを切るのに便利です。', 'Con dao này tiện để cắt bánh mì.']] },
    g261208060702: { p: '〜間、〜', m: 'trong lúc, trong khi', n: 'Động từ thể từ điển hoặc ている + 間 + câu. Hành động ở vế sau diễn ra suốt thời gian vế trước.', ex: [['電車を待つ間、スマホを見ていました。', 'Trong lúc chờ tàu tôi xem điện thoại.'], ['母が買い物に行っている間、私は部屋を掃除しました。', 'Trong lúc mẹ đi mua sắm, tôi dọn phòng.']] },
  },
};
