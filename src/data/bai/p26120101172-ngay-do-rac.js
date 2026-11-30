// N5 · Trung bình · Nhà ở
const K = 'từ thuần Nhật, không có Hán Việt';
export default {
  passage: {
    id: 'p26120101172', lv: 'N5', diff: 'Trung bình', title: 'ごみの日', vt: 'Ngày đổ rác', genre: 'Nhà ở',
    paras: [[
      { m: '[私:わたし]：「すみません、/[ごみ:ごみ]は[何曜日:なんようび]に[出します:だします:出す]か。」', c: ['Tôi: "Xin lỗi', 'rác thì đổ vào thứ mấy ạ?"'], t: 'Tôi: "Xin lỗi, rác thì đổ vào thứ mấy ạ?"' },
      { m: '[隣:となり]の[人:ひと]：「[燃える:もえる][ごみ:ごみ]は、/[月曜日:げつようび]と[木曜日:もくようび]です。」', c: ['Người hàng xóm: "Rác cháy được', 'là thứ hai và thứ năm."'], t: 'Người hàng xóm: "Rác cháy được đổ vào thứ hai và thứ năm."' },
      { m: '[私:わたし]：「ペットボトルは、/いつですか。」', c: ['Tôi: "Còn chai nhựa', 'thì khi nào ạ?"'], t: 'Tôi: "Còn chai nhựa thì khi nào ạ?"' },
    ], [
      { m: '[隣:となり]の[人:ひと]：「[水曜日:すいようび]です。/ラベルを[取って:とって:取る]{ください:g261201005608}。」', c: ['Người hàng xóm: "Thứ tư ạ', 'bạn nhớ bóc nhãn ra nhé."'], t: 'Người hàng xóm: "Thứ tư. Bạn nhớ bóc nhãn ra nhé."' },
      { m: '[私:わたし]：「[朝:あさ]、/[何時:なんじ]までに[出します:だします:出す]か。」', c: ['Tôi: "Buổi sáng', 'phải đổ trước mấy giờ ạ?"'], t: 'Tôi: "Buổi sáng phải đổ trước mấy giờ ạ?"' },
      { m: '[隣:となり]の[人:ひと]：「[八時:はちじ]までです。/[前:まえ]の[晩:ばん]に[出さ:ださ:出す]{ないでください:g261201011701}。」', c: ['Người hàng xóm: "Trước tám giờ', 'đừng đổ vào tối hôm trước nhé."'], t: 'Người hàng xóm: "Trước tám giờ. Đừng đổ vào tối hôm trước nhé."' },
    ], [
      { m: '[私:わたし]：「[分かりました:わかりました:分かる]。/ありがとうございます。」', c: ['Tôi: "Tôi hiểu rồi', 'cảm ơn bác."'], t: 'Tôi: "Tôi hiểu rồi, cảm ơn bác."' },
      { m: '[隣:となり]の[人:ひと]：「いつでも[聞いて:きいて:聞く]{ください:g261201005608}ね。」', c: ['Người hàng xóm: "Lúc nào cũng cứ hỏi nhé."'], t: 'Người hàng xóm: "Lúc nào cần cứ hỏi nhé."' },
    ]],
  },
  vocab: {
    'ごみ': ['ごみ', K, 'rác', [['ごみを出すのを忘れた。', 'Tôi quên đổ rác.'], ['ここにごみを捨てないでください。', 'Xin đừng vứt rác ở đây.']]],
    '何曜日': ['なんようび', 'HÀ DIỆU NHẬT', 'thứ mấy', [['今日は何曜日ですか。', 'Hôm nay là thứ mấy?'], ['何曜日が休みですか。', 'Bạn nghỉ vào thứ mấy?']]],
    '燃える': ['もえる', 'NHIÊN', 'cháy; (rác) đốt được', [['燃えるごみは週に二回です。', 'Rác cháy được đổ mỗi tuần hai lần.'], ['火事で家が燃えた。', 'Nhà bị cháy trong vụ hỏa hoạn.']]],
    '木曜日': ['もくようび', 'MỘC DIỆU NHẬT', 'thứ năm'],
    '何時': ['なんじ', 'HÀ THỜI', 'mấy giờ', [['今、何時ですか。', 'Bây giờ là mấy giờ?'], ['明日は何時に起きる？', 'Mai cậu dậy mấy giờ?']]],
    '八時': ['はちじ', 'BÁT THỜI', 'tám giờ'],
  },
  grammar: {
    g261201011701: { p: '〜ないでください', m: 'xin đừng…', n: 'Động từ thể ない + でください. Nhờ hoặc nhắc người khác không làm việc gì. Thêm ね thì nhẹ nhàng hơn.', ex: [['ここで写真を撮らないでください。', 'Xin đừng chụp ảnh ở đây.'], ['夜遅くに大きな音を出さないでくださいね。', 'Đêm khuya xin đừng gây tiếng ồn lớn nhé.']] },
  },
};
