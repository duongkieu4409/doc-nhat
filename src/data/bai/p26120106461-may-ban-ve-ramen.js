// N5 · Dễ · Ăn uống
const K = 'từ thuần Nhật, không có Hán Việt';
export default {
  passage: {
    id: 'p26120106461', lv: 'N5', diff: 'Dễ', title: 'ラーメン屋の券売機', vt: 'Máy bán vé ở quán ramen', genre: 'Ăn uống',
    paras: [[
      { m: '[昨日:きのう]、/[友達:ともだち]と/ラーメンの[店:みせ]に[行きました:いきました:行く]。', c: ['Hôm qua', 'tôi cùng bạn', 'đến quán ramen'], t: 'Hôm qua tôi cùng bạn đến quán ramen.' },
      { m: '[店:みせ]の[入口:いりぐち]に、/[券売機:けんばいき]がありました。', c: ['Ở lối vào quán', 'có một máy bán vé'], t: 'Ở lối vào quán có một máy bán vé.' },
      { m: '[最初:さいしょ]に/[お金:おかね]を[入れ:いれ:入れる]{てから:g261201064601}、/ボタンを[押します:おします:押す]。', c: ['Đầu tiên', 'cho tiền vào rồi', 'bấm nút'], t: 'Đầu tiên cho tiền vào máy, rồi bấm nút.' },
      { m: '[私:わたし]は/[醤油:しょうゆ]ラーメンのボタンを/[押しました:おしました:押す]。', c: ['Tôi', 'nút ramen nước tương', 'đã bấm'], t: 'Tôi bấm nút ramen nước tương.' },
    ], [
      { m: 'すると、/[券:けん]が[出てきました:でてきました:出てくる]。', c: ['Thế là', 'vé chạy ra'], t: 'Thế là vé chạy ra.' },
      { m: 'その[券:けん]を/[店員:てんいん]さんに[渡しました:わたしました:渡す]。', c: ['Tấm vé đó', 'tôi đưa cho nhân viên'], t: 'Tôi đưa tấm vé đó cho nhân viên.' },
      { m: '[店員:てんいん]さんは/「{少し待ってください:すこしまってください:g261201005608}」と[言いました:いいました:言う]。', c: ['Nhân viên', 'nói "Xin đợi một chút"'], t: 'Nhân viên nói: "Xin đợi một chút."' },
      { m: 'ラーメンは[熱くて:あつくて:熱い]、/とてもおいしかったです。', c: ['Ramen nóng hổi', 'và rất ngon'], t: 'Ramen nóng hổi và rất ngon.' },
    ]],
  },
  vocab: {
    '入口': ['いりぐち', 'NHẬP KHẨU', 'lối vào, cửa vào', [['入口はこちらです。', 'Lối vào ở đây ạ.'], ['駅の入口で待っています。', 'Tôi đợi ở lối vào nhà ga.']]],
    '券売機': ['けんばいき', 'KHOÁN MẠI CƠ', 'máy bán vé', [['券売機で先に券を買ってください。', 'Hãy mua vé ở máy bán vé trước.'], ['この券売機は1000円札が使えません。', 'Máy bán vé này không nhận tờ một nghìn yên.']]],
    '醤油': ['しょうゆ', 'TƯƠNG DU', 'nước tương, xì dầu', [['醤油を取ってください。', 'Làm ơn đưa giúp tôi chai nước tương.'], ['醤油ラーメンが好きです。', 'Tôi thích ramen nước tương.']]],
    '券': ['けん', 'KHOÁN', 'vé, phiếu', [['食券を店員さんに渡す。', 'Đưa phiếu ăn cho nhân viên.'], ['券をなくさないでください。', 'Xin đừng làm mất vé.']]],
    '熱い': ['あつい', 'NHIỆT', 'nóng (đồ vật, đồ ăn)', [['このお茶は熱いです。', 'Trà này nóng.'], ['熱いので、気をつけてください。', 'Nóng đấy nên xin hãy cẩn thận.']]],
  },
  grammar: {
    g261201064601: { p: '〜てから', m: 'sau khi…thì…, làm xong…rồi mới…', n: 'Động từ thể て + から. Nói việc thứ nhất xong rồi mới làm việc thứ hai, thường dùng khi hướng dẫn thứ tự.', ex: [['手を洗ってから、ご飯を食べます。', 'Tôi rửa tay rồi mới ăn cơm.'], ['先に券を買ってから、席に座ってください。', 'Hãy mua vé trước rồi hãy ngồi vào chỗ.']] },
  },
};
