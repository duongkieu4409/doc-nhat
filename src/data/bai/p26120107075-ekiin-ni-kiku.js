// N5 · Trung bình · Giao thông
export default {
  passage: {
    id: 'p26120107075', lv: 'N5', diff: 'Trung bình', title: '駅員さんに聞く', vt: 'Hỏi nhân viên nhà ga', genre: 'Giao thông',
    paras: [[
      { m: '[日曜日:にちようび]、/[友達:ともだち]に[会う:あう]ために/[新宿:しんじゅく]へ[行きます:いきます:行く]。', c: ['Chủ nhật', 'để gặp bạn', 'tôi đi Shinjuku'], t: 'Chủ nhật, tôi đi Shinjuku để gặp bạn.' },
      { m: 'でも、/[駅:えき]がとても[大きくて:おおきくて:大きい]、/どこで[乗る:のる]{かわかりません:g261201070501}。', c: ['Nhưng', 'nhà ga rất lớn nên', 'tôi không biết lên tàu ở đâu'], t: 'Nhưng nhà ga rất lớn nên tôi không biết lên tàu ở đâu.' },
      { m: 'それで、/[駅員:えきいん]さんに[聞きました:ききました:聞く]。', c: ['Vì vậy', 'tôi đã hỏi nhân viên nhà ga'], t: 'Vì vậy tôi đã hỏi nhân viên nhà ga.' },
    ], [
      { m: '[私:わたし]：「すみません、/[新宿:しんじゅく]へ[行き:いき:行く]{たいです:g261201005609}。」', c: ['Tôi: "Xin lỗi', 'tôi muốn đi Shinjuku."'], t: 'Tôi: "Xin lỗi, tôi muốn đi Shinjuku."' },
      { m: '[駅員:えきいん]：「[新宿:しんじゅく]ですね。/[三番線:さんばんせん]の[電車:でんしゃ]に[乗って:のって:乗る]{ください:g261201005608}。」', c: ['Nhân viên: "Shinjuku nhỉ', 'xin hãy lên tàu ở đường ray số ba."'], t: 'Nhân viên: "Shinjuku nhỉ. Xin hãy lên tàu ở đường ray số ba."' },
      { m: '[私:わたし]：「[何分:なんぷん]かかりますか。」', c: ['Tôi: "Mất bao nhiêu phút ạ?"'], t: 'Tôi: "Mất bao nhiêu phút ạ?"' },
      { m: '[駅員:えきいん]：「[二十分:にじゅっぷん]ぐらいです。/あの[階段:かいだん]を[上がって:あがって:上がる]{ください:g261201005608}。」', c: ['Nhân viên: "Khoảng hai mươi phút', 'xin hãy đi lên cầu thang kia."'], t: 'Nhân viên: "Khoảng hai mươi phút. Xin hãy đi lên cầu thang kia."' },
      { m: '[私:わたし]：「ありがとうございます。」', c: ['Tôi: "Cảm ơn anh."'], t: 'Tôi: "Cảm ơn anh."' },
      { m: '[駅員:えきいん]さんは、/「[気:き]をつけて」と[言いました:いいました:言う]。', c: ['Nhân viên nhà ga', 'nói "Đi cẩn thận nhé"'], t: 'Nhân viên nhà ga nói: "Đi cẩn thận nhé."' },
    ]],
  },
  vocab: {
    '三番線': ['さんばんせん', 'TAM PHIÊN TUYẾN', 'đường ray số 3, sân ga số 3', [['三番線に電車が来ます。', 'Tàu sắp vào đường ray số ba.'], ['新宿行きは三番線です。', 'Tàu đi Shinjuku ở sân ga số ba.']]],
    '上がる': ['あがる', 'THƯỢNG', 'đi lên, bước lên', [['階段を上がって右です。', 'Lên cầu thang rồi rẽ phải.'], ['二階に上がってください。', 'Xin mời lên tầng hai.']]],
    '二十分': ['にじゅっぷん', 'NHỊ THẬP PHÂN', 'hai mươi phút'],
    '何分': ['なんぷん', 'HÀ PHÂN', 'mấy phút', [['駅まで何分かかりますか。', 'Đến ga mất mấy phút ạ?'], ['待ち時間は何分ですか。', 'Thời gian chờ là mấy phút ạ?']]],
    '階段': ['かいだん', 'GIAI ĐOẠN', 'cầu thang', [['エレベーターがないので階段を使う。', 'Không có thang máy nên tôi đi cầu thang.'], ['階段は右にあります。', 'Cầu thang ở bên phải.']]],
  },
  grammar: {
    g261201070501: { p: '〜か、わかりません', m: 'không biết…(có/ở đâu/khi nào…)', n: 'Đặt từ để hỏi trước か, rồi nói không biết.', ex: [['トイレはどこか、わかりません。', 'Tôi không biết nhà vệ sinh ở đâu.'], ['何時に始まるか、わかりません。', 'Tôi không biết mấy giờ bắt đầu.']] },
  },
};
