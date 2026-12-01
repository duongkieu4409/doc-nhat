// N2 · Trung bình · Nhà ở
const K = 'từ thuần Nhật, không có Hán Việt';
export default {
  passage: {
    id: 'p26120108072', lv: 'N2', diff: 'Trung bình', title: '家賃の値上げ通知', vt: 'Thông báo tăng tiền nhà', genre: 'Nhà ở',
    paras: [[
      { m: '[先週:せんしゅう]、/[管理会社:かんりがいしゃ]から「[来月:らいげつ]から[家賃:やちん]を[値上げ:ねあげ]します」{という:g261201023707}[通知:つうち]が[届いた:とどいた:届く]。', c: ['Tuần trước', 'công ty quản lý gửi đến thông báo "từ tháng sau sẽ tăng tiền nhà"'], t: 'Tuần trước, công ty quản lý gửi đến thông báo "từ tháng sau sẽ tăng tiền nhà".' },
      { m: '[金額:きんがく]は[月:つき]に[6000円:ろくせんえん]の[アップ:あっぷ]で、/[今:いま]の[給料:きゅうりょう]では/[正直:しょうじき][痛い:いたい]。', c: ['Số tiền là tăng sáu nghìn yên mỗi tháng', 'với mức lương hiện giờ', 'nói thật là khá đau'], t: 'Số tiền là tăng sáu nghìn yên mỗi tháng, với mức lương hiện giờ thì nói thật là khá đau.' },
      { m: '[理由:りゆう]は「[物価:ぶっか][上昇:じょうしょう]のため」とだけ[書かれて:かかれて:書く]いて、/[納得:なっとく]できる[説明:せつめい]はなかった。', c: ['Lý do chỉ ghi vỏn vẹn "do vật giá tăng"', 'và không có lời giải thích nào thuyết phục'], t: 'Lý do chỉ ghi vỏn vẹn "do vật giá tăng", không có lời giải thích nào thuyết phục.' },
      { m: '[契約書:けいやくしょ]を[読み返して:よみかえして:読み返す]みると、/[更新:こうしん]のときに[家賃:やちん]を[見直す:みなおす]{ことがある:g261201005615}と[書いて:かいて:書く]あった。', c: ['Đọc lại hợp đồng thì', 'thấy có ghi là khi gia hạn thì đôi khi tiền nhà được xem xét lại'], t: 'Đọc lại hợp đồng thì thấy có ghi là khi gia hạn, đôi khi tiền nhà sẽ được xem xét lại.' },
    ], [
      { m: '[一方的:いっぽうてき]に[上げられる:あげられる:上げる]のはおかしいと[思い:おもい:思う]、/[ネット:ねっと]で[調べ:しらべ:調べる]{たところ:g33}、/[家賃:やちん]の[増額:ぞうがく]は[貸す:かす][側:がわ]が[勝手:かって]に[決める:きめる]ものではなく、/[話し合い:はなしあい]で[決める:きめる]のが[原則:げんそく]だと[分かった:わかった:分かる]。', c: ['Nghĩ rằng bị tăng đơn phương như vậy là vô lý', 'tôi tra mạng thì thấy', 'tăng tiền nhà không phải việc bên cho thuê muốn quyết là quyết', 'mà nguyên tắc là bàn bạc rồi mới quyết định'], t: 'Nghĩ bị tăng đơn phương như vậy là vô lý, tôi tra mạng thì biết tăng tiền nhà không phải việc bên cho thuê muốn quyết là quyết, mà nguyên tắc là hai bên bàn bạc rồi mới quyết định.' },
      { m: '[管理会社:かんりがいしゃ]に[電話:でんわ]して、/「[納得:なっとく]できないので、/[根拠:こんきょ]を[教えて:おしえて:教える]{いただけませんか:g261201045602}」と[伝えた:つたえた:伝える]。', c: ['Tôi gọi cho công ty quản lý', 'nói rằng "Vì tôi chưa thể chấp nhận được', 'anh vui lòng cho tôi biết căn cứ được không ạ"'], t: 'Tôi gọi cho công ty quản lý, nói rằng: "Vì tôi chưa thể chấp nhận được, anh vui lòng cho tôi biết căn cứ được không ạ?"' },
      { m: '[相手:あいて]は[最初:さいしょ]、/「[ほか:ほか]の[部屋:へや]も[みんな:みんな][同じ:おなじ]ですから」の[一点張り:いってんばり]だったが、/[こちら:こちら]も[引き下がらなかった:ひきさがらなかった:引き下がる]。', c: ['Ban đầu bên kia cứ khăng khăng', '"Các phòng khác cũng đều như nhau cả"', 'nhưng phía tôi cũng không chịu lùi'], t: 'Ban đầu bên kia cứ khăng khăng "các phòng khác cũng đều như nhau cả", nhưng tôi cũng không chịu lùi.' },
      { m: '[結局:けっきょく]、/[上げ幅:あげはば]を[半分:はんぶん]に[抑える:おさえる]という[条件:じょうけん]で、/[話がまとまった:はなしがまとまった:話がまとまる]。', c: ['Rốt cuộc', 'với điều kiện kìm mức tăng xuống còn một nửa', 'hai bên đã thỏa thuận xong'], t: 'Rốt cuộc, hai bên thỏa thuận xong với điều kiện kìm mức tăng xuống còn một nửa.' },
    ], [
      { m: '[口約束:くちやくそく]だけでは[後:あと]で[言った:いった:言う][言わない:いわない:言う]の[争い:あらそい]に[なり:なり:なる]{かねない:g261201035601}ので、/[合意:ごうい]した[内容:ないよう]は[書面:しょめん]にしてもらった。', c: ['Chỉ hứa miệng thì về sau rất dễ thành cãi nhau "có nói / không nói"', 'nên tôi nhờ họ lập nội dung đã thỏa thuận thành văn bản'], t: 'Chỉ hứa miệng thì về sau rất dễ thành cãi nhau "có nói / không nói", nên tôi nhờ họ lập nội dung đã thỏa thuận thành văn bản.' },
      { m: 'もし[話:はなし]がつかなくても、/[簡易裁判所:かんいさいばんしょ]の[調停:ちょうてい]を[使う:つかう]という[方法:ほうほう]もあると[聞いた:きいた:聞く]。', c: ['Nghe nói dù có không thỏa thuận được', 'vẫn còn cách nhờ hòa giải ở tòa án giản lược'], t: 'Nghe nói dù không thỏa thuận được thì vẫn còn cách nhờ hòa giải ở tòa án giản lược.' },
      { m: '[何:なに]も[知らない:しらない]{まま:g261201052605}[黙って:だまって:黙る][払って:はらって:払う]いたら、/[毎年:まいとし][上がって:あがって:上がる]いた{かもしれない:g261201013708}。', c: ['Nếu cứ không biết gì mà lặng lẽ trả', 'có lẽ năm nào cũng bị tăng'], t: 'Nếu cứ không biết gì mà lặng lẽ trả tiền, có lẽ năm nào tôi cũng bị tăng.' },
      { m: 'おかしいと[感じたら:かんじたら:感じる]、/まず[声:こえ]を[上げる:あげる]ことが[大切:たいせつ]だと[実感:じっかん]した。', c: ['Nếu thấy có gì đó vô lý', 'thì trước hết lên tiếng mới là điều quan trọng, tôi đã thấm thía điều đó'], t: 'Nếu thấy có gì đó vô lý thì trước hết cứ lên tiếng, đó là điều quan trọng, tôi đã thấm thía điều này.' },
    ]],
  },
  vocab: {
    'こちら': ['こちら', 'từ thuần Nhật, không có Hán Việt', 'phía này, chúng tôi/tôi'],
    'なる': ['なる', 'từ thuần Nhật, không có Hán Việt', 'trở thành, trở nên'],
    'ほか': ['ほか', 'từ thuần Nhật, không có Hán Việt', 'cái khác, ngoài ra'],
    'アップ': ['あっぷ', 'từ vay mượn (up), không có Hán Việt', 'tăng lên', [['来月から家賃がアップする。', 'Từ tháng sau tiền nhà sẽ tăng.'], ['給料アップを会社に頼んだ。', 'Tôi đã xin công ty tăng lương.']]],
    'ネット': ['ねっと', 'từ vay mượn (net), không có Hán Việt', 'mạng Internet'],
    '上げ幅': ['あげはば', 'THƯỢNG PHÚC', 'mức tăng', [['家賃の上げ幅が大きすぎる。', 'Mức tăng tiền nhà quá lớn.'], ['上げ幅を小さくしてもらった。', 'Tôi nhờ họ giảm mức tăng xuống.']]],
    '上昇': ['じょうしょう', 'THƯỢNG THĂNG', 'tăng lên, leo thang', [['物価が上昇している。', 'Vật giá đang tăng.'], ['気温が急に上昇した。', 'Nhiệt độ bỗng tăng vọt.']]],
    '争い': ['あらそい', 'TRANH', 'sự tranh cãi, tranh chấp', [['家賃のことで争いになった。', 'Đã xảy ra tranh cãi về tiền nhà.'], ['争いは避けたい。', 'Tôi muốn tránh tranh chấp.']]],
    '値上げ': ['ねあげ', 'TRỊ THƯỢNG', 'tăng giá', [['来月からバスが値上げされる。', 'Từ tháng sau xe buýt tăng giá.'], ['電気代の値上げは痛い。', 'Tăng giá điện thật đau ví.']]],
    '6000円': ['ろくせんえん', 'LỤC THIÊN VIÊN', 'sáu nghìn yên'],
    '勝手': ['かって', 'THẮNG THỦ', 'tùy tiện, tự ý', [['勝手に決めないでください。', 'Xin đừng tự ý quyết định.'], ['人の荷物を勝手に開けるな。', 'Đừng tự ý mở đồ của người khác.']]],
    '口約束': ['くちやくそく', 'KHẨU ƯỚC THÚC', 'lời hứa miệng', [['口約束だけでは不安だ。', 'Chỉ hứa miệng thì không yên tâm.'], ['口約束でも約束は約束だ。', 'Hứa miệng cũng là hứa.']]],
    '合意': ['ごうい', 'HỢP Ý', 'đồng thuận, thỏa thuận', [['双方が合意して契約した。', 'Hai bên đồng thuận rồi ký hợp đồng.'], ['合意の内容を紙に残す。', 'Ghi nội dung thỏa thuận ra giấy.']]],
    '増額': ['ぞうがく', 'TĂNG NGẠCH', 'tăng số tiền', [['家賃の増額を求められた。', 'Tôi bị yêu cầu tăng tiền nhà.'], ['保険料が増額になった。', 'Phí bảo hiểm bị tăng lên.']]],
    '抑える': ['おさえる', 'ỨC', 'kìm lại, giữ ở mức thấp', [['費用を安く抑えたい。', 'Tôi muốn kìm chi phí ở mức thấp.'], ['怒りを抑えて話した。', 'Tôi nén giận mà nói chuyện.']]],
    '根拠': ['こんきょ', 'CĂN CỨ', 'căn cứ, cơ sở', [['その話に根拠はあるの？', 'Chuyện đó có căn cứ không?'], ['根拠を示してほしい。', 'Tôi muốn được cho xem căn cứ.']]],
    '物価': ['ぶっか', 'VẬT GIÁ', 'vật giá, giá cả hàng hóa', [['日本は物価が高い。', 'Vật giá ở Nhật cao.'], ['物価が上がって生活が苦しい。', 'Giá cả tăng nên cuộc sống khó khăn.']]],
    '簡易裁判所': ['かんいさいばんしょ', 'GIẢN DỊ TÀI PHÁN SỞ', 'tòa án giản lược (tòa sơ cấp cho vụ việc nhỏ)', [['簡易裁判所に書類を出した。', 'Tôi nộp hồ sơ lên tòa án giản lược.'], ['簡易裁判所の調停を使う。', 'Dùng hòa giải của tòa án giản lược.']]],
    '話がまとまる': ['はなしがまとまる', 'THOẠI', 'thỏa thuận xong, chuyện được chốt', [['やっと話がまとまった。', 'Cuối cùng chuyện cũng được chốt.'], ['値段の話がまとまらない。', 'Chuyện giá cả mãi không chốt được.']]],
    '話し合い': ['はなしあい', 'THOẠI HỢP', 'cuộc bàn bạc, thảo luận', [['家族で話し合いをした。', 'Cả nhà đã bàn bạc với nhau.'], ['話し合いで解決したい。', 'Tôi muốn giải quyết bằng bàn bạc.']]],
    '読み返す': ['よみかえす', 'ĐỘC PHẢN', 'đọc lại', [['メールを送る前に読み返す。', 'Tôi đọc lại trước khi gửi mail.'], ['契約書を何度も読み返した。', 'Tôi đọc đi đọc lại hợp đồng nhiều lần.']]],
    '調停': ['ちょうてい', 'ĐIỀU ĐÌNH', 'hòa giải (qua tòa án)', [['裁判所で調停をした。', 'Hai bên hòa giải ở tòa án.'], ['調停で話がついた。', 'Chuyện đã ngã ngũ nhờ hòa giải.']]],
  },
  grammar: {},
};
