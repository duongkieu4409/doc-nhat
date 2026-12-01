// N3 · Khó · Bệnh viện
const K = 'từ thuần Nhật, không có Hán Việt';
export default {
  passage: {
    id: 'p26120110263', lv: 'N3', diff: 'Khó', title: '階段で転んで整形外科へ', vt: 'Ngã cầu thang, đến khoa chỉnh hình', genre: 'Bệnh viện',
    paras: [[
      { m: '[雨:あめ]の[日:ひ]、/[駅:えき]の[階段:かいだん]で[足:あし]を[滑らせて:すべらせて:滑らせる]、/[思いきり:おもいきり][転んで:ころんで:転ぶ]{しまった:g261201005606}。', c: ['Một ngày mưa', 'tôi trượt chân ở cầu thang nhà ga', 'và ngã một cú rất mạnh'], t: 'Một ngày mưa, tôi trượt chân ở cầu thang nhà ga và ngã một cú rất mạnh.' },
      { m: '[右:みぎ]の[足首:あしくび]がひどく[腫れて:はれて:腫れる]、/[痛くて:いたくて:痛い][立つ:たつ]こともできなかった。', c: ['Cổ chân phải sưng rất nặng', 'đau đến mức đứng cũng không nổi'], t: 'Cổ chân phải sưng rất nặng, đau đến mức đứng cũng không nổi.' },
      { m: '[通りかかった:とおりかかった:通りかかる][人:ひと]が[肩:かた]を[貸して:かして:貸す]{くれた:g261201005612}ので、/[近く:ちかく]の[整形外科:せいけいげか]まで[何とか:なんとか][行く:いく]ことができた。', c: ['Một người đi ngang qua cho tôi mượn vai nên', 'tôi cố đến được khoa chỉnh hình gần đó'], t: 'Một người đi ngang qua cho tôi tựa vai nên tôi cố đến được khoa chỉnh hình gần đó.' },
    ], [
      { m: '[受付:うけつけ]で[保険証:ほけんしょう]を[出して:だして:出す]、/[問診票:もんしんひょう]に[症状:しょうじょう]を[書いた:かいた:書く]。', c: ['Ở quầy tiếp nhận tôi đưa thẻ bảo hiểm', 'và ghi triệu chứng vào phiếu hỏi bệnh'], t: 'Ở quầy tiếp nhận tôi đưa thẻ bảo hiểm và ghi triệu chứng vào phiếu hỏi bệnh.' },
      { m: 'レントゲンを[撮った:とった:撮る]{ところ:g33}、/[骨:ほね]にひびが[入って:はいって:入る]いる{ようだ:g261201082603}と[言われた:いわれた:言う]。', c: ['Chụp X-quang xong thì', 'bác sĩ bảo xương có vẻ bị nứt'], t: 'Chụp X-quang xong thì bác sĩ bảo xương có vẻ bị nứt.' },
      { m: '[医者:いしゃ]は「[しばらく:しばらく]ギプスで[固定:こてい]する[必要:ひつよう]があります。/[松葉杖:まつばづえ]も[貸します:かします:貸す]ね」と[言った:いった:言う]。', c: ['Bác sĩ nói "Một thời gian cần bó bột cố định', 'tôi cũng cho mượn nạng nhé"'], t: 'Bác sĩ nói: "Một thời gian cần bó bột cố định. Tôi cũng cho chị mượn nạng nhé."' },
      { m: '[保険:ほけん]が[使える:つかえる]ので、/[会計:かいけい]は[思った:おもった:思う]{ほど:g31}[高く:たかく:高い]なかった。', c: ['Vì dùng được bảo hiểm nên', 'tiền thanh toán không cao như tôi nghĩ'], t: 'Vì dùng được bảo hiểm nên tiền thanh toán không cao như tôi nghĩ.' },
    ], [
      { m: '[会社:かいしゃ]には[診断書:しんだんしょ]を[出して:だして:出す]、/[二週間:にしゅうかん][休む:やすむ]{ことになった:g8}。', c: ['Tôi nộp giấy chẩn đoán cho công ty', 'và thế là phải nghỉ hai tuần'], t: 'Tôi nộp giấy chẩn đoán cho công ty, và thế là phải nghỉ hai tuần.' },
      { m: '[医者:いしゃ]の[話:はなし]では、/[二か月:にかげつ]ほどで[治る:なおる]{はずだ:g261201005603}が、/それまでは[足:あし]に[体重:たいじゅう]をかけない{ようにしている:g261201005601}。', c: ['Theo lời bác sĩ', 'khoảng hai tháng là sẽ khỏi', 'nhưng trong thời gian đó tôi cố gắng không dồn trọng lượng lên chân'], t: 'Theo lời bác sĩ thì khoảng hai tháng là sẽ khỏi, nhưng trong thời gian đó tôi cố gắng không dồn trọng lượng lên chân.' },
      { m: '[今回:こんかい]は[急いで:いそいで:急ぐ]いたのが[原因:げんいん]なので、/これからは[時間:じかん]に[余裕:よゆう]を[持つ:もつ]{つもりだ:g261201045605}。', c: ['Lần này nguyên nhân là do vội nên', 'từ giờ tôi định chừa thời gian dư dả hơn'], t: 'Lần này nguyên nhân là do tôi vội, nên từ giờ tôi định chừa thời gian dư dả hơn.' },
    ]],
  },
  vocab: {
    '固定': ['こてい', 'CỐ ĐỊNH', 'cố định', [['足をギプスで固定した。', 'Chân được bó bột cố định.'], ['この棚は壁に固定してある。', 'Cái kệ này được cố định vào tường.']]],
    '思いきり': ['おもいきり', 'TƯ', 'hết sức, thật mạnh', [['思いきり笑った。', 'Tôi cười thật thoải mái.'], ['思いきりぶつかってしまった。', 'Tôi đâm sầm vào một cú rất mạnh.']]],
    '松葉杖': ['まつばづえ', 'TÙNG DIỆP TRƯỢNG', 'nạng', [['松葉杖で歩くのは大変だ。', 'Đi bằng nạng vất vả lắm.'], ['病院で松葉杖を借りた。', 'Tôi mượn nạng ở bệnh viện.']]],
    '整形外科': ['せいけいげか', 'CHỈNH HÌNH NGOẠI KHOA', 'khoa chỉnh hình', [['足の痛みで整形外科に行った。', 'Tôi đi khoa chỉnh hình vì đau chân.'], ['近くに整形外科はありますか。', 'Gần đây có khoa chỉnh hình không?']]],
    '治る': ['なおる', 'TRỊ', 'khỏi bệnh, lành', [['風邪はもう治った。', 'Cảm đã khỏi rồi.'], ['傷が治るまで一週間かかった。', 'Vết thương mất một tuần mới lành.']]],
    '滑らせる': ['すべらせる', 'HOẠT', 'làm trượt (足を滑らせる: trượt chân)', [['雨で足を滑らせた。', 'Trời mưa nên tôi trượt chân.'], ['うっかり手を滑らせてコップを割った。', 'Lỡ trượt tay làm vỡ cái cốc.']]],
    '肩': ['かた', 'KIÊN', 'vai'],
    '腫れる': ['はれる', 'THŨNG', 'sưng', [['虫に刺されて腫れた。', 'Bị côn trùng đốt nên sưng lên.'], ['足がパンパンに腫れている。', 'Chân sưng phồng lên.']]],
    '足首': ['あしくび', 'TÚC THỦ', 'cổ chân', [['足首をひねってしまった。', 'Tôi lỡ trẹo cổ chân.'], ['足首が痛くて走れない。', 'Cổ chân đau nên không chạy được.']]],
    '転ぶ': ['ころぶ', 'CHUYỂN', 'ngã', [['道で転んで膝をすりむいた。', 'Ngã ngoài đường trầy đầu gối.'], ['雪の日は転ばないように気をつけて。', 'Ngày tuyết nhớ cẩn thận đừng để ngã.']]],
    '通りかかる': ['とおりかかる', 'THÔNG', 'tình cờ đi ngang qua', [['通りかかった人が助けてくれた。', 'Một người đi ngang qua đã giúp tôi.'], ['店の前を通りかかったとき、声をかけられた。', 'Lúc đi ngang qua quán thì bị gọi lại.']]],
    '骨': ['ほね', 'CỐT', 'xương'],
  },
  grammar: {},
};
