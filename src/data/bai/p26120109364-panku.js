// N4 · Trung bình · Giao thông
const K = 'từ thuần Nhật, không có Hán Việt';
export default {
  passage: {
    id: 'p26120109364', lv: 'N4', diff: 'Trung bình', title: '自転車がパンクした', vt: 'Xe đạp bị xì lốp', genre: 'Giao thông',
    paras: [[
      { m: '[今朝:けさ]、/[自転車:じてんしゃ]に[乗ろう:のろう:乗る]としたら、/タイヤがぺしゃんこになっていた。', c: ['Sáng nay', 'khi định lên xe đạp thì', 'lốp xe xẹp lép'], t: 'Sáng nay khi định lên xe đạp thì lốp xe xẹp lép.' },
      { m: 'パンクしたらしくて、/[空気:くうき]を[入れて:いれて:入れる]もすぐ[抜けて:ぬけて:抜ける]しまう。', c: ['Hình như bị xì lốp, nên', 'bơm hơi vào cũng xì ra ngay'], t: 'Hình như bị xì lốp, bơm hơi vào cũng xì ra ngay.' },
      { m: '[会社:かいしゃ]まで[歩く:あるく]と[40分:よんじゅっぷん]かかるので、/[近く:ちかく]の[自転車屋:じてんしゃや]に[持っていく:もっていく]{ことにした:g18}。', c: ['Đi bộ đến công ty mất 40 phút nên', 'tôi quyết định mang xe đến tiệm xe đạp gần đó'], t: 'Đi bộ đến công ty mất 40 phút nên tôi quyết định mang xe đến tiệm xe đạp gần đó.' },
    ], [
      { m: '[店:みせ]のおじさんはタイヤを[見て:みて:見る]、/「[釘:くぎ]が[刺さってる:ささってる:刺さる]よ。[直す:なおす]のに[1500円:せんごひゃくえん]かかるけど、いい？」と[言った:いった:言う]。', c: ['Chú chủ tiệm xem lốp xe rồi', 'nói "Có cái đinh đâm vào đấy. Sửa mất 1.500 yên, được không?"'], t: 'Chú chủ tiệm xem lốp xe rồi nói: "Có cái đinh đâm vào đấy. Sửa mất 1.500 yên, được không?"' },
      { m: '「お[願い:ねがい]します」と[言って:いって:言う]、/[店:みせ]の[中:なか]で[待った:まった:待つ]。', c: ['Tôi nói "Nhờ chú nhé"', 'rồi đứng chờ trong tiệm'], t: 'Tôi nói "Nhờ chú nhé" rồi đứng chờ trong tiệm.' },
      { m: '[30分:さんじゅっぷん]ぐらいで[直った:なおった:直る]ので、/[お金:おかね]を[払って:はらって:払う]、/[会社:かいしゃ]へ[急いだ:いそいだ:急ぐ]。', c: ['Khoảng 30 phút thì sửa xong nên', 'tôi trả tiền', 'rồi vội đến công ty'], t: 'Khoảng 30 phút thì sửa xong nên tôi trả tiền rồi vội đến công ty.' },
    ], [
      { m: 'おじさんは「/タイヤの[空気:くうき]は[月:つき]に[1回:いっかい]/[入れた:いれた:入れる]{ほうがいい:g261201011703}よ」と[教えてくれた:おしえてくれた:教える]。', c: ['Chú dặn rằng', '"Hơi lốp xe mỗi tháng', 'nên bơm một lần đấy"'], t: 'Chú dặn rằng: "Hơi lốp xe mỗi tháng nên bơm một lần đấy."' },
      { m: '[帰り:かえり]に[空気入れ:くうきいれ]も[買って:かって:買う]、/これで[安心:あんしん]だと[思った:おもった:思う]。', c: ['Trên đường về tôi mua luôn cái bơm xe', 'và nghĩ là giờ yên tâm rồi'], t: 'Trên đường về tôi mua luôn cái bơm xe và nghĩ là giờ yên tâm rồi.' },
      { m: '[自転車:じてんしゃ]は[毎日:まいにち][使う:つかう]ものだから、/ときどき[見て:みて:見る]あげ{ないといけない:g261201013701}。', c: ['Xe đạp là thứ dùng mỗi ngày nên', 'thỉnh thoảng phải xem xét giúp nó'], t: 'Xe đạp là thứ dùng mỗi ngày nên thỉnh thoảng phải xem xét giúp nó mới được.' },
    ]],
  },
  vocab: {
    '持っていく': ['もっていく', 'TRÌ HÀNH', 'mang đi', [['傘を持っていったほうがいいよ。', 'Nên mang theo ô đấy.'], ['弁当を持っていく。', 'Tôi mang cơm hộp đi.']]],
    '釘': ['くぎ', 'ĐINH', 'cái đinh', [['タイヤに釘が刺さっていた。', 'Có cái đinh đâm vào lốp xe.'], ['壁に釘を打つ。', 'Đóng đinh vào tường.']]],
    '刺さる': ['ささる', 'THÍCH', 'đâm vào, cắm vào', [['指にとげが刺さった。', 'Cái dằm đâm vào ngón tay tôi.'], ['足にガラスが刺さって痛い。', 'Mảnh kính đâm vào chân đau quá.']]],
    '空気入れ': ['くうきいれ', 'KHÔNG KHÍ NHẬP', 'cái bơm (xe đạp)', [['空気入れを貸してください。', 'Cho tôi mượn cái bơm với.'], ['自転車用の空気入れを買った。', 'Tôi mua cái bơm cho xe đạp.']]],
  },
  grammar: {},
};
