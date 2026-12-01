// N1 · Trung bình · Ngân hàng
const K = 'từ thuần Nhật, không có Hán Việt';
export default {
  passage: {
    id: 'p26120109261', lv: 'N1', diff: 'Trung bình', title: 'ネットバンキングの不正送金', vt: 'Tiền bị chuyển trái phép qua ngân hàng online', genre: 'Ngân hàng',
    paras: [[
      { m: '[先週:せんしゅう]の[月曜:げつよう]の[朝:あさ]、/[通勤:つうきん][電車:でんしゃ]の[中:なか]で[銀行:ぎんこう]のアプリを[開いたら:ひらいたら:開く]、/[残高:ざんだか]が[ほぼ:ほぼ]ゼロになっていた。', c: ['Sáng thứ hai tuần trước', 'trên tàu đi làm, khi mở ứng dụng ngân hàng thì', 'số dư gần như về không'], t: 'Sáng thứ hai tuần trước, trên tàu đi làm, tôi mở ứng dụng ngân hàng thì thấy số dư gần như về không.' },
      { m: '[身に覚えのない:みにおぼえのない:身に覚えがない][送金:そうきん]が[三回:さんかい]も[繰り返されて:くりかえされて:繰り返す]いて、/[合計:ごうけい][八十万円:はちじゅうまんえん]が[知らない:しらない:知る][口座:こうざ]に[移されて:うつされて:移す]いた。', c: ['Có tới ba lần chuyển tiền mà tôi hoàn toàn không nhớ gì', 'tổng cộng 800.000 yên đã bị chuyển sang một tài khoản lạ'], t: 'Có tới ba lần chuyển tiền mà tôi hoàn toàn không nhớ gì, tổng cộng 800.000 yên đã bị chuyển sang một tài khoản lạ.' },
      { m: '[頭:あたま]が[真っ白:まっしろ]になり{ながらも:g261201015701}、/[すぐ:すぐ]に[銀行:ぎんこう]の[緊急:きんきゅう][窓口:まどぐち]に[電話:でんわ]をかけた。', c: ['Dù đầu óc trống rỗng', 'tôi vẫn lập tức gọi đến quầy khẩn cấp của ngân hàng'], t: 'Dù đầu óc trống rỗng, tôi vẫn lập tức gọi đến quầy khẩn cấp của ngân hàng.' },
    ], [
      { m: '[担当者:たんとうしゃ]は[状況:じょうきょう]を[聞いた:きいた:聞く]{うえで:g261201070201}、/まず[口座:こうざ]の[利用:りよう]を[止める:とめる]と[言った:いった:言う]。', c: ['Nhân viên phụ trách nghe xong tình hình rồi', 'nói trước hết sẽ tạm dừng việc sử dụng tài khoản'], t: 'Nhân viên phụ trách nghe xong tình hình rồi nói trước hết sẽ tạm dừng việc sử dụng tài khoản.' },
      { m: '[利用:りよう]を[止める:とめる]と[生活費:せいかつひ]も[下ろせなく:おろせなく:下ろす]なるが、/[被害:ひがい]を[広げる:ひろげる]{わけにはいかない:g30}ので、/[同意:どうい]した。', c: ['Dừng sử dụng thì tiền sinh hoạt cũng không rút được nhưng', 'tôi không thể để thiệt hại lan rộng thêm nên', 'đã đồng ý'], t: 'Dừng sử dụng thì tiền sinh hoạt cũng không rút được, nhưng tôi không thể để thiệt hại lan rộng thêm nên đã đồng ý.' },
      { m: '[次:つぎ]に[最寄り:もより]の[警察署:けいさつしょ]に[行って:いって:行く]、/[被害届:ひがいとどけ]を[出した:だした:出す]。', c: ['Tiếp theo tôi đến đồn cảnh sát gần nhất', 'rồi nộp đơn trình báo thiệt hại'], t: 'Tiếp theo tôi đến đồn cảnh sát gần nhất để nộp đơn trình báo thiệt hại.' },
      { m: '[警察官:けいさつかん]は/「メールのリンクから[暗証番号:あんしょうばんごう]を[入力:にゅうりょく]しませんでしたか」と[尋ねた:たずねた:尋ねる]。', c: ['Viên cảnh sát hỏi', '"Anh có nhập mật khẩu từ đường link trong email không?"'], t: 'Viên cảnh sát hỏi: "Anh có nhập mật khẩu từ đường link trong email không?"' },
    ], [
      { m: '[思い返す:おもいかえす]と、/[二日前:ふつかまえ]に[銀行:ぎんこう]を[名乗る:なのる]メールが[届いて:とどいて:届く]、/[つい:つい]リンクを[押して:おして:押す]{しまった:g261201005606}。', c: ['Nghĩ lại thì', 'hai ngày trước có email mạo danh ngân hàng gửi đến', 'và tôi đã lỡ bấm vào đường link'], t: 'Nghĩ lại thì hai ngày trước có email mạo danh ngân hàng gửi đến, và tôi đã lỡ bấm vào đường link.' },
      { m: '[本物:ほんもの]だと[思い込んで:おもいこんで:思い込む][押した:おした:押す]{ばかりに:g261201092601}、/こんな[事態:じたい]を[招いて:まねいて:招く]しまった。', c: ['Chỉ vì tin chắc là thật mà bấm vào', 'nên tôi đã gây ra tình cảnh này'], t: 'Chỉ vì tin chắc là thật mà bấm vào, nên tôi đã gây ra tình cảnh này.' },
      { m: '[銀行:ぎんこう]の[調査:ちょうさ]で[補償:ほしょう]が[受けられる:うけられる:受ける]{かどうか:g261201052606}はまだ[分からない:わからない:分かる]が、/[今回:こんかい]の[経験:けいけん]から、/メールのリンクは[二度と:にどと][押さない:おさない:押す]と[決めた:きめた:決める]。', c: ['Việc có được bồi thường hay không qua điều tra của ngân hàng thì vẫn chưa biết', 'nhưng từ trải nghiệm lần này', 'tôi quyết sẽ không bao giờ bấm vào đường link trong email nữa'], t: 'Việc có được bồi thường hay không qua điều tra của ngân hàng thì vẫn chưa biết, nhưng từ trải nghiệm lần này, tôi quyết sẽ không bao giờ bấm vào đường link trong email nữa.' },
    ]],
  },
  vocab: {
    '月曜': ['げつよう', 'NGUYỆT DIỆU', 'thứ hai'],
    'ほぼ': ['ほぼ', K, 'gần như, hầu như', [['宿題はほぼ終わった。', 'Bài tập gần như xong rồi.'], ['ほぼ毎日ジムに行ってる。', 'Tôi đi tập gym gần như mỗi ngày.']]],
    '八十万円': ['はちじゅうまんえん', 'BÁT THẬP VẠN VIÊN', '800.000 yên'],
    '同意': ['どうい', 'ĐỒNG Ý', 'đồng ý, tán thành', [['親の同意が必要です。', 'Cần có sự đồng ý của bố mẹ.'], ['その案には同意できない。', 'Tôi không thể đồng ý với phương án đó.']]],
    '広げる': ['ひろげる', 'QUẢNG', 'mở rộng, trải ra, làm lan rộng', [['地図を広げて道を確認した。', 'Tôi mở bản đồ ra xem đường.'], ['被害を広げないために、すぐ連絡した。', 'Để thiệt hại không lan rộng, tôi báo ngay.']]],
    '二日前': ['ふつかまえ', 'NHỊ NHẬT TIỀN', 'hai ngày trước'],
    '思い返す': ['おもいかえす', 'TƯ PHẢN', 'nghĩ lại, nhớ lại', [['思い返すと、あの日から調子が悪かった。', 'Nghĩ lại thì từ hôm đó tôi đã không khỏe.'], ['昔のことを思い返して笑った。', 'Tôi nhớ lại chuyện ngày xưa rồi bật cười.']]],
    '思い込む': ['おもいこむ', 'TƯ', 'tin chắc, cứ nghĩ là', [['本物だと思い込んでいた。', 'Tôi cứ tin chắc đó là hàng thật.'], ['自分が悪いと思い込まないで。', 'Đừng cứ nghĩ mình là người có lỗi.']]],
    '事態': ['じたい', 'SỰ THÁI', 'tình hình, sự thể', [['事態は思ったより深刻だ。', 'Tình hình nghiêm trọng hơn tôi nghĩ.'], ['最悪の事態は避けたい。', 'Tôi muốn tránh tình huống tệ nhất.']]],
    '招く': ['まねく', 'CHIÊU', 'gây ra, dẫn đến; mời', [['不注意が事故を招いた。', 'Sự bất cẩn đã dẫn đến tai nạn.'], ['友達を家に招いて食事をした。', 'Tôi mời bạn đến nhà ăn cơm.']]],
  },
  grammar: {
    g261201092601: { p: '〜たばかりに', m: 'chỉ vì… mà (dẫn đến kết quả xấu)', n: 'Động từ thể た + ばかりに, diễn tả chỉ vì một việc nhỏ hoặc một lý do duy nhất mà dẫn đến hậu quả xấu, thường kèm cảm giác hối hận.', ex: [['安いからと買ったばかりに、すぐ壊れて余計にお金がかかった。', 'Chỉ vì thấy rẻ mà mua, nên nó hỏng ngay và tốn thêm tiền.'], ['一言多かったばかりに、友達を怒らせてしまった。', 'Chỉ vì lỡ nói thừa một câu mà tôi làm bạn giận.']] },
  },
};
