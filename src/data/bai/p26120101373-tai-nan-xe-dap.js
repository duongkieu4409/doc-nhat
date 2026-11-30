// N5 · Khó · Giao thông
const K = 'từ thuần Nhật, không có Hán Việt';
export default {
  passage: {
    id: 'p26120101373', lv: 'N5', diff: 'Khó', title: '自転車で事故', vt: 'Tai nạn khi đi xe đạp', genre: 'Giao thông',
    paras: [[
      { m: '[朝:あさ]、/[自転車:じてんしゃ]で/[会社:かいしゃ]へ/[行きました:いきました:行く]。', c: ['Buổi sáng', 'bằng xe đạp', 'đến công ty', 'tôi đã đi'], t: 'Buổi sáng, tôi đi xe đạp đến công ty.' },
      { m: '[交差点:こうさてん]で、/[車:くるま]と/[ぶつかりました:ぶつかりました:ぶつかる]。', c: ['Ở ngã tư', 'với ô tô', 'tôi đã va chạm'], t: 'Ở ngã tư, tôi va chạm với một chiếc ô tô.' },
      { m: '[足:あし]が[痛かった:いたかった:痛い]ですが、/[血:ち]は[出ませんでした:でませんでした:出る]。', c: ['Chân tôi đau nhưng', 'không chảy máu'], t: 'Chân tôi đau nhưng không chảy máu.' },
    ], [
      { m: '[車:くるま]の[人:ひと]が/「[警察:けいさつ]を[呼びます:よびます:呼ぶ]」{と言いました:といいました:g261201013706}。', c: ['Người lái xe', 'nói "Tôi sẽ gọi cảnh sát"'], t: 'Người lái xe nói: "Tôi sẽ gọi cảnh sát."' },
      { m: '[警察:けいさつ]の[人:ひと]が[来て:きて:来る]、/[名前:なまえ]と[電話番号:でんわばんごう]を/[聞きました:ききました:聞く]。', c: ['Cảnh sát đến', 'và hỏi tên với số điện thoại', 'của tôi'], t: 'Cảnh sát đến và hỏi tên với số điện thoại của tôi.' },
      { m: '[それから:それから]、/[病院:びょういん]に[行きました:いきました:行く]。', c: ['Sau đó', 'tôi đến bệnh viện'], t: 'Sau đó tôi đến bệnh viện.' },
    ], [
      { m: '[医者:いしゃ]は/「[大丈夫:だいじょうぶ]ですよ。/[三日:みっか][休んで:やすんで:休む]{ください:g261201005608}」{と言いました:といいました:g261201013706}。', c: ['Bác sĩ', 'nói: "Không sao đâu.', 'Hãy nghỉ ba ngày nhé."'], t: 'Bác sĩ nói: "Không sao đâu. Hãy nghỉ ba ngày nhé."' },
      { m: '[足:あし]が[痛い:いたい]{から:g261201013707}、/しばらく[自転車:じてんしゃ]に[乗りません:のりません:乗る]。', c: ['Vì chân còn đau nên', 'một thời gian tôi sẽ không đi xe đạp'], t: 'Vì chân còn đau nên một thời gian tôi sẽ không đi xe đạp.' },
    ]],
  },
  vocab: {
    '自転車': ['じてんしゃ', 'TỰ CHUYỂN XA', 'xe đạp', [['自転車で駅まで行く。', 'Tôi đi xe đạp ra ga.'], ['自転車を買いたい。', 'Tôi muốn mua xe đạp.']]],
    '交差点': ['こうさてん', 'GIAO SAI ĐIỂM', 'ngã tư', [['交差点を右に曲がってください。', 'Hãy rẽ phải ở ngã tư.'], ['この交差点は事故が多い。', 'Ngã tư này hay xảy ra tai nạn.']]],
    '車': ['くるま', 'XA', 'xe ô tô'],
    'ぶつかる': ['ぶつかる', K, 'va, đụng', [['人にぶつかってしまった。', 'Tôi lỡ va phải người ta.'], ['自転車が車にぶつかった。', 'Xe đạp đã đụng vào ô tô.']]],
    '足': ['あし', 'TÚC', 'chân'],
    '血': ['ち', 'HUYẾT', 'máu'],
    'それから': ['それから', K, 'sau đó, rồi thì', [['朝ご飯を食べて、それから出かけた。', 'Tôi ăn sáng, rồi mới ra khỏi nhà.'], ['まず名前を書いて、それから番号を書いてください。', 'Trước hết hãy viết tên, sau đó viết số.']]],
    '三日': ['みっか', 'TAM NHẬT', 'ba ngày; ngày mùng ba', [['三日休みます。', 'Tôi nghỉ ba ngày.'], ['三日に会いましょう。', 'Hẹn gặp vào ngày mùng ba nhé.']]],
    'ゆっくり': ['ゆっくり', K, 'chậm rãi, thong thả', [['もう少しゆっくり話してください。', 'Xin hãy nói chậm hơn một chút.'], ['家でゆっくり休む。', 'Nghỉ ngơi thong thả ở nhà.']]],
    '乗る': ['のる', 'THỪA', 'đi (xe), lên (xe)', [['毎朝、電車に乗る。', 'Sáng nào tôi cũng đi tàu.'], ['バスに乗って病院へ行く。', 'Tôi đi xe buýt đến bệnh viện.']]],
  },
  grammar: {
    g261201013706: { p: '〜と言いました', m: 'đã nói rằng…', n: 'Dẫn lại lời của ai: 「…」と言いました。', ex: [['先生は「あしたは休みです」と言いました。', 'Thầy nói "Ngày mai nghỉ".'], ['友達は「ありがとう」と言いました。', 'Bạn tôi nói "Cảm ơn".']] },
    g261201013707: { p: '〜から', m: 'vì… nên…', n: 'Nói lý do. Vế lý do + から, rồi đến vế kết quả.', ex: [['雨ですから、家にいます。', 'Vì trời mưa nên tôi ở nhà.'], ['お金がないから、買いません。', 'Vì không có tiền nên tôi không mua.']] },
  },
};
