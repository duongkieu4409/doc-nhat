// N2 · Trung bình · Lừa đảo qua mạng
const K = 'từ thuần Nhật, không có Hán Việt';
export default {
  passage: {
    id: 'p26120109362', lv: 'N2', diff: 'Trung bình', title: '無料Wi-Fiの落とし穴', vt: 'Cái bẫy của Wi-Fi miễn phí', genre: 'Lừa đảo qua mạng',
    paras: [[
      { m: '[先週:せんしゅう]、/カフェの[無料:むりょう]Wi-Fiでネットバンキングにログインして、/[振り込み:ふりこみ]を[済ませた:すませた:済ませる]。', c: ['Tuần trước', 'tôi đăng nhập ngân hàng online bằng Wi-Fi miễn phí ở quán cà phê', 'và chuyển tiền xong xuôi'], t: 'Tuần trước tôi đăng nhập ngân hàng online bằng Wi-Fi miễn phí ở quán cà phê và chuyển tiền xong xuôi.' },
      { m: 'ところが[数日後:すうじつご]、/[銀行:ぎんこう]から「ログインの[確認:かくにん]が[必要:ひつよう]です」という/メールが[届いた:とどいた:届く]。', c: 'Thế nhưng mấy ngày sau,|có một email gửi đến với nội dung "Cần xác nhận đăng nhập"|nói là từ ngân hàng'.split('|'), t: 'Thế nhưng mấy ngày sau, có email nói là từ ngân hàng gửi đến, bảo "cần xác nhận đăng nhập".' },
      { m: '[危うく:あやうく]リンクを[押す:おす]{ところだった:g24}が、/[宛先:あてさき]のアドレスが[おかしい:おかしい]のに[気づいて:きづいて:気づく]、/[手を止めた:てをとめた:手を止める]。', c: ['Suýt nữa thì bấm vào đường link, nhưng', 'tôi nhận ra địa chỉ người gửi có gì đó lạ', 'nên dừng tay lại'], t: 'Suýt nữa thì tôi bấm vào đường link, nhưng nhận ra địa chỉ người gửi có gì đó lạ nên dừng tay lại.' },
    ], [
      { m: '[調べて:しらべて:調べる]みると、/[公共:こうきょう]のWi-Fiは[通信:つうしん]が[暗号化:あんごうか]されていないことが[多く:おおく:多い]、/[第三者:だいさんしゃ]に[中身:なかみ]を[盗み見られる:ぬすみみられる:盗み見る][恐れ:おそれ]があるらしい。', c: ['Thử tra cứu thì', 'Wi-Fi công cộng thường không mã hóa đường truyền', 'nên có nguy cơ bị người thứ ba nhìn lén nội dung'], t: 'Thử tra cứu thì thấy Wi-Fi công cộng thường không mã hóa đường truyền, nên có nguy cơ bị người thứ ba nhìn lén nội dung.' },
      { m: '[特:とく]にパスワードやカード[番号:ばんごう]を[入力:にゅうりょく]する[場面:ばめん]では、/[絶対:ぜったい]に[使わない:つかわない:使う]ほうがいいそうだ。', c: ['Đặc biệt ở những lúc phải nhập mật khẩu hay số thẻ', 'nghe nói tuyệt đối không nên dùng'], t: 'Đặc biệt ở những lúc phải nhập mật khẩu hay số thẻ, nghe nói tuyệt đối không nên dùng.' },
      { m: '[店:みせ]の[名前:なまえ]とそっくりの/[偽:にせ]のWi-Fiを[作って:つくって:作る]、/ログイン[情報:じょうほう]を[抜き取る:ぬきとる][手口:てぐち]もあるそうだ。', c: ['Tên giống hệt tên quán', 'lập Wi-Fi giả', 'rồi moi thông tin đăng nhập, cũng có chiêu như thế'], t: 'Thậm chí còn có chiêu lập Wi-Fi giả tên giống hệt tên quán rồi moi thông tin đăng nhập.' },
    ], [
      { m: 'それ[以来:いらい]、/[外:そと]ではスマホのデータ[通信:つうしん]を[使う:つかう]{ようにしている:g261201005601}。', c: ['Từ đó', 'khi ra ngoài tôi cố gắng dùng dữ liệu di động của điện thoại'], t: 'Từ đó trở đi, khi ra ngoài tôi luôn cố dùng dữ liệu di động của điện thoại.' },
      { m: 'どうしてもカフェのWi-Fiを[使いたい:つかいたい:使う][時:とき]は、/ネットバンキングなど[大事:だいじ]な[手続き:てつづき]はしない{ことにしている:g261201021709}。', c: ['Những lúc nhất định phải dùng Wi-Fi quán cà phê', 'tôi tự quy định là không làm các thủ tục quan trọng như ngân hàng online'], t: 'Những lúc nhất định phải dùng Wi-Fi quán cà phê, tôi tự đặt quy tắc là không làm các thủ tục quan trọng như ngân hàng online.' },
      { m: '[友達:ともだち]にもこの[話:はなし]をしたら、/「タダより[高い:たかい]ものはないね」と[言われた:いわれた:言う]。', c: ['Kể chuyện này cho bạn nghe thì', 'bạn bảo "Đúng là không có gì đắt hơn đồ miễn phí nhỉ"'], t: 'Kể chuyện này cho bạn nghe thì bạn bảo: "Đúng là không có gì đắt hơn đồ miễn phí nhỉ."' },
      { m: '[便利:べんり]なものには、/[必ず:かならず][落とし穴:おとしあな]がある。', c: ['Cái gì tiện lợi', 'cũng nhất định có cái bẫy'], t: 'Cái gì tiện lợi cũng nhất định có cái bẫy đi kèm.' },
    ]],
  },
  vocab: {
    '数日後': ['すうじつご', 'SỐ NHẬT HẬU', 'vài ngày sau', [['数日後に結果が出る。', 'Vài ngày sau sẽ có kết quả.'], ['数日後、また連絡します。', 'Vài ngày nữa tôi sẽ liên lạc lại.']]],
    '宛先': ['あてさき', 'UYỂN TIÊN', 'địa chỉ người nhận', [['宛先を間違えて送ってしまった。', 'Tôi lỡ gửi nhầm địa chỉ người nhận.'], ['宛先に会社名も書いてください。', 'Xin ghi cả tên công ty vào phần người nhận.']]],
    '手を止める': ['てをとめる', 'THỦ CHỈ', 'dừng tay, ngừng làm', [['話しかけられて手を止めた。', 'Bị gọi nên tôi dừng tay.'], ['手を止めて、もう一度確認した。', 'Tôi dừng tay xem lại một lần nữa.']]],
    '公共': ['こうきょう', 'CÔNG CỘNG', 'công cộng', [['公共の場では静かにしよう。', 'Ở nơi công cộng hãy giữ yên lặng.'], ['公共交通機関を利用する。', 'Dùng phương tiện giao thông công cộng.']]],
    '暗号化': ['あんごうか', 'ÁM HIỆU HÓA', 'mã hóa', [['データは暗号化されている。', 'Dữ liệu đã được mã hóa.'], ['暗号化していないと危ない。', 'Không mã hóa thì nguy hiểm.']]],
    '盗み見る': ['ぬすみみる', 'ĐẠO KIẾN', 'nhìn lén', [['スマホの画面を盗み見られた。', 'Màn hình điện thoại bị người ta nhìn lén.'], ['隣の人の手紙を盗み見る。', 'Nhìn lén thư của người bên cạnh.']]],
    '偽': ['にせ', 'NGỤY', 'giả', [['偽のサイトに注意してください。', 'Hãy cẩn thận trang web giả.'], ['偽のブランド品を買ってしまった。', 'Tôi lỡ mua hàng hiệu giả.']]],
    '落とし穴': ['おとしあな', 'LẠC HUYỆT', 'cái bẫy, mối nguy ẩn', [['安い話には落とし穴がある。', 'Chuyện rẻ thường có cái bẫy.'], ['思わぬ落とし穴にはまった。', 'Tôi sa vào cái bẫy không ngờ.']]],
  },
  grammar: {},
};
