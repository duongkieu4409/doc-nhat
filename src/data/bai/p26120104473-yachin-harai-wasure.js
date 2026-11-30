// N3 · Dễ · Nhà ở
export default {
  passage: {
    id: 'p26120104473', lv: 'N3', diff: 'Dễ', title: '家賃を払い忘れた', vt: 'Quên đóng tiền nhà', genre: 'Nhà ở',
    paras: [[
      { m: '[今朝:けさ]、/[管理会社:かんりがいしゃ]から[電話:でんわ]があって、/[家賃:やちん]が[引き落とされて:ひきおとされて:引き落とす]いないと[言われた:いわれた:言う]。', c: ['Sáng nay', 'công ty quản lý gọi điện', 'báo tiền nhà chưa bị trừ tự động'], t: 'Sáng nay công ty quản lý gọi điện, báo là tiền nhà vẫn chưa bị trừ tự động.' },
      { m: '[給料日:きゅうりょうび]は[月末:げつまつ]なのに、/[引き落とし:ひきおとし]は[二十七日:にじゅうしちにち]だった{ため:g261201023708}、/[残高:ざんだか]が[足りなかった:たりなかった:足りる]{らしい:g12}。', c: ['Ngày lãnh lương là cuối tháng', 'trong khi ngày trừ tiền là 27', 'nên hình như số dư không đủ'], t: 'Ngày lãnh lương là cuối tháng mà ngày trừ tiền lại là ngày 27, nên hình như số dư không đủ.' },
      { m: '[私:わたし]は[慌てて:あわてて:慌てる]、/[通帳:つうちょう]を[確認:かくにん]した。', c: ['Tôi cuống lên', 'kiểm tra sổ ngân hàng'], t: 'Tôi cuống lên kiểm tra sổ ngân hàng.' },
    ], [
      { m: '[先月:せんげつ]は[旅行:りょこう]に[行った:いった:行く]ばかりで、/[お金:おかね]を[使いすぎて:つかいすぎて:使う]{しまった:g261201005606}。', c: ['Tháng trước vừa đi du lịch về', 'nên tôi lỡ tiêu quá tay'], t: 'Tháng trước vừa đi du lịch về nên tôi lỡ tiêu quá tay.' },
      { m: '[管理会社:かんりがいしゃ]の[人:ひと]は/[今日中:きょうじゅう]に[振り込んで:ふりこんで:振り込む]{ほしい:g261201021708}と[言った:いった:言う]。', c: ['Người bên công ty quản lý nói', 'muốn tôi chuyển khoản trong hôm nay'], t: 'Người bên công ty quản lý nói muốn tôi chuyển khoản trong hôm nay.' },
      { m: '[遅れる:おくれる]と[延滞金:えんたいきん]がかかる[場合:ばあい]もあると[聞いた:きいた:聞く]ので、/[急いで:いそいで:急ぐ]ATMに[向かった:むかった:向かう]。', c: ['Tôi nghe nói nếu trễ có khi bị tính phí phạt trả chậm', 'nên vội vàng chạy tới máy ATM'], t: 'Tôi nghe nói nếu trễ có khi bị tính phí phạt trả chậm, nên vội vàng chạy tới máy ATM.' },
    ], [
      { m: '[給料:きゅうりょう]が[入る:はいる]まで[待てば:まてば:待つ]、/[来月:らいげつ]まで[延ばせた:のばせた:延ばす]{はずだった:g34}が、/[結局:けっきょく][自分:じぶん]で[払う:はらう]{ことにした:g18}。', c: ['Nếu chờ đến khi lương vào', 'lẽ ra tôi đã hoãn được đến tháng sau', 'nhưng cuối cùng tôi quyết định tự trả'], t: 'Nếu chờ đến khi lương vào thì lẽ ra tôi đã hoãn được đến tháng sau, nhưng cuối cùng tôi quyết định tự trả.' },
      { m: '[今後:こんご]は[通帳:つうちょう]を[毎週:まいしゅう][確認:かくにん]する{ようにする:g261201025702}。', c: ['Từ nay tôi sẽ cố gắng kiểm tra sổ ngân hàng mỗi tuần'], t: 'Từ nay tôi sẽ cố gắng kiểm tra sổ ngân hàng mỗi tuần.' },
      { m: '[管理会社:かんりがいしゃ]に[頼んで:たのんで:頼む]、/[引き落とし日:ひきおとしび]を[変えて:かえて:変える]もらうつもりだ。', c: ['Tôi định nhờ công ty quản lý', 'đổi ngày trừ tiền tự động giúp mình'], t: 'Tôi định nhờ công ty quản lý đổi ngày trừ tiền tự động giúp mình.' },
    ]],
  },
  vocab: {
    '引き落とす': ['ひきおとす', 'DẪN LẠC', 'trừ tiền tự động (từ tài khoản)', [['電気代は口座から引き落とされる。', 'Tiền điện bị trừ tự động từ tài khoản.'], ['来月から引き落とす予定です。', 'Dự kiến từ tháng sau sẽ trừ tiền tự động.']]],
    '給料日': ['きゅうりょうび', 'CẤP LIỆU NHẬT', 'ngày lãnh lương', [['給料日まであと三日だ。', 'Còn ba ngày nữa là đến ngày lãnh lương.'], ['給料日の前はお金がない。', 'Trước ngày lãnh lương là hết tiền.']]],
    '月末': ['げつまつ', 'NGUYỆT MẠT', 'cuối tháng', [['月末は忙しい。', 'Cuối tháng bận lắm.'], ['家賃は月末までに払います。', 'Tiền nhà tôi sẽ trả trước cuối tháng.']]],
    '引き落とし': ['ひきおとし', 'DẪN LẠC', 'việc trừ tiền tự động', [['引き落としは毎月二十七日です。', 'Ngày trừ tiền tự động là 27 hằng tháng.'], ['引き落としができなかった。', 'Không trừ tiền được.']]],
    '二十七日': ['にじゅうしちにち', 'NHỊ THẬP THẤT NHẬT', 'ngày 27'],
    '残高': ['ざんだか', 'TÀN CAO', 'số dư (tài khoản)', [['残高が足りないと引き落とせない。', 'Số dư không đủ thì không trừ được.'], ['ATMで残高を確認する。', 'Kiểm tra số dư ở máy ATM.']]],
    '延滞金': ['えんたいきん', 'DIÊN TRỆ KIM', 'phí phạt trả chậm', [['遅れると延滞金を取られる。', 'Trả chậm sẽ bị tính phí phạt.'], ['延滞金はいくらですか。', 'Phí phạt trả chậm là bao nhiêu?']]],
    '延ばす': ['のばす', 'DIÊN', 'kéo dài, hoãn lại', [['期限を一週間延ばしてもらった。', 'Tôi được gia hạn thêm một tuần.'], ['旅行を来月に延ばした。', 'Tôi dời chuyến đi sang tháng sau.']]],
    '今後': ['こんご', 'KIM HẬU', 'từ nay về sau', [['今後は気をつけます。', 'Từ nay tôi sẽ chú ý.'], ['今後のことを考える。', 'Nghĩ về những chuyện sau này.']]],
    '毎週': ['まいしゅう', 'MỖI CHU', 'mỗi tuần', [['毎週日曜日に掃除する。', 'Mỗi Chủ nhật tôi dọn nhà.'], ['毎週のように友達と会う。', 'Gần như tuần nào cũng gặp bạn.']]],
    '引き落とし日': ['ひきおとしび', 'DẪN LẠC NHẬT', 'ngày trừ tiền tự động', [['引き落とし日は二十七日です。', 'Ngày trừ tiền tự động là 27.'], ['引き落とし日を変えたい。', 'Tôi muốn đổi ngày trừ tiền tự động.']]],
  },
  grammar: {},
};
