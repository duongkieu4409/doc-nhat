// N3 · Dễ · Lừa đảo qua điện thoại
const K = 'từ thuần Nhật, không có Hán Việt';
export default {
  passage: {
    id: 'p26120106173', lv: 'N3', diff: 'Dễ', title: '知らない番号からの着信', vt: 'Cuộc gọi nhỡ từ số lạ', genre: 'Lừa đảo qua điện thoại',
    paras: [[
      { m: '[先週:せんしゅう]の[夜:よる]、/[知らない:しらない:知る][番号:ばんごう]から[着信:ちゃくしん]があった。', c: ['Tối tuần trước', 'có một cuộc gọi đến từ số lạ'], t: 'Tối tuần trước, có một cuộc gọi đến từ số lạ.' },
      { m: '[番号:ばんごう]は「+」で[始まって:はじまって:始まる]いて、/[外国:がいこく]の[番号:ばんごう]のようだった。', c: ['Số bắt đầu bằng dấu "+"', 'có vẻ là số của nước ngoài'], t: 'Số đó bắt đầu bằng dấu "+", có vẻ là số của nước ngoài.' },
      { m: '[出なかった:でなかった:出る]けれど、/[一分:いっぷん]ほどでまた[かかってきた:かかってきた:かかってくる]。', c: ['Tôi không bắt máy, nhưng', 'khoảng một phút sau nó lại gọi tiếp'], t: 'Tôi không bắt máy, nhưng khoảng một phút sau nó lại gọi tiếp.' },
    ], [
      { m: '[気味:きみ]が[悪かった:わるかった:悪い]ので、/[同僚:どうりょう]に[相談:そうだん]した。', c: ['Vì thấy rờn rợn', 'tôi hỏi ý kiến đồng nghiệp'], t: 'Thấy rờn rợn nên tôi hỏi ý kiến đồng nghiệp.' },
      { m: '[同僚:どうりょう]は/「それ、[折り返し:おりかえし]の[電話:でんわ]を[かけさせる:かけさせる:かけさせる][手口:てぐち]かもしれないよ」と/[教えて:おしえて:教える]{くれた:g261201005612}。', c: ['Đồng nghiệp', '"Đó có thể là chiêu dụ mình gọi lại đấy"', 'và chỉ cho tôi biết'], t: 'Đồng nghiệp chỉ cho tôi biết: "Đó có thể là chiêu dụ mình gọi lại đấy."' },
      { m: '[かけ直す:かけなおす]と、/[高い:たかい][通話料:つうわりょう]を[請求:せいきゅう]される{ことがある:g261201005615}そうだ。', c: ['Nếu gọi lại', 'có khi sẽ bị đòi một khoản cước điện thoại rất cao'], t: 'Nghe nói nếu gọi lại thì có khi sẽ bị đòi một khoản cước điện thoại rất cao.' },
      { m: '[電話会社:でんわがいしゃ]のサイトには、/[迷惑:めいわく][電話:でんわ]をブロックする[方法:ほうほう]が[載って:のって:載る]いた。', c: ['Trên trang web của nhà mạng', 'có đăng cách chặn các cuộc gọi quấy rầy'], t: 'Trên trang web của nhà mạng có đăng cách chặn các cuộc gọi quấy rầy.' },
    ], [
      { m: '[私:わたし]はその[番号:ばんごう]を[着信拒否:ちゃくしんきょひ]に[設定:せってい]した。', c: ['Tôi đã cài chặn số đó không cho gọi đến'], t: 'Tôi đã cài chặn không cho số đó gọi đến.' },
      { m: '[困った:こまった:困る]ときは、/[警察:けいさつ]の[相談:そうだん][電話:でんわ]「#9110」に[かけて:かけて:かける]、/アドバイスをもらえるそうだ。', c: ['Khi gặp rắc rối', 'gọi đến đường dây tư vấn của cảnh sát "#9110"', 'nghe nói sẽ được tư vấn'], t: 'Nghe nói khi gặp rắc rối, gọi đến đường dây tư vấn của cảnh sát "#9110" là sẽ được tư vấn.' },
      { m: 'これからは、/[知らない:しらない:知る][番号:ばんごう]には[出ない:でない:出る]{ようにしている:g261201005601}。', c: ['Từ giờ', 'tôi cố gắng không bắt máy với số lạ'], t: 'Từ giờ tôi cố gắng không bắt máy với số lạ.' },
    ]],
  },
  vocab: {
    '着信': ['ちゃくしん', 'TRƯỚC TÍN', 'cuộc gọi đến', [['知らない人から着信があった。', 'Có cuộc gọi đến từ người lạ.'], ['着信履歴を確認する。', 'Tôi xem lại lịch sử cuộc gọi đến.']]],
    '外国': ['がいこく', 'NGOẠI QUỐC', 'nước ngoài', [['外国から荷物が届いた。', 'Có gói hàng từ nước ngoài gửi đến.'], ['外国で働いてみたい。', 'Tôi muốn thử làm việc ở nước ngoài.']]],
    '一分': ['いっぷん', 'NHẤT PHÂN', 'một phút'],
    'かかってくる': ['かかってくる', K, 'gọi đến (điện thoại)', [['夜中に電話がかかってきた。', 'Nửa đêm có điện thoại gọi tới.'], ['知らない番号からかかってきた。', 'Có cuộc gọi đến từ số lạ.']]],
    '気味': ['きみ', 'KHÍ VỊ', 'cảm giác (rờn rợn, khó chịu)', [['気味が悪い声が聞こえた。', 'Tôi nghe thấy một giọng nói rờn rợn.'], ['あの家は気味が悪いと言われている。', 'Căn nhà đó bị đồn là rờn rợn.']]],
    '折り返し': ['おりかえし', 'CHIẾT PHẢN', 'gọi lại, phản hồi ngay', [['折り返しお電話します。', 'Tôi sẽ gọi lại ngay.'], ['折り返しの連絡をお待ちしています。', 'Tôi chờ liên lạc phản hồi.']]],
    'かけさせる': ['かけさせる', K, 'bắt (ai đó) gọi, khiến gọi', [['親に電話をかけさせた。', 'Tôi bắt bố mẹ gọi điện.'], ['何度もかけさせないでください。', 'Xin đừng bắt tôi gọi nhiều lần.']]],
    '通話料': ['つうわりょう', 'THÔNG THOẠI LIỆU', 'cước gọi điện', [['海外への通話料は高い。', 'Cước gọi ra nước ngoài rất đắt.'], ['通話料がかからない無料通話アプリを使う。', 'Tôi dùng ứng dụng gọi miễn phí không mất cước.']]],
    '電話会社': ['でんわがいしゃ', 'ĐIỆN THOẠI HỘI XÃ', 'nhà mạng, công ty điện thoại', [['電話会社に問い合わせた。', 'Tôi hỏi nhà mạng.'], ['電話会社を変えると安くなる。', 'Đổi nhà mạng thì sẽ rẻ hơn.']]],
    '着信拒否': ['ちゃくしんきょひ', 'TRƯỚC TÍN CỰ PHỦ', 'chặn cuộc gọi đến', [['しつこい番号を着信拒否にした。', 'Tôi chặn cái số cứ gọi dai dẳng.'], ['着信拒否の設定のしかたを教えて。', 'Chỉ tôi cách cài chặn cuộc gọi đến với.']]],
    '相談電話': ['そうだんでんわ', 'TƯƠNG ĐÀM ĐIỆN THOẠI', 'đường dây tư vấn', [['悩んだら相談電話にかけてみよう。', 'Lo lắng thì cứ thử gọi đường dây tư vấn.'], ['相談電話は二十四時間つながる。', 'Đường dây tư vấn nghe máy suốt 24 giờ.']]],
    'かける': ['かける', K, 'gọi (điện thoại), treo', [['友達に電話をかけた。', 'Tôi gọi điện cho bạn.'], ['何度もかけたが、つながらない。', 'Gọi mấy lần mà không được.']]],
  },
  grammar: {},
};
