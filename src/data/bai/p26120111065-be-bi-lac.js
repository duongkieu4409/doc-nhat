// N5 · Trung bình · Cảnh sát, đồn
const K = 'từ thuần Nhật, không có Hán Việt';
export default {
  passage: {
    id: 'p26120111065', lv: 'N5', diff: 'Trung bình', title: '迷子の男の子', vt: 'Cậu bé bị lạc', genre: 'Cảnh sát, đồn',
    paras: [[
      { m: '[日曜日:にちようび]、/[公園:こうえん]で/[小さい:ちいさい][男の子:おとこのこ]が[泣いて:ないて:泣く]いました。', c: ['Chủ nhật', 'ở công viên', 'có một cậu bé đang khóc'], t: 'Chủ nhật, ở công viên có một cậu bé đang khóc.' },
      { m: '「どうしたの？」と[聞く:きく]と、/「[お母さん:おかあさん]がいません」と{言いました:いいました:g261201013706}。', c: ['Tôi hỏi "Sao thế?" thì', 'cậu bé nói "Mẹ không có ở đây"'], t: 'Tôi hỏi "Sao thế?" thì cậu bé nói "Mẹ không có ở đây".' },
      { m: '[名前:なまえ]を[聞いて:きいて:聞く]、/[一緒:いっしょ]に[交番:こうばん]へ[行きました:いきました:行く]。', c: ['Tôi hỏi tên cậu bé rồi', 'cùng đến đồn cảnh sát'], t: 'Tôi hỏi tên cậu bé rồi cùng đến đồn cảnh sát.' },
    ], [
      { m: '[交番:こうばん]の[おまわりさん:おまわりさん]に/「[迷子:まいご]です」と[話しました:はなしました:話す]。', c: ['Tôi nói với chú cảnh sát ở đồn', '"Có em bé bị lạc"'], t: 'Tôi nói với chú cảnh sát ở đồn: "Có em bé bị lạc."' },
      { m: '[おまわりさん:おまわりさん]は[男の子:おとこのこ]に/「[大丈夫:だいじょうぶ]だよ。すぐ[お母さん:おかあさん]が[来る:くる]{から:g261201013707}」と[言いました:いいました:言う]。', c: ['Chú cảnh sát nói với cậu bé', '"Không sao đâu. Mẹ sẽ đến ngay thôi"'], t: 'Chú cảnh sát nói với cậu bé: "Không sao đâu. Mẹ sẽ đến ngay thôi."' },
      { m: '[5分:ごふん][後:ご]、/[お母さん:おかあさん]が[走って:はしって:走る]{来ました:きました:g261201110604}。', c: ['Năm phút sau', 'mẹ cậu bé chạy đến'], t: 'Năm phút sau, mẹ cậu bé chạy đến.' },
    ], [
      { m: '[お母さん:おかあさん]は[何度:なんど]も[お礼:おれい]を[言って:いって:言う]、/[二人:ふたり]で[帰りました:かえりました:帰る]。', c: ['Người mẹ cảm ơn nhiều lần rồi', 'hai mẹ con cùng về nhà'], t: 'Người mẹ cảm ơn nhiều lần rồi hai mẹ con cùng về nhà.' },
      { m: '[私:わたし]も[少し:すこし]うれしくなりました。', c: ['Tôi cũng thấy hơi vui'], t: 'Tôi cũng thấy hơi vui.' },
    ]],
  },
  vocab: {
    'おまわりさん': ['おまわりさん', 'từ thuần Nhật, không có Hán Việt', 'chú cảnh sát (cách gọi thân mật)', [['おまわりさんに道を聞いた。', 'Tôi hỏi đường chú cảnh sát.'], ['おまわりさんが自転車で来た。', 'Chú cảnh sát đi xe đạp tới.']]],
    'お母さん': ['おかあさん', 'MẪU', 'mẹ (cách gọi người khác hoặc gọi mẹ)'],
    '泣く': ['なく', 'KHẤP', 'khóc', [['赤ちゃんが泣いている。', 'Em bé đang khóc.'], ['映画を見て泣きました。', 'Tôi xem phim và đã khóc.']]],
    '男の子': ['おとこのこ', 'NAM TỬ', 'bé trai', [['隣に小さい男の子が住んでいる。', 'Bên cạnh có một bé trai nhỏ sống.'], ['男の子が公園で遊んでいます。', 'Bé trai đang chơi ở công viên.']]],
    '迷子': ['まいご', 'MÊ TỬ', 'trẻ bị lạc, lạc đường', [['デパートで迷子になった。', 'Tôi bị lạc ở trung tâm thương mại.'], ['迷子の犬を見つけた。', 'Tôi tìm thấy một chú chó đi lạc.']]],
  },
  grammar: {
    g261201110604: { p: '〜てくる(来ました)', m: '…rồi đến (đi về phía người nói)', n: 'Động từ chuyển động + て + くる/きました: làm hành động ấy trong lúc di chuyển về phía người nói. Ví dụ 走ってくる, 歩いてくる.', ex: [['友達が走ってきました。', 'Bạn chạy đến chỗ tôi.'], ['犬が私のほうへ歩いてきました。', 'Con chó đi về phía tôi.']] },
  },
};
