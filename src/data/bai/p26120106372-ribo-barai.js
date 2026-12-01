// N2 · Trung bình · Mua sắm
const K = 'từ thuần Nhật, không có Hán Việt';
export default {
  passage: {
    id: 'p26120106372', lv: 'N2', diff: 'Trung bình', title: 'リボ払いの落とし穴', vt: 'Cái bẫy của thanh toán xoay vòng (リボ)', genre: 'Mua sắm',
    paras: [[
      { m: '[先月:せんげつ]、/クレジットカードの[明細:めいさい]を[見て:みて:見る]、/[請求:せいきゅう]が[思った:おもった:思う]より[多い:おおい]のに[驚いた:おどろいた:驚く]。', c: ['Tháng trước', 'xem bảng kê thẻ tín dụng', 'tôi giật mình vì số tiền bị đòi nhiều hơn mình nghĩ'], t: 'Tháng trước, xem bảng kê thẻ tín dụng, tôi giật mình vì số tiền bị đòi nhiều hơn mình nghĩ.' },
      { m: '[原因:げんいん]は、/[去年:きょねん][買った:かった:買う]パソコンと[家電:かでん]を[リボ払い:りぼばらい]にしていたことだった。', c: ['Nguyên nhân là', 'tôi đã để máy tính và đồ gia dụng mua năm ngoái ở dạng thanh toán xoay vòng'], t: 'Nguyên nhân là máy tính và đồ gia dụng mua năm ngoái tôi đã để ở dạng thanh toán xoay vòng.' },
      { m: '[店員:てんいん]さんに「[毎月:まいつき]の[支払い:しはらい]が[一定:いってい]で[楽:らく]ですよ」と[勧められて:すすめられて:勧める]、/[深く:ふかく:深い][考え:かんがえ:考える]{ずに:g261201063703}[申し込んだ:もうしこんだ:申し込む]のだ。', c: ['Được nhân viên bán hàng khuyên rằng "Mỗi tháng trả một mức cố định nên nhẹ lắm"', 'tôi đã đăng ký mà không suy nghĩ kỹ'], t: 'Được nhân viên bán hàng khuyên rằng "Mỗi tháng trả một mức cố định nên nhẹ lắm", tôi đã đăng ký mà không suy nghĩ kỹ.' },
    ], [
      { m: 'ところが[手数料:てすうりょう]が[高い:たかい]{せいで:g32}、/[毎月:まいつき]の[支払い:しはらい]の[大半:たいはん]が[手数料:てすうりょう]に[消えて:きえて:消える]いた。', c: ['Thế nhưng vì phí quá cao', 'nên phần lớn tiền trả hằng tháng đã tan vào phí'], t: 'Thế nhưng vì phí quá cao nên phần lớn tiền trả hằng tháng đã tan vào phí.' },
      { m: '[元金:がんきん]がほとんど[減って:へって:減る]いないと[知って:しって:知る]、/[血の気が引いた:ちのけがひいた:血の気が引く]。', c: ['Biết rằng tiền gốc gần như chẳng giảm', 'tôi tái mặt đi'], t: 'Biết tiền gốc gần như chẳng giảm, tôi tái mặt đi.' },
      { m: 'このままでは、/[一生:いっしょう][払い続ける:はらいつづける:払い続ける]{羽目になる:はめになる:g9}。', c: ['Cứ thế này', 'thì cả đời tôi sẽ phải trả mãi'], t: 'Cứ thế này thì cả đời tôi sẽ phải trả mãi mất.' },
    ], [
      { m: 'さっそくカード[会社:がいしゃ]に[電話:でんわ]して、/[一括:いっかつ][返済:へんさい]できないか[聞いた:きいた:聞く]。', c: ['Tôi lập tức gọi cho công ty thẻ', 'hỏi xem có thể trả hết một lần được không'], t: 'Tôi lập tức gọi cho công ty thẻ để hỏi xem có thể trả hết một lần được không.' },
      { m: '[担当者:たんとうしゃ]は[親切:しんせつ]に、/ボーナスなどで[まとめて:まとめて:まとめる][払えば:はらえば:払う]、/[手数料:てすうりょう]を[減らせる:へらせる:減らす]と[教えて:おしえて:教える]{くれた:g261201005612}。', c: ['Nhân viên phụ trách rất tử tế', 'nói rằng nếu trả gộp bằng tiền thưởng chẳng hạn', 'thì có thể giảm được phí'], t: 'Nhân viên phụ trách rất tử tế, giải thích rằng nếu trả gộp bằng tiền thưởng chẳng hạn thì có thể giảm được phí.' },
      { m: '[今回:こんかい]はボーナスで[半分:はんぶん]を[一括:いっかつ][返済:へんさい]し、/[残り:のこり]は[分割:ぶんかつ]に[切り替えた:きりかえた:切り替える]。', c: ['Lần này tôi dùng tiền thưởng trả hết một nửa', 'phần còn lại chuyển sang trả góp cố định'], t: 'Lần này tôi dùng tiền thưởng trả hết một nửa, phần còn lại chuyển sang trả góp cố định.' },
      { m: '[消費者:しょうひしゃ]センターの188にも[相談:そうだん]してみたが、/[契約:けいやく]そのものは[有効:ゆうこう]だと[言われた:いわれた:言う]。', c: ['Tôi cũng thử hỏi trung tâm người tiêu dùng qua số 188', 'nhưng họ bảo bản thân hợp đồng vẫn có hiệu lực'], t: 'Tôi cũng thử hỏi trung tâm người tiêu dùng qua số 188, nhưng họ bảo bản thân hợp đồng vẫn có hiệu lực.' },
      { m: '[便利:べんり]だからといって、/[仕組み:しくみ]を[理解:りかい]せずに[使う:つかう]のは[危ない:あぶない]と[身にしみた:みにしみた:身にしみる]。', c: ['Dù tiện lợi đến đâu', 'dùng mà không hiểu cơ chế là nguy hiểm, giờ tôi mới thấm thía'], t: 'Dù tiện lợi đến đâu, dùng mà không hiểu cơ chế thì rất nguy hiểm, giờ tôi mới thấm thía điều đó.' },
    ]],
  },
  vocab: {
    '原因': ['げんいん', 'NGUYÊN NHÂN', 'nguyên nhân', [['遅れた原因は電車の事故だ。', 'Nguyên nhân trễ là do tai nạn tàu.'], ['原因が分からなくて困っている。', 'Không biết nguyên nhân nên đang rối.']]],
    '家電': ['かでん', 'GIA ĐIỆN', 'đồ điện gia dụng', [['引っ越しで家電を買いそろえた。', 'Chuyển nhà nên tôi mua sắm đủ đồ gia dụng.'], ['家電は中古でも10分だ。', 'Đồ gia dụng đồ cũ cũng đủ dùng.']]],
    'リボ払い': ['りぼばらい', 'リボ (vay mượn) PHẤT', 'thanh toán xoay vòng (mỗi tháng trả mức cố định, phần còn lại bị tính lãi)', [['リボ払いは手数料が高いから気をつけて。', 'Thanh toán xoay vòng phí cao nên cẩn thận.'], ['リボ払いのせいで借金が減らない。', 'Vì thanh toán xoay vòng nên nợ chẳng giảm.']]],
    '元金': ['がんきん', 'NGUYÊN KIM', 'tiền gốc', [['利息ばかりで元金が減らない。', 'Toàn trả lãi nên tiền gốc không giảm.'], ['元金だけでも先に返したい。', 'Tôi muốn trả trước ít nhất phần tiền gốc.']]],
    '一生': ['いっしょう', 'NHẤT SINH', 'cả đời', [['一生に一度の買い物だ。', 'Đây là món mua một lần trong đời.'], ['この恩は一生忘れません。', 'Ơn này tôi nhớ cả đời.']]],
    '払い続ける': ['はらいつづける', 'PHẤT TỤC', 'tiếp tục trả mãi', [['家賃を払い続けるのは大変だ。', 'Trả tiền nhà mãi thật vất vả.'], ['保険料を払い続けて10年になる。', 'Tôi đóng phí bảo hiểm liên tục được mười năm.']]],
    '返済': ['へんさい', 'PHẢN TẾ', 'hoàn trả (nợ)', [['毎月三万円ずつ返済している。', 'Mỗi tháng tôi trả nợ ba vạn yên.'], ['返済が遅れると連絡が来る。', 'Trả nợ trễ là họ liên lạc ngay.']]],
    'まとめる': ['まとめる', K, 'gom lại, tổng hợp', [['荷物を一つにまとめた。', 'Tôi gom hành lý lại thành một.'], ['書類をまとめて出してください。', 'Hãy nộp gộp giấy tờ lại.']]],
    '分割': ['ぶんかつ', 'PHÂN CÁT', 'chia ra, trả góp', [['支払いを分割にできますか。', 'Tôi trả góp được không?'], ['3回分割で払うことにした。', 'Tôi quyết định trả góp ba lần.']]],
    '理解': ['りかい', 'LÝ GIẢI', 'hiểu', [['契約の内容を理解してからサインした。', 'Tôi hiểu nội dung hợp đồng rồi mới ký.'], ['日本語の説明が理解できなかった。', 'Tôi không hiểu phần giải thích bằng tiếng Nhật.']]],
    '危ない': ['あぶない', 'NGUY', 'nguy hiểm', [['夜の一人歩きは危ない。', 'Đi một mình ban đêm nguy hiểm.'], ['危ない、車が来るよ。', 'Nguy hiểm, xe đang tới kìa.']]],
  },
  grammar: {
    g261201063703: { p: '〜ずに', m: 'mà không…', n: 'Thể phủ định văn nói trang trọng hơn 〜ないで. する thành せずに. Hay thấy trong lời kể và thông báo.', ex: [['よく読まずにサインしてしまった。', 'Tôi lỡ ký mà không đọc kỹ.'], ['朝ご飯を食べずに家を出た。', 'Tôi ra khỏi nhà mà chưa ăn sáng.']] },
  },

};
