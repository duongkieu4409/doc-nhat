// N4 · Dễ · Nhà ở
const K = 'từ thuần Nhật, không có Hán Việt';
export default {
  passage: {
    id: 'p26120111462', lv: 'N4', diff: 'Dễ', title: 'トイレが詰まった', vt: 'Nhà vệ sinh bị tắc', genre: 'Nhà ở',
    paras: [[
      { m: '[昨日:きのう]の[夜:よる]、/トイレの[水:みず]が[流れ:ながれ:流れる]{なくなりました:g261201114602}。', c: ['Tối hôm qua', 'nước bồn cầu không xả được nữa'], t: 'Tối hôm qua, nước trong bồn cầu không xả đi được nữa.' },
      { m: 'レバーを[何度:なんど]も[押して:おして:押す]{みました:g261201005614}が、/[水:みず]はどんどん[上がって:あがって:上がる]きました。', c: ['Tôi thử nhấn cần xả nhiều lần nhưng', 'nước cứ dâng lên mãi'], t: 'Tôi thử nhấn cần xả nhiều lần nhưng nước cứ dâng lên mãi.' },
      { m: '[溢れ:あふれ:溢れる]{そうになりました:g261201005604}ので、/[とても:とても][困りました:こまりました:困る]。', c: ['Vì nước sắp tràn ra', 'tôi rất bối rối'], t: 'Nước sắp tràn ra nên tôi rất bối rối.' },
    ], [
      { m: '[大家:おおや]さんに[電話:でんわ]して、/「トイレが[詰まりました:つまりました:詰まる]。[すぐ:すぐ][来て:きて:来る]{いただけませんか:g261201045602}」と[頼みました:たのみました:頼む]。', c: ['Tôi gọi điện cho chủ nhà', 'và nhờ "Nhà vệ sinh bị tắc rồi. Anh đến ngay giúp được không ạ"'], t: 'Tôi gọi điện cho chủ nhà và nhờ: "Nhà vệ sinh bị tắc rồi. Anh có thể đến ngay giúp được không ạ?"' },
      { m: '[大家:おおや]さんは、/「[水道業者:すいどうぎょうしゃ]を[呼ぶ:よぶ]{前に:g261201052607}、/[管理会社:かんりがいしゃ]に[電話:でんわ]して{ください:g261201005608}」と[言いました:いいました:言う]。', c: ['Chủ nhà nói', '"Trước khi gọi thợ sửa nước', 'xin hãy gọi cho công ty quản lý"'], t: 'Chủ nhà nói: "Trước khi gọi thợ sửa nước, xin hãy gọi cho công ty quản lý."' },
      { m: '[管理会社:かんりがいしゃ]の[人:ひと]は、/「ラバーカップがあれば、/[自分:じぶん]で[直せる:なおせる:直す]{かもしれません:g261201013708}」と[言いました:いいました:言う]。', c: ['Người của công ty quản lý nói', '"Nếu có cây thụt bồn cầu', 'có thể anh tự sửa được"'], t: 'Người của công ty quản lý nói: "Nếu có cây thụt bồn cầu thì có thể anh tự sửa được."' },
    ], [
      { m: 'でも、/[うち:うち]にはラバーカップがありませんでした。', c: ['Nhưng', 'nhà tôi không có cây thụt bồn cầu'], t: 'Nhưng nhà tôi không có cây thụt bồn cầu.' },
      { m: '[結局:けっきょく]、/[管理会社:かんりがいしゃ]の[人:ひと]が[1時間後:いちじかんご]に[来て:きて:来る]、/[10分:じっぷん]で[直して:なおして:直す]{くれました:g261201005612}。', c: ['Cuối cùng', 'người của công ty quản lý đến sau một tiếng', 'và sửa xong trong mười phút'], t: 'Cuối cùng, người của công ty quản lý đến sau một tiếng và sửa giúp tôi trong mười phút.' },
      { m: '[先:さき]に[業者:ぎょうしゃ]を[呼ばなくて:よばなくて:呼ぶ]{よかった:g261201064602}。', c: ['May mà không gọi thợ bên ngoài trước'], t: 'May mà tôi đã không gọi thợ bên ngoài trước.' },
    ]],
  },
  vocab: {
    'うち': ['うち', K, 'nhà tôi, nhà mình', [['うちは駅から歩いて5分です。', 'Nhà tôi cách ga đi bộ năm phút.'], ['今日はうちで晩ご飯を食べる。', 'Hôm nay tôi ăn tối ở nhà.']]],
    'とても': ['とても', K, 'rất', [['今日はとても暑いですね。', 'Hôm nay nóng quá nhỉ.'], ['この店のラーメンはとてもおいしい。', 'Mì ramen quán này rất ngon.']]],
    '1時間後': ['いちじかんご', 'NHẤT THỜI GIAN HẬU', 'một tiếng sau'],
    '溢れる': ['あふれる', 'DẬT', 'tràn ra, đầy ứ', [['お風呂のお湯があふれてしまった。', 'Nước bồn tắm bị tràn ra ngoài.'], ['ごみ箱がごみであふれている。', 'Thùng rác đầy ứ rác.']]],
    '水道業者': ['すいどうぎょうしゃ', 'THỦY ĐẠO NGHIỆP GIẢ', 'thợ hoặc công ty sửa ống nước', [['水道業者に来てもらって、見積もりを出してもらった。', 'Tôi nhờ thợ nước đến và xin báo giá.'], ['急に呼ぶと、水道業者の料金が高いことがある。', 'Gọi gấp thì có khi thợ nước tính giá rất cao.']]],
  },
  grammar: {
    g261201114602: { p: '〜なくなる', m: 'không còn … được nữa', n: 'Động từ thể ない bỏ い + くなる, nói việc trước đây làm được nay không làm được hoặc không còn nữa.', ex: [['スマホの電源が入らなくなった。', 'Điện thoại không bật lên được nữa.'], ['ドアが開かなくなって困った。', 'Cửa không mở được nữa nên tôi rối cả lên.']] },
  },
};
