// N4 · Trung bình · Giao thông
const K = 'từ thuần Nhật, không có Hán Việt';
export default {
  passage: {
    id: 'p26120306082', lv: 'N4', diff: 'Trung bình', title: '定期券を買いたい', vt: 'Muốn mua vé tháng', genre: 'Giao thông',
    paras: [[
      { m: '[私:わたし]：「すみません、/[定期券:ていきけん]を[買い:かい:買う]{たい:g261201005609}んですが。」', c: ['Xin lỗi', 'tôi muốn mua vé tháng'], t: '[Tôi]: "Xin lỗi, tôi muốn mua vé tháng."' },
      { m: '[駅員:えきいん]：「どこからどこまでですか。/[期間:きかん]は[1か月:いっかげつ]、/[3か月:さんかげつ]、/[6か月:ろっかげつ]がありますよ。」', c: ['Từ ga nào đến ga nào ạ?', 'Thời hạn có loại 1 tháng,', '3 tháng', 'và 6 tháng đấy'], t: '[Nhân viên ga]: "Từ ga nào đến ga nào ạ? Thời hạn có loại 1 tháng, 3 tháng và 6 tháng đấy."' },
      { m: '[私:わたし]：「[家:いえ]の[近く:ちかく]の[駅:えき]から、/[学校:がっこう]の[駅:えき]までです。/[1か月:いっかげつ]でお[願い:ねがい]します。」', c: ['Từ ga gần nhà', 'đến ga gần trường', 'Cho tôi loại 1 tháng ạ'], t: '[Tôi]: "Từ ga gần nhà đến ga gần trường. Cho tôi loại 1 tháng ạ."' },
      { m: '[駅員:えきいん]：「[学生:がくせい]さんですか。/[通学:つうがく][定期:ていき]は[安く:やすく:安い]なりますが、/[学生証:がくせいしょう]を[見せて:みせて:見せる]{もらえますか:g261201021706}。」', c: ['Bạn là sinh viên à?', 'Vé tháng đi học rẻ hơn', 'nhưng cho tôi xem thẻ sinh viên được không?'], t: '[Nhân viên ga]: "Bạn là sinh viên à? Vé tháng đi học rẻ hơn, nhưng cho tôi xem thẻ sinh viên được không?"' },
    ], [
      { m: '[私:わたし]：「あ、/[家:いえ]に[忘れて:わすれて:忘れる]{しまいました:g261201005606}。」', c: ['Ôi', 'tôi lỡ để quên ở nhà mất rồi'], t: '[Tôi]: "Ôi, tôi lỡ để quên ở nhà mất rồi."' },
      { m: '[駅員:えきいん]：「[申し訳:もうしわけ]ありませんが、/[学生証:がくせいしょう]{がないと:g261203060802}、/[通学:つうがく][定期:ていき]は[買えません:かえません:買える]。/[普通:ふつう]の[定期券:ていきけん]なら、/[今:いま][買えます:かえます:買える]よ。」', c: ['Rất tiếc', 'nếu không có thẻ sinh viên', 'thì không mua được vé tháng đi học', 'Còn vé tháng thường', 'thì bây giờ mua được đấy'], t: '[Nhân viên ga]: "Rất tiếc, nếu không có thẻ sinh viên thì không mua được vé tháng đi học. Còn vé tháng thường thì bây giờ mua được đấy."' },
      { m: '[私:わたし]：「[普通:ふつう]のは[高い:たかい]ですね。/[明日:あした][学生証:がくせいしょう]を[持って:もって:持つ]、/また[来ます:きます:来る]。」', c: ['Vé thường đắt nhỉ', 'Ngày mai tôi sẽ mang thẻ sinh viên', 'rồi lại đến'], t: '[Tôi]: "Vé thường đắt nhỉ. Ngày mai tôi sẽ mang thẻ sinh viên rồi lại đến."' },
      { m: '[駅員:えきいん]：「そうですか。/[次:つぎ]は[学生証:がくせいしょう]を[忘れ:わすれ:忘れる]ずに、/[お金:おかね]も[用意:ようい]して[おいて:おいて:おく]ください。」', c: ['Vậy à', 'Lần sau bạn đừng quên thẻ sinh viên', 'và nhớ chuẩn bị sẵn tiền nhé'], t: '[Nhân viên ga]: "Vậy à. Lần sau bạn đừng quên thẻ sinh viên, và nhớ chuẩn bị sẵn tiền nhé."' },
    ]],
  },
  vocab: {
    '6か月': ['ろっかげつ', 'LỤC NGUYỆT', '6 tháng'],
    '通学': ['つうがく', 'THÔNG HỌC', 'đi học (đi đến trường)', [['通学に一時間かかる。', 'Đi học mất một tiếng.'], ['自転車で通学している。', 'Tôi đi học bằng xe đạp.']]],
    '定期': ['ていき', 'ĐỊNH KỲ', 'định kỳ; vé tháng (nói tắt)', [['定期を買ったほうが安い。', 'Mua vé tháng thì rẻ hơn.'], ['定期の期限が切れた。', 'Vé tháng đã hết hạn.']]],
    'おく': ['おく', K, 'đặt, để (〜ておく: làm sẵn)', [['荷物はここに置いておいて。', 'Cứ để hành lý ở đây nhé.'], ['先に予約しておく。', 'Đặt chỗ trước sẵn.']]],
  },
  grammar: {
    g261203060802: { p: '〜がないと〜ない', m: 'nếu không có … thì không …', n: 'Nói điều kiện bắt buộc: thiếu thứ gì đó thì không làm được việc kia.', ex: [['パスポートがないと、銀行で口座が作れません。', 'Nếu không có hộ chiếu thì không mở được tài khoản ở ngân hàng.'], ['予約がないと、入れません。', 'Không đặt chỗ trước thì không vào được.']] },
  },
};
