// N1 · Trung bình · Hành chính
const K = 'từ thuần Nhật, không có Hán Việt';
export default {
  passage: {
    id: 'p26120110561', lv: 'N1', diff: 'Trung bình', title: '督促状が届いた', vt: 'Thư nhắc nộp thuế đã đến', genre: 'Hành chính',
    paras: [[
      { m: '[先週:せんしゅう]、/[市役所:しやくしょ]から/「[督促状:とくそくじょう]」と[書かれた:かかれた:書く][封筒:ふうとう]が[届いた:とどいた:届く]。', c: ['Tuần trước', 'từ phòng hành chính thành phố', 'có một phong bì ghi chữ "Thư đôn đốc" gửi đến'], t: 'Tuần trước, một phong bì ghi chữ "Thư đôn đốc" từ phòng hành chính thành phố gửi đến nhà tôi.' },
      { m: '[開けて:あけて:開ける]みると、/[去年:きょねん]の[住民税:じゅうみんぜい]が/[未納:みのう]のままになっていると[書いて:かいて:書く]あった。', c: ['Mở ra xem thì', 'thuế cư trú năm ngoái', 'vẫn còn chưa nộp, trên đó ghi như vậy'], t: 'Mở ra xem thì thấy ghi là thuế cư trú năm ngoái của tôi vẫn chưa được nộp.' },
      { m: '[転職:てんしょく]して[給料:きゅうりょう]から[天引き:てんびき]されなくなった[分:ぶん]は、/[自分:じぶん]で[払わ:はらわ:払う]なければならないのに、/ついうっかり[放置:ほうち]してしまったのだ。', c: ['Phần thuế không còn bị trừ vào lương sau khi tôi đổi việc', 'đáng lẽ phải tự mình đóng', 'vậy mà tôi lỡ quên bẵng đi mất'], t: 'Phần thuế không còn bị trừ thẳng vào lương sau khi đổi việc lẽ ra tôi phải tự đóng, vậy mà tôi lỡ quên bẵng đi mất.' },
      { m: '[放っておく:ほうっておく]と/[延滞金:えんたいきん]が[加算:かさん]される{うえに:g1}、/[最悪:さいあく]の[場合:ばあい]は[預金:よきん]を[差し押さえ:さしおさえ]られる{おそれがある:g261201052603}と[知って:しって:知る]、/[血の気が引いた:ちのけがひいた:血の気が引く]。', c: ['Cứ bỏ mặc thì', 'tiền phạt chậm nộp còn bị cộng thêm, hơn nữa', 'trường hợp xấu nhất có nguy cơ bị kê biên tiền gửi, biết vậy', 'tôi tái mét cả mặt'], t: 'Biết rằng cứ bỏ mặc thì tiền phạt chậm nộp còn bị cộng thêm, trường hợp xấu nhất tiền gửi có nguy cơ bị kê biên, tôi tái mét cả mặt.' },
    ], [
      { m: '[さっそく:さっそく]、/[市役所:しやくしょ]の[納税課:のうぜいか]に[電話:でんわ]すると、/[担当者:たんとうしゃ]は[落ち着いた:おちついた:落ち着く][声:こえ]で/「[納付書:のうふしょ]を[持って:もって:持つ]、[窓口:まどぐち]に[お越し:おこし]ください」と[言った:いった:言う]。', c: ['Tôi liền', 'gọi điện đến phòng thuế của thành phố, thì', 'nhân viên phụ trách nói bằng giọng điềm tĩnh', '"Xin anh chị mang phiếu nộp tiền đến quầy"'], t: 'Tôi liền gọi điện đến phòng thuế của thành phố, nhân viên phụ trách nói bằng giọng điềm tĩnh: "Xin anh chị mang phiếu nộp tiền đến quầy."' },
      { m: '[一括:いっかつ]で[払える:はらえる:払う][状況:じょうきょう]ではないと[正直:しょうじき]に[伝えた:つたえた:伝える]{ところ:g33}、/[分割:ぶんかつ]で[納める:おさめる][相談:そうだん]に[応じて:おうじて:応じる]もらえる{ことになった:g8}。', c: ['Tôi thành thật nói rằng không đủ khả năng đóng một lần, thì', 'họ đồng ý cho bàn việc đóng chia nhiều đợt'], t: 'Tôi thành thật nói rằng không đủ khả năng đóng một lần, và họ đồng ý cho bàn việc đóng chia nhiều đợt.' },
      { m: 'ただし、/[約束:やくそく]した[日:ひ]までに[納めない:おさめない:納める]{限り:ないかぎり:g261201023704}、/[差し押さえ:さしおさえ]の[手続き:てつづき]は[止まらない:とまらない:止まる]と[念を押された:ねんをおされた:念を押す]。', c: ['Có điều', 'chừng nào chưa nộp đúng ngày đã hẹn', 'thủ tục kê biên sẽ không dừng lại, họ nhắc kỹ tôi như vậy'], t: 'Có điều, họ nhắc kỹ rằng chừng nào chưa nộp đúng ngày đã hẹn thì thủ tục kê biên sẽ không dừng lại.' },
      { m: '[生活:せいかつ]が[苦しい:くるしい][場合:ばあい]には、/[納税:のうぜい]を[待って:まって:待つ]もらえる[猶予:ゆうよ]の[制度:せいど]もあると[教えて:おしえて:教える]くれた。', c: ['Trường hợp cuộc sống khó khăn', 'họ còn cho biết có cả chế độ gia hạn để được hoãn nộp thuế'], t: 'Họ còn cho biết nếu cuộc sống khó khăn thì có cả chế độ gia hạn để được hoãn nộp thuế.' },
    ], [
      { m: '[怖くて:こわくて:怖い][開けられ:あけられ:開ける]ないまま[放置:ほうち]していたら、/[取り返し:とりかえし]のつかないことになっていた{かもしれない:g261201013708}。', c: ['Nếu cứ sợ không dám mở rồi bỏ mặc', 'thì có lẽ đã ra nông nỗi không còn cứu vãn nổi'], t: 'Nếu cứ sợ không dám mở phong bì rồi bỏ mặc, có lẽ đã ra nông nỗi không còn cứu vãn nổi.' },
      { m: '[それ以来:それいらい]、/[届いた:とどいた:届く][郵便:ゆうびん]は/[怖くても:こわくても:怖い][必ず:かならず][その日:そのひ]のうちに[開ける:あける]{ことにしている:g261201021709}。', c: ['Từ đó', 'thư gửi đến dù có sợ', 'tôi nhất định mở ngay trong ngày'], t: 'Từ đó, thư gửi đến dù có sợ đến đâu tôi cũng quyết mở ngay trong ngày.' },
      { m: '[手続き:てつづき]は[遅れる:おくれる]ほど[不利:ふり]になるのだから、/[困った:こまった:困る]ときは[まず:まず][窓口:まどぐち]で[相談:そうだん]するのが[一番:いちばん]だとよく[分かった:わかった:分かる]。', c: ['Thủ tục càng chậm càng bất lợi', 'nên khi gặp khó, việc trước tiên là hỏi ở quầy, tôi hiểu rất rõ điều đó'], t: 'Thủ tục càng chậm càng bất lợi, nên khi gặp khó, việc trước tiên là hỏi ở quầy, tôi hiểu rất rõ điều đó.' },
    ]],
  },
  vocab: {
    '督促状': ['とくそくじょう', 'ĐỐC XÚC TRẠNG', 'thư đôn đốc, thư nhắc nộp', [['督促状が届いたら、すぐに窓口に行ってください。', 'Nếu nhận được thư đôn đốc thì hãy đến quầy ngay.'], ['電気代の督促状が来て焦った。', 'Nhận thư nhắc tiền điện, tôi hoảng.']]],
    '最悪': ['さいあく', 'TỐI ÁC', 'tồi tệ nhất', [['最悪の場合、会社を辞めるしかない。', 'Tệ nhất thì chỉ còn cách nghỉ việc.'], ['今日は雨に降られて最悪だった。', 'Hôm nay bị mưa ướt, tệ hết sức.']]],
    '加算': ['かさん', 'GIA TOÁN', 'cộng thêm', [['遅れると延滞金が加算される。', 'Trễ hạn thì bị cộng thêm tiền phạt.'], ['夜間は料金が加算されます。', 'Ban đêm phí được cộng thêm.']]],
    '差し押さえ': ['さしおさえ', 'SAI ÁP', 'kê biên, tịch thu tài sản', [['滞納が続くと、給料が差し押さえられることがある。', 'Nợ kéo dài thì lương có thể bị kê biên.'], ['差し押さえの通知が来て、頭が真っ白になった。', 'Nhận thông báo kê biên, đầu óc tôi trống rỗng.']]],
    '納税課': ['のうぜいか', 'NẠP THUẾ KHÓA', 'phòng thuế, phòng thu thuế', [['納税課に電話して相談した。', 'Tôi gọi điện hỏi phòng thuế.'], ['納税課は二階の奥にあります。', 'Phòng thuế ở trong cùng tầng hai.']]],
    'お越し': ['おこし', 'VIỆT', 'sự đến (kính ngữ)', [['明日、窓口にお越しください。', 'Ngày mai xin hãy đến quầy.'], ['遠いところをお越しいただき、ありがとうございます。', 'Cảm ơn quý vị đã đến từ nơi xa.']]],
    '猶予': ['ゆうよ', 'DO DỰ', 'gia hạn, hoãn lại', [['支払いの猶予をお願いした。', 'Tôi xin gia hạn thanh toán.'], ['もう猶予はありません。', 'Không còn thời gian gia hạn nữa.']]],
    '不利': ['ふり', 'BẤT LỢI', 'bất lợi', [['日本語ができないと、仕事探しで不利になる。', 'Không giỏi tiếng Nhật thì tìm việc bất lợi.'], ['この条件は私に不利だ。', 'Điều kiện này bất lợi cho tôi.']]],
    '取り返し': ['とりかえし', 'THỦ PHẢN', 'sự cứu vãn, lấy lại (取り返しがつかない: không cứu vãn được)', [['取り返しのつかない失敗をした。', 'Tôi mắc lỗi không thể cứu vãn.'], ['今ならまだ取り返しがつく。', 'Bây giờ vẫn còn cứu vãn được.']]],
  },
  grammar: {},
};
