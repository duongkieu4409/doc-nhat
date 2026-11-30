// N4 · Dễ · Nhà ở
const K = 'từ thuần Nhật, không có Hán Việt';
export default {
  passage: {
    id: 'p26120105162', lv: 'N4', diff: 'Dễ', title: '台所の水漏れ', vt: 'Nước rỉ ở bếp', genre: 'Nhà ở',
    paras: [[
      { m: '[昨日:きのう]の[夜:よる]、/[台所:だいどころ]の[床:ゆか]が/[濡れて:ぬれて:濡れる]いるのに[気がつきました:きがつきました:気がつく]。', c: ['Tối hôm qua', 'tôi nhận ra sàn bếp', 'đang bị ướt'], t: 'Tối hôm qua, tôi nhận ra sàn bếp đang bị ướt.' },
      { m: '[流し:ながし]の[下:した]を[見る:みる]と、/パイプから[水:みず]が[ぽたぽた:ぽたぽた]と[落ちて:おちて:落ちる]いました。', c: ['Nhìn xuống dưới bồn rửa thì', 'thấy nước từ ống nhỏ tong tong'], t: 'Nhìn xuống dưới bồn rửa thì thấy nước từ ống nhỏ tong tong.' },
      { m: '[私:わたし]は[あわてて:あわてて:あわてる]、/タオルで[水:みず]を{拭いたり:ふいたり:g261201005605}、/バケツを{置いたり:おいたり:g261201005605}しました。', c: ['Tôi cuống lên', 'lau nước bằng khăn', 'rồi đặt cái xô vào'], t: 'Tôi cuống lên, nào là lau nước bằng khăn, nào là đặt cái xô vào.' },
    ], [
      { m: 'そのあと、/[大家さん:おおやさん]に[電話:でんわ]して、/[事情:じじょう]を[説明しました:せつめいしました:説明]。', c: ['Sau đó', 'tôi gọi điện cho chủ nhà', 'và giải thích tình hình'], t: 'Sau đó, tôi gọi điện cho chủ nhà và giải thích tình hình.' },
      { m: '[大家さん:おおやさん]に/「[今夜:こんや]は[水道:すいどう]の[元栓:もとせん]を/{閉めておいて:しめておいて:g261201005611}ください」と[言われました:いわれました:言う]。', c: ['Chủ nhà bảo', '"Tối nay hãy khóa van tổng nước', 'lại sẵn nhé"'], t: 'Chủ nhà bảo: "Tối nay hãy khóa van tổng nước lại sẵn nhé."' },
      { m: '[次:つぎ]の[日:ひ]、/[修理:しゅうり]の[人:ひと]が[来て:きて:来る]、/[古い:ふるい]パイプを[新しい:あたらしい]ものに/{取り替えてくれました:とりかえてくれました:g261201005612}。', c: ['Hôm sau', 'người sửa chữa đến', 'và thay giúp tôi', 'cái ống cũ bằng ống mới'], t: 'Hôm sau, người sửa chữa đến và thay giúp tôi cái ống cũ bằng ống mới.' },
      { m: '[古い:ふるい]パイプだったので、/[修理:しゅうり]のお[金:かね]は[大家さん:おおやさん]が[払って:はらって:払う]くれました。', c: ['Vì là ống cũ nên', 'tiền sửa chữa chủ nhà đã trả cho tôi'], t: 'Vì là ống cũ nên tiền sửa chủ nhà đã trả giúp tôi.' },
      { m: '[困った:こまった:困る]ときは、/すぐに[大家さん:おおやさん]か[管理会社:かんりがいしゃ]に/{連絡したほうがいい:れんらくしたほうがいい:g261201011703}と[思いました:おもいました:思う]。', c: ['Khi gặp rắc rối', 'ngay lập tức với chủ nhà hoặc công ty quản lý', 'tôi nghĩ là nên liên lạc'], t: 'Tôi nghĩ khi gặp rắc rối thì nên liên lạc ngay với chủ nhà hoặc công ty quản lý.' },
    ]],
  },
  vocab: {
    '濡れる': ['ぬれる', 'NHU', 'bị ướt', [['雨で服が濡れた。', 'Quần áo bị ướt vì mưa.'], ['濡れた傘はここに置いてください。', 'Ô ướt xin để ở đây.']]],
    '気がつく': ['きがつく', 'KHÍ', 'nhận ra, để ý thấy', [['財布がないことに気がついた。', 'Tôi nhận ra mình không có ví.'], ['電車を降りてから、傘を忘れたのに気がついた。', 'Xuống tàu rồi mới nhận ra quên ô.']]],
    '流し': ['ながし', 'LƯU', 'bồn rửa (ở bếp)', [['流しの中に皿がたくさんある。', 'Trong bồn rửa có nhiều đĩa.'], ['流しが詰まって、水が流れない。', 'Bồn rửa bị tắc nên nước không chảy.']]],
    'ぽたぽた': ['ぽたぽた', K, 'nhỏ tong tong (giọt nước)', [['蛇口から水がぽたぽた落ちている。', 'Nước nhỏ tong tong từ vòi.'], ['傘から雨がぽたぽた垂れた。', 'Nước mưa nhỏ tong tong từ chiếc ô.']]],
    'あわてる': ['あわてる', K, 'cuống lên, hốt hoảng', [['あわてなくても、まだ時間はあるよ。', 'Không cần cuống lên đâu, vẫn còn thời gian.'], ['財布がなくて、あわてて探した。', 'Không thấy ví nên tôi cuống cuồng đi tìm.']]],
    '大家さん': ['おおやさん', 'ĐẠI GIA', 'chủ nhà (cho thuê)', [['大家さんは優しいおばあさんだ。', 'Chủ nhà là một bà cụ hiền lành.'], ['大家さんに家賃を払いに行く。', 'Tôi đi trả tiền nhà cho chủ nhà.']]],
    '水道': ['すいどう', 'THỦY ĐẠO', 'nước máy, đường nước', [['水道が止まって、困っている。', 'Nước máy bị cắt nên tôi đang khổ.'], ['水道代は毎月三千円ぐらいだ。', 'Tiền nước mỗi tháng khoảng ba nghìn yên.']]],
    '元栓': ['もとせん', 'NGUYÊN XUYÊN', 'van tổng (nước, ga)', [['旅行に行く前に、ガスの元栓を閉める。', 'Trước khi đi du lịch, tôi khóa van tổng ga.'], ['水が止まらないときは、元栓を閉めてください。', 'Khi nước không ngừng chảy, hãy khóa van tổng.']]],
    '取り替える': ['とりかえる', 'THỦ THẾ', 'thay, đổi cái mới', [['電池を新しいものに取り替えた。', 'Tôi đã thay pin bằng pin mới.'], ['古いカーテンを取り替えたい。', 'Tôi muốn thay tấm rèm cũ.']]],
  },
  grammar: {},
};
