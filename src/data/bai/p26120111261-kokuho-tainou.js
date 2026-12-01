// N1 · Trung bình · Hội thoại ở phòng hành chính (nợ phí bảo hiểm y tế quốc dân)
const K = 'từ thuần Nhật, không có Hán Việt';
export default {
  passage: {
    id: 'p26120111261', lv: 'N1', diff: 'Trung bình', title: '保険料の滞納と分納の相談', vt: 'Nợ phí bảo hiểm và xin trả góp', genre: 'Hội thoại ở phòng hành chính',
    paras: [[
      { m: '[私:わたし]：「[国民健康保険料:こくみんけんこうほけんりょう]を/[数か月分:すうかげつぶん][滞納:たいのう]してしまって、/[督促状:とくそくじょう]が[届いた:とどいた:届く]ので[相談:そうだん]に[来ました:きました:来る]。」', c: ['Tôi lỡ nợ phí bảo hiểm y tế quốc dân', 'mấy tháng liền,', 'nhận được giấy nhắc nợ nên đến xin tư vấn'], t: 'Tôi lỡ nợ phí bảo hiểm y tế quốc dân mấy tháng liền, nhận được giấy nhắc nợ nên đến xin tư vấn.' },
      { m: '[職員:しょくいん]：「[事情:じじょう]を/[詳しく:くわしく:詳しい]{聞かせていただけませんか:きかせていただけませんか:g261201045602}。」', c: ['Anh có thể cho tôi biết hoàn cảnh', 'một cách chi tiết được không?'], t: 'Anh có thể cho tôi biết hoàn cảnh một cách chi tiết được không?' },
      { m: '[私:わたし]：「[契約:けいやく]を[更新:こうしん]してもらえなかった[去年:きょねん]の[秋:あき]{を境に:をさかいに:g261201112601}、/[収入:しゅうにゅう]が[途絶えて:とだえて:途絶える]しまって、/[貯金:ちょきん]を[切り崩して:きりくずして:切り崩す][暮らして:くらして:暮らす]いたんです。」', c: ['Từ mùa thu năm ngoái, khi hợp đồng không được gia hạn,', 'thu nhập của tôi đứt hẳn', 'và tôi sống bằng cách tiêu dần tiền tiết kiệm'], t: 'Từ mùa thu năm ngoái, khi hợp đồng không được gia hạn, thu nhập của tôi đứt hẳn và tôi phải sống bằng cách tiêu dần tiền tiết kiệm.' },
    ], [
      { m: '[職員:しょくいん]：「そうでしたか。それでは[払えなく:はらえなく:払う]なる{のも無理はありません:のもむりはありません:g261201112603}ね。/[実は:じつは]、[雇い止め:やといどめ]になった[方:かた]は、/[申請:しんせい]すれば[保険料:ほけんりょう]が[軽減:けいげん]される[場合:ばあい]があるんですよ。」', c: ['Vậy à. Thế thì chuyện không trả nổi cũng dễ hiểu thôi. Thực ra,', 'với người bị chấm dứt hợp đồng, nếu làm đơn', 'thì có trường hợp phí bảo hiểm được giảm'], t: 'Vậy à. Thế thì chuyện không trả nổi cũng dễ hiểu thôi. Thực ra, với người bị chấm dứt hợp đồng, nếu làm đơn thì có trường hợp phí bảo hiểm được giảm.' },
      { m: '[私:わたし]：「[雇用保険:こようほけん]の[受給資格者証:じゅきゅうしかくしゃしょう]なら、/ハローワークでもらって[持って:もって:持つ]きました。」', c: ['Giấy chứng nhận đủ điều kiện nhận bảo hiểm thất nghiệp thì', 'tôi đã lấy ở Hello Work và mang theo rồi'], t: 'Giấy chứng nhận đủ điều kiện nhận bảo hiểm thất nghiệp thì tôi đã lấy ở Hello Work và mang theo rồi.' },
      { m: '[職員:しょくいん]：「[拝見:はいけん]します。[確かに:たしかに]、/[軽減:けいげん]の[対象:たいしょう]になりそうですね。」', c: ['Tôi xin xem. Đúng là', 'có vẻ anh thuộc diện được giảm'], t: 'Tôi xin xem. Đúng là có vẻ anh thuộc diện được giảm phí.' },
    ], [
      { m: '[職員:しょくいん]：「ただ、[滞納:たいのう]した[分:ぶん]は[払って:はらって:払う]いただく[必要:ひつよう]があります。/[一括:いっかつ]が[難しい:むずかしい]{ようであれば:ようであれば:g261201112602}、/[分納:ぶんのう]も[ご相談:ごそうだん:相談]できますよ。」', c: ['Có điều, phần đã nợ thì anh vẫn cần phải nộp.', 'Nếu trả một lần quá khó', 'thì cũng có thể bàn chuyện trả góp'], t: 'Có điều, phần đã nợ thì anh vẫn cần phải nộp. Nếu trả một lần quá khó thì cũng có thể bàn chuyện trả góp.' },
      { m: '[私:わたし]：「[分納:ぶんのう]というのは、/[毎月:まいつき][少しずつ:すこしずつ][払って:はらって:払う]いく、ということですか。」', c: ['Trả góp nghĩa là', 'mỗi tháng trả dần một ít, đúng không ạ?'], t: 'Trả góp nghĩa là mỗi tháng trả dần một ít, đúng không ạ?' },
      { m: '[職員:しょくいん]：「はい。[無理:むり]のない[金額:きんがく]を[一緒:いっしょ]に[決めましょう:きめましょう:決める]。/[差し押さえ:さしおさえ]になる[前:まえ]に、/[早めに:はやめに:早め][手を打ち:てをうち:手を打つ]ましょう。」', c: ['Vâng. Ta cùng định ra một số tiền không quá sức anh.', 'Trước khi bị cưỡng chế tài sản,', 'hãy xử lý sớm'], t: 'Vâng. Ta cùng định ra một số tiền không quá sức anh. Trước khi bị cưỡng chế tài sản, hãy xử lý sớm.' },
      { m: '[私:わたし]：「[一人:ひとり]で[悩まず:なやまず:悩む]に/[相談:そうだん]{してよかった:g261201064602}と[思います:おもいます:思う]。」', c: ['Tôi thấy may mà', 'không ôm một mình mà đến xin tư vấn'], t: 'Tôi thấy may mà mình đã không ôm một mình mà đến xin tư vấn.' },
    ]],
  },
  vocab: {
    '国民健康保険料': ['こくみんけんこうほけんりょう', 'QUỐC DÂN KIỆN KHANG BẢO HIỂM LIỆU', 'phí bảo hiểm y tế quốc dân', [['国民健康保険料は役所で払える。', 'Phí bảo hiểm y tế quốc dân có thể nộp ở phòng hành chính.'], ['国民健康保険料の納付書が届いた。', 'Giấy nộp phí bảo hiểm y tế quốc dân đã gửi đến.']]],
    '数か月分': ['すうかげつぶん', 'SỐ NGUYỆT PHÂN', 'phần của mấy tháng', [['家賃を数か月分ためてしまった。', 'Tôi dồn tiền nhà mấy tháng liền.'], ['数か月分の給料がまだ出ていない。', 'Lương mấy tháng vẫn chưa được trả.']]],
    '滞納': ['たいのう', 'TRỆ NẠP', 'nợ, chậm nộp', [['税金を滞納すると、延滞金がかかる。', 'Nợ thuế thì bị tính thêm tiền phạt chậm nộp.'], ['家賃を滞納して、大家さんに怒られた。', 'Chậm tiền nhà nên bị chủ nhà mắng.']]],
    '切り崩す': ['きりくずす', 'THIẾT BĂNG', 'tiêu dần (tiền tiết kiệm), phá dần', [['貯金を切り崩して生活している。', 'Tôi sống bằng cách tiêu dần tiền tiết kiệm.'], ['貯金を切り崩すのは、もう限界だ。', 'Tiêu dần tiền tiết kiệm đã đến giới hạn rồi.']]],
    '軽減': ['けいげん', 'KHINH GIẢM', 'giảm nhẹ', [['申請すると、負担が軽減される。', 'Nếu làm đơn thì gánh nặng được giảm bớt.'], ['保険料を軽減する制度がある。', 'Có chế độ giảm phí bảo hiểm.']]],
    '受給資格者証': ['じゅきゅうしかくしゃしょう', 'THỤ CẤP TƯ CÁCH GIẢ CHỨNG', 'giấy chứng nhận đủ điều kiện nhận trợ cấp thất nghiệp', [['受給資格者証を窓口で見せてください。', 'Hãy xuất trình giấy chứng nhận đủ điều kiện nhận trợ cấp ở quầy.'], ['受給資格者証はなくさないでね。', 'Đừng làm mất giấy chứng nhận đủ điều kiện nhận trợ cấp nhé.']]],
    '拝見': ['はいけん', 'BÁI KIẾN', 'xin xem (khiêm nhường)', [['書類を拝見します。', 'Tôi xin xem giấy tờ ạ.'], ['パスポートを拝見してもよろしいですか。', 'Tôi xem hộ chiếu của anh được không ạ?']]],
    '確か': ['たしか', 'XÁC', 'chắc chắn, đúng là'],
    '分納': ['ぶんのう', 'PHÂN NẠP', 'nộp chia nhiều đợt, trả góp', [['税金を分納したいと相談した。', 'Tôi xin bàn việc nộp thuế chia nhiều đợt.'], ['分納なら、毎月の負担が軽くなる。', 'Nộp chia đợt thì gánh nặng mỗi tháng nhẹ hơn.']]],
    '手を打つ': ['てをうつ', 'THỦ ĐẢ', 'tính cách xử lý, ra tay xử lý', [['問題が大きくなる前に手を打とう。', 'Hãy xử lý trước khi vấn đề lớn lên.'], ['早く手を打たないと、間に合わない。', 'Không xử lý sớm thì không kịp.']]],
  },
  grammar: {
    g261201112601: { p: '〜を境に', m: 'kể từ…, lấy… làm mốc', n: 'Dùng khi một sự việc làm tình hình đổi hẳn từ thời điểm đó trở đi. Kể chuyện đời sống cũng rất hay gặp.', ex: [['先月を境に、急に忙しくなった。', 'Từ tháng trước, tự nhiên bận hẳn lên.'], ['引っ越しを境に、友達との連絡が減った。', 'Từ sau khi chuyển nhà, liên lạc với bạn bè ít hẳn đi.']] },
    g261201112602: { p: '〜ようであれば', m: 'nếu mà… (thì)', n: 'Cách nói lịch sự của 〜ようなら, hay dùng ở quầy giao dịch khi đưa ra phương án dự phòng.', ex: [['お時間がかかるようであれば、先に帰ってください。', 'Nếu mất thời gian thì anh cứ về trước.'], ['ご不明な点があるようであれば、お電話ください。', 'Nếu có điểm nào chưa rõ thì xin gọi điện cho chúng tôi.']] },
    g261201112603: { p: '〜のも無理はない', m: 'cũng dễ hiểu thôi, không có gì lạ', n: 'Đồng cảm với cảm xúc hoặc hành động của đối phương, cho rằng trong hoàn cảnh đó thì như vậy là tự nhiên.', ex: [['毎日残業なら、疲れるのも無理はない。', 'Ngày nào cũng tăng ca thì mệt cũng dễ hiểu thôi.'], ['怒るのも無理はありません。', 'Anh giận cũng là điều dễ hiểu.']] },
  },
};
