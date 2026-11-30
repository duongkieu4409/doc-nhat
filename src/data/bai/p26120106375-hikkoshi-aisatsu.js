// N5 · Trung bình · Nhà ở
const K = 'từ thuần Nhật, không có Hán Việt';
export default {
  passage: {
    id: 'p26120106375', lv: 'N5', diff: 'Trung bình', title: '隣の人にあいさつ', vt: 'Chào người hàng xóm', genre: 'Nhà ở',
    paras: [[
      { m: '[今日:きょう]、/[新しい:あたらしい]アパートに[引っ越しました:ひっこしました:引っ越す]。', c: ['Hôm nay', 'tôi đã chuyển đến căn hộ mới'], t: 'Hôm nay, tôi đã chuyển đến căn hộ mới.' },
      { m: '[隣:となり]の[部屋:へや]の[人:ひと]に、/あいさつに[行きました:いきました:行く]。', c: ['Tôi đã sang nhà hàng xóm bên cạnh', 'để chào hỏi'], t: 'Tôi sang chào người ở phòng bên cạnh.' },
      { m: '[私:わたし]：「はじめまして。/[隣:となり]の[部屋:へや]に[引っ越しました:ひっこしました:引っ越す]。」', c: ['Tôi: "Rất vui được gặp bác', 'cháu vừa chuyển đến phòng bên cạnh."'], t: 'Tôi: "Rất vui được gặp bác. Cháu vừa chuyển đến phòng bên cạnh."' },
      { m: '[私:わたし]：「[つまらない:つまらない]{ものですが:g261201063706}、/どうぞ。」', c: ['Tôi: "Chỉ là món quà nhỏ thôi ạ', 'xin bác nhận cho."'], t: 'Tôi: "Chỉ là món quà nhỏ thôi ạ, xin bác nhận cho."' },
    ], [
      { m: '[隣:となり]の[人:ひと]：「ありがとうございます。/[田中:たなか]です。/よろしく[お願い:おねがい]します。」', c: ['Người hàng xóm: "Cảm ơn cháu', 'tôi là Tanaka', 'mong được giúp đỡ nhau nhé."'], t: 'Người hàng xóm: "Cảm ơn cháu. Tôi là Tanaka. Mong được giúp đỡ nhau nhé."' },
      { m: '[私:わたし]：「[夜:よる]、/[音:おと]がうるさかったら、/[言って:いって:言う]{ください:g261201005608}。」', c: ['Tôi: "Buổi tối', 'nếu cháu làm ồn', 'xin bác cứ nói với cháu."'], t: 'Tôi: "Buổi tối, nếu cháu làm ồn thì xin bác cứ nói với cháu."' },
      { m: '[田中:たなか]さん：「はい、/[大丈夫:だいじょうぶ]です。/[何:なに]かあったら、/[いつでも:いつでも][聞いて:きいて:聞く]{ください:g261201005608}。」', c: ['Bác Tanaka: "Vâng', 'không sao đâu', 'nếu có gì', 'cứ hỏi bác bất cứ lúc nào nhé."'], t: 'Bác Tanaka: "Vâng, không sao đâu. Nếu có gì, cứ hỏi bác bất cứ lúc nào nhé."' },
      { m: '[私:わたし]：「はい。/ありがとうございます。」', c: ['Tôi: "Vâng', 'cháu cảm ơn bác."'], t: 'Tôi: "Vâng, cháu cảm ơn bác."' },
    ]],
  },
  vocab: {
    '田中': ['たなか', 'ĐIỀN TRUNG', 'Tanaka (họ người Nhật rất phổ biến)'],
    'つまらない': ['つまらない', K, 'tầm thường, nhàm chán (つまらないものですが: lời khiêm tốn khi tặng quà)', [['つまらないものですが、どうぞ。', 'Chỉ là chút quà nhỏ, xin nhận cho.'], ['この映画はつまらなかった。', 'Phim này chán.']]],
    'いつでも': ['いつでも', K, 'bất cứ lúc nào', [['いつでも電話してください。', 'Cứ gọi cho tôi bất cứ lúc nào.'], ['いつでも相談に乗りますよ。', 'Lúc nào tôi cũng sẵn sàng nghe tâm sự.']]],
  },
  grammar: {
    g261201063706: { p: '〜ものですが', m: 'chỉ là món nhỏ thôi nhưng (xin nhận cho)', n: 'Câu nói lịch sự khi tặng quà hoặc mời: nêu lời khiêm tốn trước (つまらないものですが), rồi mời (どうぞ). Dùng khi đi chào hàng xóm mới.', ex: [['お口に合うか分かりませんが、どうぞ。', 'Không biết có hợp khẩu vị không, xin mời dùng.'], ['ほんの気持ちですが、どうぞ。', 'Chỉ là chút lòng thành, xin nhận cho.']] },
  },

};
