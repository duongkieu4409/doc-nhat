// N2 · Trung bình · Bệnh viện, thủ tục
const K = 'từ thuần Nhật, không có Hán Việt';
export default {
  passage: {
    id: 'p26120111364', lv: 'N2', diff: 'Trung bình', title: 'マイナ保険証で受診した', vt: 'Khám bệnh bằng thẻ My Number', genre: 'Bệnh viện, thủ tục',
    paras: [[
      { m: '[風邪:かぜ]をひいて[近所:きんじょ]の[内科:ないか]に[行った:いった:行く]{ところ:g33}、/[受付:うけつけ]で/「[古い:ふるい][保険証:ほけんしょう]はもう[使えません:つかえません:使える]」と[言われた:いわれた:言う]。', c: ['Tôi bị cảm nên đến phòng khám nội gần nhà thì', 'ở quầy tiếp tân', 'bị bảo "thẻ bảo hiểm y tế cũ giờ không dùng được nữa"'], t: 'Tôi bị cảm nên đến phòng khám nội gần nhà, thì ở quầy tiếp tân bị bảo "thẻ bảo hiểm y tế cũ giờ không dùng được nữa".' },
      { m: '[私:わたし]はマイナンバーカードは[持って:もって:持つ]いるのに、/[健康保険証:けんこうほけんしょう]として[使う:つかう]ための[登録:とうろく]をしていなかったのだ。', c: ['Tôi có thẻ My Number vậy mà', 'tôi lại chưa đăng ký để dùng nó làm thẻ bảo hiểm y tế'], t: 'Tôi có thẻ My Number, vậy mà tôi lại chưa đăng ký để dùng nó làm thẻ bảo hiểm y tế.' },
      { m: '[受付:うけつけ]の[女性:じょせい]が[親切:しんせつ]に[教えて:おしえて:教える]くれたので、/その[場:ば]で[登録:とうろく]を[済ませる:すませる]ことができた。', c: ['Nhờ chị ở quầy tiếp tân chỉ bảo tận tình nên', 'tôi đã đăng ký xong ngay tại chỗ'], t: 'Nhờ chị ở quầy tiếp tân chỉ bảo tận tình nên tôi đã đăng ký xong ngay tại chỗ.' },
    ], [
      { m: '[顔認証:かおにんしょう]の[機械:きかい]にカードを[置いて:おいて:置く]、/[画面:がめん]の[案内:あんない]に[従って:したがって:従う]/ボタンを[押す:おす]だけで、/[手続き:てつづき]は[数分:すうふん]で[終わった:おわった:終わる]。', c: ['Chỉ cần đặt thẻ lên máy nhận diện khuôn mặt', 'làm theo hướng dẫn trên màn hình', 'rồi bấm nút', 'thủ tục xong trong vài phút'], t: 'Chỉ cần đặt thẻ lên máy nhận diện khuôn mặt, làm theo hướng dẫn trên màn hình rồi bấm nút, thủ tục xong trong vài phút.' },
      { m: '[次回:じかい]からは、/[受付:うけつけ]でカードを[機械:きかい]に[かざす:かざす]だけでいいそうだ。', c: ['Từ lần sau', 'chỉ cần áp thẻ vào máy ở quầy tiếp tân là được'], t: 'Từ lần sau, nghe nói chỉ cần áp thẻ vào máy ở quầy tiếp tân là được.' },
      { m: '[薬局:やっきょく]でも[同じ:おなじ]カードで[済んだ:すんだ:済む]ので、/[財布:さいふ]に[保険証:ほけんしょう]を[入れて:いれて:入れる]おく[必要:ひつよう]がなくなった。', c: ['Ở hiệu thuốc cũng chỉ cần dùng thẻ đó nên', 'tôi không còn phải để thẻ bảo hiểm trong ví nữa'], t: 'Ở hiệu thuốc cũng chỉ cần dùng thẻ đó nên tôi không còn phải để thẻ bảo hiểm trong ví nữa.' },
    ], [
      { m: 'マイナ[保険証:ほけんしょう]を[持って:もって:持つ]いない[人:ひと]には、/[加入:かにゅう]している[健康保険:けんこうほけん]から/[資格確認書:しかくかくにんしょ]が[送られて:おくられて:送る]くるので、/それを[持って:もって:持つ]いけば/[今まで:いままで]{どおり:g261201041605}[診て:みて:診る]もらえるそうだ。', c: ['Với người không có thẻ bảo hiểm My Number', 'bên bảo hiểm y tế mà họ tham gia', 'sẽ gửi giấy xác nhận tư cách', 'nên cứ mang giấy đó đi', 'thì vẫn được khám như trước nay'], t: 'Với người không có thẻ bảo hiểm My Number, bên bảo hiểm y tế mà họ tham gia sẽ gửi giấy xác nhận tư cách, nên cứ mang giấy đó đi thì vẫn được khám như trước nay.' },
      { m: '[窓口:まどぐち]で[払う:はらう][金額:きんがく]も、/[今まで:いままで]と[同じ:おなじ]{三割のまま:さんわりのまま:g261201052605}だった。', c: ['Số tiền phải trả ở quầy cũng', 'vẫn giữ nguyên ba mươi phần trăm như trước'], t: 'Số tiền phải trả ở quầy cũng vẫn giữ nguyên ba mươi phần trăm như trước.' },
      { m: '[面倒:めんどう]だからと[後回し:あとまわし]にしていたが、/もっと[早く:はやく][やって:やって:やる]{おけばよかった:g37}。', c: ['Tôi đã lần lữa vì ngại phiền phức', 'nhưng đáng lẽ nên làm sớm hơn'], t: 'Tôi đã lần lữa vì ngại phiền phức, nhưng đáng lẽ nên làm sớm hơn.' },
    ]],
  },
  vocab: {
    '顔認証': ['かおにんしょう', 'NHAN NHẬN CHỨNG', 'nhận diện khuôn mặt', [['顔認証でスマホのロックを外す。', 'Tôi mở khóa điện thoại bằng nhận diện khuôn mặt.'], ['病院の受付に顔認証の機械がある。', 'Ở quầy tiếp tân bệnh viện có máy nhận diện khuôn mặt.']]],
    '従う': ['したがう', 'TÙNG', 'làm theo, tuân theo', [['先生の指示に従う。', 'Làm theo chỉ dẫn của thầy cô.'], ['ルールに従わないと困る。', 'Không tuân theo quy tắc thì rắc rối.']]],
    '数分': ['すうふん', 'SỐ PHÂN', 'vài phút', [['数分で終わりますよ。', 'Chỉ vài phút là xong thôi.'], ['数分待ってください。', 'Xin đợi vài phút.']]],
    'かざす': ['かざす', K, 'áp (thẻ) vào, giơ lên trước', [['カードを機械にかざしてください。', 'Hãy áp thẻ vào máy.'], ['スマホをかざすだけで払える。', 'Chỉ cần áp điện thoại là trả tiền được.']]],
    '資格確認書': ['しかくかくにんしょ', 'TƯ CÁCH XÁC NHẬN THƯ', 'giấy xác nhận tư cách (tham gia bảo hiểm y tế)', [['保険証の代わりに資格確認書が届いた。', 'Giấy xác nhận tư cách được gửi đến thay cho thẻ bảo hiểm.'], ['資格確認書を病院の窓口で見せる。', 'Xuất trình giấy xác nhận tư cách ở quầy bệnh viện.']]],
    'やる': ['やる', K, 'làm'],
  },
  grammar: {},
};
