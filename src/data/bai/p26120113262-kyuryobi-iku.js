// N4 · Trung bình · Kiểu truyền hình
const K = 'từ thuần Nhật, không có Hán Việt';
const S = 'từ khẩu ngữ, không có Hán Việt';
export default {
  passage: {
    id: 'p26120113262', lv: 'N4', diff: 'Trung bình', title: '給料はどこへ消える？', vt: 'Lương đi đâu hết rồi?', genre: 'Kiểu truyền hình',
    paras: [[
      { m: '[記者:きしゃ]：「すみません、/お[給料:きゅうりょう]は/[何:なに]に[使って:つかって:使う]いますか。」', c: ['Phóng viên: "Xin lỗi', 'anh dùng tiền lương', 'vào việc gì vậy?"'], t: 'Phóng viên: "Xin lỗi, anh dùng tiền lương vào việc gì vậy?"' },
      { m: '[会社員:かいしゃいん]：「[ぶっちゃけ:ぶっちゃけ]、/ほとんど[食べ物:たべもの]ですね。」', c: ['Nhân viên công ty: "Nói thật là', 'hầu hết là tiền ăn uống."'], t: 'Nhân viên công ty: "Nói thật là hầu hết là tiền ăn uống."' },
      { m: '[記者:きしゃ]：「[自炊:じすい]は/しないんですか。」', c: ['Phóng viên: "Anh không tự nấu ăn', 'sao?"'], t: 'Phóng viên: "Anh không tự nấu ăn sao?"' },
      { m: '[会社員:かいしゃいん]：「[仕事:しごと]が[遅い:おそい]から、/[毎日:まいにち][外食:がいしょく]{しちゃう:g261201132601}んですよ。」', c: ['Nhân viên công ty: "Vì làm việc đến muộn', 'nên ngày nào tôi cũng lỡ đi ăn ngoài mất."'], t: 'Nhân viên công ty: "Vì làm việc đến muộn nên ngày nào tôi cũng lỡ đi ăn ngoài mất."' },
    ], [
      { m: '[記者:きしゃ]：「[一か月:いっかげつ]で/いくら{ぐらい:g261201115603}ですか。」', c: ['Phóng viên: "Một tháng', 'khoảng bao nhiêu tiền?"'], t: 'Phóng viên: "Một tháng khoảng bao nhiêu tiền?"' },
      { m: '[会社員:かいしゃいん]：「[四万円:よんまんえん]{ぐらい:g261201115603}です。/[ヤバい:ヤバい]ですよね。」', c: ['Nhân viên công ty: "Khoảng bốn mươi nghìn yên', 'kinh khủng nhỉ."'], t: 'Nhân viên công ty: "Khoảng bốn mươi nghìn yên. Kinh khủng nhỉ."' },
      { m: '[記者:きしゃ]：「[貯金:ちょきん]は/していますか。」', c: ['Phóng viên: "Anh có để dành tiền', 'không?"'], t: 'Phóng viên: "Anh có để dành tiền không?"' },
    ], [
      { m: '[会社員:かいしゃいん]：「[少し:すこし]だけです。/ボーナスが[出たら:でたら:出る]、/[旅行:りょこう]に[行きたい:いきたい:行く]と[思って:おもって:思う]います。」', c: ['Nhân viên công ty: "Chỉ chút ít thôi', 'nếu có thưởng', 'tôi định đi du lịch."'], t: 'Nhân viên công ty: "Chỉ chút ít thôi. Nếu có thưởng thì tôi định đi du lịch."' },
      { m: '[記者:きしゃ]：「いいですね。/[頑張って:がんばって:頑張る]ください。」', c: ['Phóng viên: "Hay quá nhỉ', 'chúc anh cố gắng nhé."'], t: 'Phóng viên: "Hay quá nhỉ. Chúc anh cố gắng nhé."' },
    ]],
  },
  vocab: {
    '四万円': ['よんまんえん', 'TỨ VẠN VIÊN', 'bốn mươi nghìn yên', [['家賃は四万円です。', 'Tiền nhà là bốn mươi nghìn yên.'], ['食費が四万円もかかる。', 'Tiền ăn tốn tới bốn mươi nghìn yên.']]],
    '自炊': ['じすい', 'TỰ XUY', 'tự nấu ăn', [['最近は自炊するようにしている。', 'Dạo này tôi cố gắng tự nấu ăn.'], ['自炊のほうが安いよ。', 'Tự nấu ăn thì rẻ hơn đấy.']]],
    'ぶっちゃけ': ['ぶっちゃけ', S, 'nói thẳng ra, nói thật là (văn nói, thân mật)', [['ぶっちゃけ、もう疲れた。', 'Nói thật là tôi mệt rồi.'], ['ぶっちゃけ、あの店は高い。', 'Nói thẳng ra là quán đó đắt.']]],
    'ヤバい': ['やばい', S, 'nguy rồi, kinh khủng; cũng dùng khen "đỉnh quá" (văn nói, thân mật)', [['遅刻する、ヤバい！', 'Trễ mất rồi, nguy quá!'], ['このケーキ、ヤバいくらいうまい。', 'Bánh này ngon đến phát sợ.']]],
  },
  grammar: {
    g261201132601: { p: '〜ちゃう/〜じゃう', m: 'lỡ làm mất, làm mất rồi (thân mật)', n: 'Dạng nói của 〜てしまう. Thể て thành 〜ちゃう, thể で thành 〜じゃう. Dùng khi lỡ làm gì hoặc việc cứ thế xảy ra.', ex: [['つい食べちゃった。', 'Lỡ ăn mất rồi.'], ['財布を忘れちゃった。', 'Tôi lỡ quên ví mất.']] },
  },
};
