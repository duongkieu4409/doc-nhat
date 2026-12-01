// N3 · Khó · Gia đình
const K = 'từ thuần Nhật, không có Hán Việt';
export default {
  passage: {
    id: 'p26120111563', lv: 'N3', diff: 'Khó', title: '息子のインフルエンザ', vt: 'Con trai bị cúm', genre: 'Gia đình',
    paras: [[
      { m: '[月曜日:げつようび]の[朝:あさ]、/[息子:むすこ]が[三十九度:さんじゅうくど]の[熱:ねつ]を[出した:だした:出す]ので、/[急いで:いそいで:急ぐ][小児科:しょうにか]に[連れて:つれて:連れる]いった。', c: ['Sáng thứ hai', 'con trai tôi sốt tới 39 độ nên', 'tôi vội đưa cháu đến khoa nhi'], t: 'Sáng thứ hai, con trai tôi sốt tới 39 độ nên tôi vội đưa cháu đến khoa nhi.' },
      { m: '[鼻:はな]の[検査:けんさ]で[インフルエンザ:いんふるえんざ]と[分かり:わかり:分かる]、/[薬:くすり]をもらって[帰った:かえった:帰る]。', c: ['Xét nghiệm mũi cho biết là cúm', 'tôi lấy thuốc rồi về'], t: 'Xét nghiệm mũi cho biết là cúm, tôi lấy thuốc rồi về nhà.' },
      { m: '[医者:いしゃ]に「[熱:ねつ]が[下がって:さがって:下がる]も、/[学校:がっこう]は[五日:いつか]ぐらい[休む:やすむ]ことになります」と[言われた:いわれた:言う]。', c: ['Bác sĩ nói: "Dù đã hạ sốt', 'thì cháu vẫn phải nghỉ học khoảng năm ngày"'], t: 'Bác sĩ nói: "Dù đã hạ sốt thì cháu vẫn phải nghỉ học khoảng năm ngày."' },
    ], [
      { m: '[学校:がっこう]には[電話:でんわ]で[連絡:れんらく]し、/[あとで:あとで][出席停止:しゅっせきていし]の[届:とどけ]を[出す:だす]{ように言われた:ようにいわれた:g261201025703}。', c: ['Tôi gọi điện báo cho trường', 'và được dặn sau đó nộp giấy xin nghỉ do bệnh truyền nhiễm'], t: 'Tôi gọi điện báo cho trường và được dặn sau đó nộp giấy báo nghỉ do bệnh truyền nhiễm.' },
      { m: '[私:わたし]も[仕事:しごと]を[休まなければ:やすまなければ:休む]ならないが、/[今月:こんげつ]は[休んで:やすんで:休む]{ばかり:g261201011702}なので、/[会社:かいしゃ]に[電話:でんわ]するのが[気が重かった:きがおもかった:気が重い]。', c: ['Tôi cũng phải xin nghỉ làm nhưng', 'tháng này toàn nghỉ thôi nên', 'gọi điện cho công ty thấy nặng nề trong lòng'], t: 'Tôi cũng phải xin nghỉ làm, nhưng tháng này toàn nghỉ thôi nên gọi điện cho công ty thấy nặng nề trong lòng.' },
      { m: 'でも[上司:じょうし]は「[子ども:こども]が[治る:なおる]まで[ゆっくり:ゆっくり][看病:かんびょう]して[あげて:あげて:あげる]ください」と[言って:いって:言う]くれて、/[ほっと:ほっと]した。', c: ['Nhưng sếp nói: "Cứ thong thả chăm cháu cho đến khi khỏi nhé"', 'nên tôi thở phào'], t: 'Nhưng sếp nói: "Cứ thong thả chăm cháu cho đến khi khỏi nhé", nên tôi thở phào.' },
    ], [
      { m: '[二日目:ふつかめ]には[熱:ねつ]が[下がった:さがった:下がる]が、/[咳:せき]が[止まらず:とまらず:止まる]、/[夜:よる]もよく[眠れ:ねむれ:眠る]なかった{ようだ:g261201082603}。', c: ['Đến ngày thứ hai thì cháu hạ sốt nhưng', 'ho không dứt', 'hình như đêm cũng ngủ không ngon'], t: 'Đến ngày thứ hai thì cháu hạ sốt, nhưng ho không dứt, hình như đêm cũng ngủ không ngon.' },
      { m: '[うつる:うつる]と[困る:こまる]ので、/[家:いえ]では[マスク:ますく]を[つけて:つけて:つける]、/[こまめに:こまめに][手:て]を[洗う:あらう]{ようにした:g261201025702}。', c: ['Vì lây thì phiền nên', 'ở nhà tôi đeo khẩu trang', 'và cố gắng rửa tay thường xuyên'], t: 'Vì lây thì phiền nên ở nhà tôi đeo khẩu trang và cố gắng rửa tay thường xuyên.' },
      { m: '[幸い:さいわい]、/[私:わたし]にはうつらなかったが、/[週末:しゅうまつ]の[旅行:りょこう]は[あきらめる:あきらめる]{ことになった:g8}。', c: ['May là', 'tôi không bị lây nhưng', 'chuyến du lịch cuối tuần thì đành bỏ'], t: 'May là tôi không bị lây, nhưng chuyến du lịch cuối tuần thì đành bỏ.' },
      { m: '[元気:げんき]になった[息子:むすこ]は[早く:はやく][学校:がっこう]に[行きたい:いきたい:行く]と[言って:いって:言う]いるが、/[もう:もう][大丈夫:だいじょうぶ]な{はず:g261201005603}でも、/[念のため:ねんのため][決められた:きめられた:決める][日数:にっすう]は[家:いえ]で[休ませる:やすませる]つもりだ。', c: ['Con trai đã khỏe lại cứ đòi sớm được đi học', 'nhưng dù lẽ ra đã ổn rồi', 'cho chắc ăn tôi định cho cháu nghỉ ở nhà đủ số ngày quy định'], t: 'Con trai đã khỏe lại cứ đòi sớm được đi học, nhưng dù lẽ ra đã ổn rồi, cho chắc ăn tôi vẫn định cho cháu nghỉ ở nhà đủ số ngày quy định.' },
    ]],
  },
  vocab: {
    '鼻': ['はな', 'TỴ', 'mũi', [['鼻が詰まって眠れない。', 'Nghẹt mũi nên không ngủ được.'], ['鼻をかんでから診察室に入った。', 'Tôi xì mũi rồi mới vào phòng khám.']]],
    'インフルエンザ': ['いんふるえんざ', 'từ mượn tiếng Anh (influenza)', 'cúm', [['今年はインフルエンザが流行っている。', 'Năm nay cúm đang lan rộng.'], ['インフルエンザの予防接種を受けた。', 'Tôi đã tiêm phòng cúm.']]],
    '五日': ['いつか', 'NGŨ NHẬT', 'năm ngày; ngày mồng năm', [['五日休むことになった。', 'Tôi phải nghỉ năm ngày.'], ['来月の五日は予定がある。', 'Mồng năm tháng sau tôi có hẹn.']]],
    'あとで': ['あとで', K, 'sau đó, lát nữa', [['あとで電話するね。', 'Lát nữa mình gọi lại nhé.'], ['あとで連絡します。', 'Tôi sẽ liên lạc sau.']]],
    '出席停止': ['しゅっせきていし', 'XUẤT TỊCH ĐÌNH CHỈ', 'nghỉ học theo quy định (do bệnh truyền nhiễm)', [['インフルエンザで出席停止になった。', 'Vì cúm nên con bị cho nghỉ học theo quy định.'], ['出席停止の間は学校に行けない。', 'Trong thời gian nghỉ theo quy định thì không đến trường được.']]],
    '届': ['とどけ', 'GIỚI', 'giấy báo, đơn khai báo', [['欠席の届を出した。', 'Tôi đã nộp giấy báo vắng mặt.'], ['住所変更の届を忘れずに出してね。', 'Nhớ nộp đơn đổi địa chỉ nhé.']]],
    '看病': ['かんびょう', 'KHÁN BỆNH', 'chăm sóc người bệnh', [['一晩中、子どもを看病した。', 'Tôi chăm con ốm suốt cả đêm.'], ['看病で疲れて、私も風邪をひいた。', 'Chăm bệnh mệt quá nên tôi cũng cảm.']]],
    'あげる': ['あげる', K, 'cho, làm cho (ai đó)', [['友達に花をあげた。', 'Tôi tặng bạn bó hoa.'], ['手伝ってあげようか？', 'Để mình giúp cho nhé?']]],
    '二日目': ['ふつかめ', 'NHỊ NHẬT MỤC', 'ngày thứ hai', [['旅行の二日目は雨だった。', 'Ngày thứ hai của chuyến đi trời mưa.'], ['入院二日目で、少し元気になった。', 'Ngày thứ hai nằm viện, tôi khỏe hơn chút.']]],
    'うつる': ['うつる', K, 'lây (bệnh)', [['風邪がうつるといけないから、離れて座って。', 'Kẻo lây cảm, ngồi xa ra nhé.'], ['妹にインフルエンザがうつった。', 'Em gái tôi bị lây cúm.']]],
    'マスク': ['ますく', 'từ mượn tiếng Anh (mask)', 'khẩu trang', [['電車ではマスクをつけている。', 'Trên tàu tôi đeo khẩu trang.'], ['マスクを忘れて、コンビニで買った。', 'Quên khẩu trang nên tôi mua ở cửa hàng tiện lợi.']]],
    'あきらめる': ['あきらめる', K, 'từ bỏ, đành bỏ', [['雨なので、遠足はあきらめた。', 'Trời mưa nên đành bỏ buổi dã ngoại.'], ['最後まであきらめないで。', 'Đừng bỏ cuộc cho đến phút cuối.']]],
    'もう': ['もう', K, 'đã, rồi; nữa', [['もう食べた？', 'Ăn rồi chưa?'], ['もう少しだけ待って。', 'Chờ thêm chút nữa thôi.']]],
    '日数': ['にっすう', 'NHẬT SỐ', 'số ngày', [['休みの日数が足りない。', 'Số ngày nghỉ không đủ.'], ['手続きに必要な日数を聞いた。', 'Tôi hỏi số ngày cần cho thủ tục.']]],
  },
  grammar: {},
};
