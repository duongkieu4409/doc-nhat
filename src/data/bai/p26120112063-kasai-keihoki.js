// N3 · Trung bình · Nhà ở
const K = 'từ thuần Nhật, không có Hán Việt';
export default {
  passage: {
    id: 'p26120112063', lv: 'N3', diff: 'Trung bình', title: '夜中に鳴った警報器', vt: 'Máy báo cháy kêu giữa đêm', genre: 'Nhà ở',
    paras: [[
      { m: '[夜中:よなか]の[2時:にじ]ごろ、/[天井:てんじょう]から「ピッ」{という:g261201023707}[音:おと]が[聞こえて:きこえて:聞こえる]、/[目:め]が[覚めた:さめた:覚める]。', c: ['Khoảng hai giờ đêm', 'có tiếng "bíp" phát ra từ trần nhà', 'khiến tôi tỉnh giấc'], t: 'Khoảng hai giờ đêm, có tiếng "bíp" phát ra từ trần nhà khiến tôi tỉnh giấc.' },
      { m: '[火事:かじ]かと[思って:おもって:思う][慌てて:あわてて:慌てる][起きた:おきた:起きる]けど、/[煙:けむり]も[匂い:におい]もしなかった。', c: ['Tưởng cháy nên tôi cuống cuồng bật dậy nhưng', 'chẳng có khói cũng chẳng có mùi gì'], t: 'Tưởng cháy nên tôi cuống cuồng bật dậy, nhưng chẳng có khói cũng chẳng có mùi gì.' },
      { m: 'よく[見ると:みると:見る]、/[火災:かさい][警報器:けいほうき]のランプが[光って:ひかって:光る]いた。', c: ['Nhìn kỹ thì', 'đèn của máy báo cháy đang sáng'], t: 'Nhìn kỹ thì đèn của máy báo cháy đang sáng.' },
      { m: 'スマホで[調べた:しらべた:調べる]{ところ:g33}、/{切れかけて:きれかけて:g261201063701}いると/こういう[音:おと]が[鳴る:なる]{らしい:g12}。', c: ['Thử tra bằng điện thoại thì thấy', 'khi pin sắp hết', 'hình như nó sẽ kêu tiếng thế này'], t: 'Thử tra bằng điện thoại thì thấy hình như khi pin sắp hết, nó sẽ kêu tiếng thế này.' },
    ], [
      { m: '[朝:あさ]になって、/[管理会社:かんりがいしゃ]に[電話:でんわ]した。', c: ['Sáng ra', 'tôi gọi cho công ty quản lý'], t: 'Sáng ra, tôi gọi cho công ty quản lý.' },
      { m: '[私:わたし]：「[火災:かさい][警報器:けいほうき]が[夜中:よなか]から[鳴り:なり:鳴る]{っぱなし:g11}で、/[困って:こまって:困る]います。」', c: ['Máy báo cháy kêu suốt từ nửa đêm', 'nên tôi đang gặp rắc rối'], t: '[Tôi] "Máy báo cháy kêu suốt từ nửa đêm nên tôi đang gặp rắc rối ạ."' },
      { m: '[管理会社:かんりがいしゃ]：「[電池:でんち]の[交換:こうかん]だと[思います:おもいます:思う]。/[今日:きょう][午後:ごご]、/[担当:たんとう]の[者:もの]が[伺います:うかがいます:伺う]。」', c: ['Có lẽ là cần thay pin', 'chiều nay', 'nhân viên phụ trách sẽ đến chỗ bạn'], t: '[Công ty quản lý] "Có lẽ là cần thay pin. Chiều nay nhân viên phụ trách sẽ đến chỗ bạn."' },
    ], [
      { m: '[午後:ごご]、/[来た:きた:来る][人:ひと]は[椅子:いす]に[乗って:のって:乗る]、/[5分:ごふん]{ぐらい:g261201115603}で[電池:でんち]を[替えて:かえて:替える]{くれた:g261201005612}。', c: ['Buổi chiều', 'người đến đứng lên ghế', 'thay pin giúp tôi chỉ trong khoảng năm phút'], t: 'Buổi chiều, người đến đứng lên ghế và thay pin giúp tôi chỉ trong khoảng năm phút.' },
      { m: '[警報器:けいほうき]は/[10年:じゅうねん]{ぐらい:g261201115603}で[交換:こうかん]する{ものだ:g261201093601}と、/[初めて:はじめて][知った:しった:知る]。', c: ['Máy báo cháy', 'khoảng mười năm là nên thay', 'tôi mới biết lần đầu'], t: 'Lần đầu tiên tôi biết máy báo cháy khoảng mười năm là nên thay.' },
      { m: 'おかげで、/[今夜:こんや]は[ぐっすり:ぐっすり][眠れる:ねむれる]{はずだ:g261201005603}。', c: ['Nhờ vậy', 'tối nay chắc chắn tôi sẽ ngủ ngon'], t: 'Nhờ vậy, tối nay chắc chắn tôi sẽ ngủ ngon.' },
    ]],
  },
  vocab: {
    '光る': ['ひかる', 'QUANG', 'sáng, phát sáng', [['夜の海が光っている。', 'Biển ban đêm đang lấp lánh.'], ['画面が光って見えにくい。', 'Màn hình bị chói nên khó nhìn.']]],
    '替える': ['かえる', 'THẾ', 'thay, đổi (cái này bằng cái khác)', [['電球を新しいのに替えた。', 'Tôi thay bóng đèn bằng cái mới.'], ['電池を替えたら動いた。', 'Thay pin xong thì nó chạy.']]],
    '椅子': ['いす', 'Ỷ TỬ', 'cái ghế', [['椅子に座って待ってください。', 'Xin hãy ngồi ghế chờ.'], ['この椅子は座り心地がいい。', 'Cái ghế này ngồi thoải mái.']]],
    '火災': ['かさい', 'HỎA TAI', 'hỏa hoạn', [['火災保険に入っていますか。', 'Bạn có mua bảo hiểm hỏa hoạn không?'], ['近所で小さな火災があった。', 'Gần nhà có một vụ cháy nhỏ.']]],
    '眠れる': ['ねむれる', 'MIÊN', 'ngủ được', [['最近、夜よく眠れない。', 'Dạo này đêm ngủ không ngon.'], ['静かな部屋なら眠れる。', 'Phòng yên tĩnh thì tôi ngủ được.']]],
    '覚める': ['さめる', 'GIÁC', 'tỉnh (giấc), thức dậy', [['夜中に目が覚めてしまった。', 'Giữa đêm tôi lỡ tỉnh giấc.'], ['コーヒーを飲んだら目が覚めた。', 'Uống cà phê xong là tỉnh hẳn.']]],
  },
  grammar: {},
};
