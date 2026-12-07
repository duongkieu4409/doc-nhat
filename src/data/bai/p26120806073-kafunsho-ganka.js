// N3 · Dễ · Bệnh viện
const K = 'từ thuần Nhật, không có Hán Việt';
export default {
  passage: {
    id: 'p26120806073', lv: 'N3', diff: 'Dễ', title: '花粉症で眼科へ', vt: 'Đi khám mắt vì dị ứng phấn hoa', genre: 'Bệnh viện',
    paras: [[
      { m: '[3月:さんがつ]に[入って:はいって:入る]から、/[目:め]がかゆくて[仕方:しかた]がない。', c: ['Từ khi bước sang tháng ba', 'mắt tôi ngứa không chịu nổi'], t: 'Từ khi bước sang tháng ba, mắt tôi ngứa không chịu nổi.' },
      { m: '[朝:あさ][起きる:おきる]と、/[涙:なみだ]が[止まらなくて:とまらなくて:止まる]、/[仕事:しごと]にも[集中:しゅうちゅう]できない。', c: ['Sáng ngủ dậy', 'nước mắt chảy không ngừng', 'nên cũng không tập trung làm việc được'], t: 'Sáng ngủ dậy là nước mắt chảy không ngừng, nên tôi cũng không tập trung làm việc được.' },
      { m: '[同僚:どうりょう]に[相談:そうだん]したら、/「[眼科:がんか]で[薬:くすり]をもらった{ほうがいい:g261201011703}よ」と[言われた:いわれた:言う]。', c: ['Hỏi đồng nghiệp thì', 'được bảo "nên đến khoa mắt lấy thuốc đấy"'], t: 'Tôi hỏi đồng nghiệp thì được khuyên: "Nên đến khoa mắt lấy thuốc đấy."' },
    ], [
      { m: '[仕事:しごと]が[終わって:おわって:終わる]から、/[会社:かいしゃ]の[近く:ちかく]の[眼科:がんか]に[行った:いった:行く]。', c: ['Sau khi xong việc', 'tôi đến khoa mắt gần công ty'], t: 'Sau khi xong việc, tôi đến khoa mắt gần công ty.' },
      { m: '[受付:うけつけ]で/[保険証:ほけんしょう]を[出して:だして:出す]、/[問診票:もんしんひょう]に[症状:しょうじょう]を[書いた:かいた:書く]。', c: ['Ở quầy tiếp tân', 'tôi đưa thẻ bảo hiểm', 'và ghi triệu chứng vào phiếu hỏi bệnh'], t: 'Ở quầy tiếp tân, tôi đưa thẻ bảo hiểm và ghi triệu chứng vào phiếu hỏi bệnh.' },
      { m: '[医者:いしゃ]は/[目:め]の[中:なか]を[ライト:ライト]で[見て:みて:見る]、/「[花粉症:かふんしょう]による[アレルギー:アレルギー][性:せい][結膜炎:けつまくえん]ですね」と[言った:いった:言う]。', c: ['Bác sĩ soi vào bên trong mắt', 'bằng đèn rồi', 'nói "Đây là viêm kết mạc dị ứng do phấn hoa"'], t: 'Bác sĩ soi đèn vào mắt tôi rồi nói: "Đây là viêm kết mạc dị ứng do phấn hoa."' },
    ], [
      { m: '[目薬:めぐすり]と[飲み薬:のみぐすり]を[出して:だして:出す][もらった:もらった:もらう]。', c: ['Bác sĩ kê cho tôi thuốc nhỏ mắt và thuốc uống'], t: 'Bác sĩ kê cho tôi thuốc nhỏ mắt và thuốc uống.' },
      { m: '[目薬:めぐすり]は[1日:いちにち]に[4回:よんかい]、/[飲み薬:のみぐすり]は[寝る:ねる][前:まえ]に[飲む:のむ]ように[言われた:いわれた:言う]。', c: ['Thuốc nhỏ mắt thì một ngày bốn lần', 'thuốc uống thì được dặn uống trước khi ngủ'], t: 'Tôi được dặn nhỏ mắt mỗi ngày bốn lần, còn thuốc uống thì uống trước khi ngủ.' },
      { m: '[外:そと]に[出る:でる][時:とき]は/[メガネ:めがね]とマスクを[つける:つける]ように、とも[言われた:いわれた:言う]。', c: ['Khi ra ngoài', 'tôi cũng được dặn đeo kính và khẩu trang'], t: 'Bác sĩ còn dặn khi ra ngoài thì nên đeo kính và khẩu trang.' },
      { m: '[薬局:やっきょく]で[薬:くすり]を[受け取って:うけとって:受け取る]、/[少し:すこし]ほっとして[帰った:かえった:帰る]。', c: ['Nhận thuốc ở hiệu thuốc', 'rồi hơi yên tâm đi về'], t: 'Tôi nhận thuốc ở hiệu thuốc rồi đi về, trong lòng nhẹ nhõm hơn một chút.' },
    ]],
  },
  vocab: {
    '涙': ['なみだ', 'LỆ', 'nước mắt', [['悲しくて涙が出た。', 'Buồn quá nên tôi bật khóc.'], ['花粉で涙が止まらない。', 'Phấn hoa làm nước mắt chảy mãi.']]],
    '眼科': ['がんか', 'NHÃN KHOA', 'khoa mắt', [['眼科で目の検査をした。', 'Tôi đi kiểm tra mắt ở khoa mắt.'], ['近くにいい眼科がありますか。', 'Gần đây có phòng khám mắt nào tốt không?']]],
    'ライト': ['ライト', 'từ mượn tiếng Anh (light), không có Hán Việt', 'đèn, ánh sáng', [['ライトをつけてください。', 'Hãy bật đèn lên.'], ['自転車のライトが切れた。', 'Đèn xe đạp bị hỏng.']]],
    'アレルギー': ['アレルギー', 'từ mượn (Allergie), không có Hán Việt', 'dị ứng', [['卵アレルギーがあります。', 'Tôi bị dị ứng trứng.'], ['アレルギーで鼻が詰まった。', 'Vì dị ứng nên mũi tôi bị nghẹt.']]],
    '性': ['せい', 'TÍNH', 'tính (hậu tố chỉ tính chất)'],
    '結膜炎': ['けつまくえん', 'KẾT MẠC VIÊM', 'viêm kết mạc', [['結膜炎で目が真っ赤になった。', 'Tôi bị viêm kết mạc nên mắt đỏ ngầu.'], ['結膜炎はうつることがある。', 'Viêm kết mạc có thể lây.']]],
    '飲み薬': ['のみぐすり', 'ẨM DƯỢC', 'thuốc uống', [['飲み薬は食後に飲む。', 'Thuốc uống thì uống sau bữa ăn.'], ['飲み薬が苦手な子どもも多い。', 'Cũng có nhiều trẻ ghét thuốc uống.']]],
    'メガネ': ['めがね', 'từ thuần Nhật (viết katakana), không có Hán Việt', 'kính mắt', [['メガネをかけると楽です。', 'Đeo kính thì dễ chịu hơn.'], ['メガネを忘れて、字が読めない。', 'Tôi quên kính nên không đọc được chữ.']]],
  },
  grammar: {
  },
};
