// N2 · Dễ · Đọc hiểu JLPT (内容理解・短文): bài viết riêng theo dạng đề
export default {
  passage: {
    id: 'p261207014903', lv: 'N2', diff: 'Dễ', title: '断水のお知らせ', vt: 'Thông báo cắt nước', genre: 'Đọc hiểu JLPT', dang: '内容理解（短文）',
    paras: [[
      { m: '[来週:らいしゅう]の[火曜日:かようび]、/[水道管:すいどうかん]の[点検:てんけん]の{ため:g261201023708}、/[午前:ごぜん][9時:くじ]から[午後:ごご][3時:さんじ]まで/マンション[全体:ぜんたい]が[断水:だんすい]します。', c: ['Thứ Ba tuần sau', 'để kiểm tra đường ống nước', 'từ 9 giờ sáng đến 3 giờ chiều', 'toàn bộ chung cư sẽ bị cắt nước.'], t: 'Thứ Ba tuần sau, để kiểm tra đường ống nước, toàn chung cư sẽ bị cắt nước từ 9 giờ sáng đến 3 giờ chiều.' },
      { m: '[断水:だんすい]の[間:あいだ]は、/トイレも[使えません:つかえません:使う]。', c: ['Trong lúc cắt nước', 'nhà vệ sinh cũng không dùng được.'], t: 'Trong lúc cắt nước, nhà vệ sinh cũng không dùng được.' },
      { m: '[前日:ぜんじつ]までに/[浴槽:よくそう]や[バケツ:ばけつ]に[水:みず]を{ためておく:g261201005611}と/[便利:べんり]です。', c: ['Đến trước ngày hôm trước', 'chứa sẵn nước vào bồn tắm hay xô', 'sẽ tiện lợi.'], t: 'Nếu chứa sẵn nước vào bồn tắm hay xô trước ngày hôm đó thì sẽ tiện hơn.' },
      { m: 'また、/[当日:とうじつ]は/1[階:かい]の[管理人室:かんりにんしつ]の[前:まえ]で、/[飲み水:のみみず]を[配ります:くばります:配る]。', c: ['Ngoài ra', 'trong ngày hôm đó', 'trước phòng quản lý ở tầng 1', 'sẽ phát nước uống.'], t: 'Ngoài ra, trong ngày hôm đó sẽ phát nước uống trước phòng quản lý ở tầng 1.' },
      { m: '[工事:こうじ]が[終わった:おわった:終わる][後:あと]、/[水:みず]が[濁る:にごる]{ことがあります:g261201005615}が、/[しばらく:しばらく][流せば:ながせば:流す]/[透明:とうめい]に[戻ります:もどります:戻る]。', c: ['Sau khi công việc xong', 'nước có thể bị đục', 'nhưng nếu xả một lúc', 'thì sẽ trong trở lại.'], t: 'Sau khi xong việc, nước có thể bị đục, nhưng xả một lúc sẽ trong trở lại.' },
    ]],
    qs: [
      {
        q: 'このお知らせの内容に合っているものはどれか。', qv: 'Đâu là điều đúng với nội dung thông báo này?',
        o: [['断水中も、トイレは使うことができる。', 'Trong lúc cắt nước vẫn dùng được nhà vệ sinh.'],
          ['断水の日は、管理人室の前で飲み水がもらえる。', 'Hôm cắt nước có thể nhận nước uống trước phòng quản lý.'],
          ['水を使いたい人は、前日に管理人室へ申し込む。', 'Ai muốn dùng nước thì đăng ký ở phòng quản lý vào hôm trước.'],
          ['工事の後は、水が使えるまで一日かかる。', 'Sau khi xong việc phải mất một ngày mới dùng được nước.']],
        a: 1, why: 'Câu 4 nói 1階の管理人室の前で飲み水を配る. Phương án 1 trái với câu 2 (トイレも使えません). Phương án 3 không có trong bài: bài chỉ khuyên tự chứa nước. Phương án 4 sai: sau việc chỉ có thể nước bị đục một lúc rồi trong lại.',
      },
    ],
  },
  vocab: {
    '全体': ['ぜんたい', 'TOÀN THỂ', 'toàn thể, tổng thể', [['クラス全体で話し合った。', 'Cả lớp đã cùng thảo luận.'], ['町全体が静かになった。', 'Cả khu phố trở nên yên tĩnh.']]],
    '断水': ['だんすい', 'ĐOẠN THỦY', 'cắt nước', [['明日は断水があるそうだ。', 'Nghe nói mai sẽ bị cắt nước.'], ['断水の前に水をためておく。', 'Chứa sẵn nước trước khi bị cắt.']]],
    '浴槽': ['よくそう', 'DỤC TÀNG', 'bồn tắm', [['浴槽にお湯をためる。', 'Xả nước nóng vào bồn tắm.'], ['浴槽をきれいに洗った。', 'Tôi đã cọ sạch bồn tắm.']]],
    'バケツ': ['ばけつ', 'từ mượn (bucket)', 'cái xô', [['バケツに水を入れて運ぶ。', 'Đổ nước vào xô rồi mang đi.'], ['雨がバケツをひっくり返したように降る。', 'Mưa trút như đổ nước từ xô.']]],
    '管理人室': ['かんりにんしつ', 'QUẢN LÝ NHÂN THẤT', 'phòng quản lý (của chung cư)'],
    '飲み水': ['のみみず', 'ẨM THỦY', 'nước uống', [['災害に備えて飲み水を買っておく。', 'Mua sẵn nước uống phòng khi có thiên tai.'], ['この水は飲み水には向かない。', 'Nước này không hợp để uống.']]],
    '濁る': ['にごる', 'TRỌC', 'bị đục, vẩn đục', [['大雨で川の水が濁った。', 'Mưa lớn làm nước sông đục ngầu.'], ['水が濁っていて底が見えない。', 'Nước đục nên không thấy đáy.']]],
    '透明': ['とうめい', 'THẤU MINH', 'trong suốt', [['透明な袋に入れてください。', 'Hãy cho vào túi trong suốt.'], ['この湖は水が透明で美しい。', 'Hồ này nước trong vắt, rất đẹp.']]],
  },
  grammar: {},
};
