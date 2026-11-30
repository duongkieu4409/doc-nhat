// N5 · Trung bình · Bệnh viện (gọi cấp cứu 119)
const K = 'từ thuần Nhật, không có Hán Việt';
export default {
  passage: {
    id: 'p26120101572', lv: 'N5', diff: 'Trung bình', title: '救急車を呼ぶ', vt: 'Gọi xe cấp cứu', genre: 'Bệnh viện',
    paras: [[
      { m: '[道:みち]で/[友達:ともだち]が[倒れました:たおれました:倒れる]。', c: ['Trên đường', 'bạn tôi bị ngã quỵ'], t: 'Trên đường, bạn tôi bị ngã quỵ.' },
      { m: '[私:わたし]は/すぐに/[一一九番:ひゃくじゅうきゅうばん]に[電話:でんわ]しました。', c: ['Tôi', 'lập tức', 'gọi số 119'], t: 'Tôi lập tức gọi số 119.' },
      { m: '[職員:しょくいん]：「[火事:かじ]ですか、/[救急:きゅうきゅう]ですか。」', c: ['Nhân viên: "Là cháy', 'hay cấp cứu ạ?"'], t: 'Nhân viên: "Là cháy hay cấp cứu ạ?"' },
      { m: '[私:わたし]：「[救急:きゅうきゅう]です。/[友達:ともだち]が[倒れました:たおれました:倒れる]。」', c: ['Tôi: "Cấp cứu ạ.', 'Bạn tôi bị ngã quỵ."'], t: 'Tôi: "Cấp cứu ạ. Bạn tôi bị ngã quỵ."' },
    ], [
      { m: '[職員:しょくいん]：「[場所:ばしょ]は/どこですか。」', c: ['Nhân viên: "Địa điểm', 'ở đâu ạ?"'], t: 'Nhân viên: "Địa điểm ở đâu ạ?"' },
      { m: '[私:わたし]：「[駅:えき]の[前:まえ]です。/[大きい:おおきい]コンビニの[隣:となり]です。」', c: ['Tôi: "Ở trước ga.', 'Cạnh cửa hàng tiện lợi lớn."'], t: 'Tôi: "Ở trước ga. Cạnh cửa hàng tiện lợi lớn."' },
      { m: '[職員:しょくいん]：「[名前:なまえ]と[電話番号:でんわばんごう]を/[教えて:おしえて:教える]{ください:g261201005608}。」', c: ['Nhân viên: "Xin cho biết tên và số điện thoại', 'của bạn."'], t: 'Nhân viên: "Xin cho biết tên và số điện thoại của bạn."' },
      { m: '[五分:ごふん]ぐらいで/[救急車:きゅうきゅうしゃ]が[来ました:きました:来る]。', c: ['Khoảng năm phút sau', 'xe cấp cứu đã đến'], t: 'Khoảng năm phút sau, xe cấp cứu đã đến.' },
      { m: '[友達:ともだち]は/[病院:びょういん]に[行きました:いきました:行く]。', c: ['Bạn tôi', 'đã được đưa đến bệnh viện'], t: 'Bạn tôi đã được đưa đến bệnh viện.' },
    ]],
  },
  vocab: {
    '倒れる': ['たおれる', 'ĐẢO', 'ngã quỵ, đổ, gục', [['駅で人が倒れた。', 'Có người ngã quỵ ở ga.'], ['暑い日に倒れる人が多い。', 'Những ngày nóng có nhiều người ngã quỵ.']]],
    'すぐに': ['すぐに', K, 'ngay lập tức', [['すぐに来てください。', 'Xin hãy đến ngay.'], ['すぐに返事をします。', 'Tôi sẽ trả lời ngay.']]],
    '一一九番': ['ひゃくじゅうきゅうばん', 'NHẤT NHẤT CỬU PHIÊN', 'số 119 (cứu hỏa, cấp cứu)', [['けがをしたら一一九番に電話する。', 'Bị thương thì gọi số 119.'], ['一一九番は無料です。', 'Gọi 119 không mất tiền.']]],
    '火事': ['かじ', 'HỎA SỰ', 'hỏa hoạn, cháy', [['近くで火事がありました。', 'Gần đây có cháy.'], ['火事のときは一一九番です。', 'Khi cháy thì gọi 119.']]],
    '救急': ['きゅうきゅう', 'CỨU CẤP', 'cấp cứu', [['救急ですか、火事ですか。', 'Là cấp cứu hay cháy ạ?'], ['救急の電話番号は一一九です。', 'Số điện thoại cấp cứu là 119.']]],
    '場所': ['ばしょ', 'TRƯỜNG SỞ', 'địa điểm, chỗ', [['場所を教えてください。', 'Xin cho biết địa điểm.'], ['いい場所を見つけた。', 'Tôi tìm được chỗ tốt.']]],
    '五分': ['ごふん', 'NGŨ PHÂN', 'năm phút', [['駅まで歩いて五分です。', 'Đi bộ đến ga mất năm phút.'], ['五分待ってください。', 'Xin hãy đợi năm phút.']]],
    '救急車': ['きゅうきゅうしゃ', 'CỨU CẤP XA', 'xe cấp cứu', [['救急車が来ました。', 'Xe cấp cứu đã đến.'], ['救急車は無料です。', 'Xe cấp cứu không mất phí.']]],
  },
  grammar: {},
};
