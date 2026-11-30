// N4 · Trung bình · Nhật ký
export default {
  passage: {
    id: 'p26120105362', lv: 'N4', diff: 'Trung bình', title: 'ブレーカーが落ちた', vt: 'Cầu dao bị sập', genre: 'Nhật ký',
    paras: [[
      { m: '[夜:よる]、/エアコンをつけて、ドライヤーも[使って:つかって:使う]{いたら:g26120104470201}、/[急:きゅう]に[部屋:へや]が[真っ暗:まっくら]になりました。', c: ['Buổi tối', 'đang bật điều hòa mà dùng cả máy sấy tóc thì', 'phòng đột nhiên tối om'], t: 'Buổi tối, tôi đang bật điều hòa mà dùng cả máy sấy tóc thì phòng đột nhiên tối om.' },
      { m: '[何:なに]も[見えなくて:みえなくて:見える]、/とても[怖かった:こわかった:怖い]です。', c: ['Chẳng nhìn thấy gì cả', 'nên tôi sợ lắm'], t: 'Chẳng nhìn thấy gì cả nên tôi sợ lắm.' },
      { m: 'スマホのライトで[玄関:げんかん]の[上:うえ]を[見る:みる]{と:g261201053602}、/ブレーカーが[落ちて:おちて:落ちる]いました。', c: ['Khi soi đèn điện thoại lên phía trên cửa ra vào', 'thì thấy cầu dao đã sập'], t: 'Soi đèn điện thoại lên phía trên cửa ra vào thì tôi thấy cầu dao đã sập.' },
    ], [
      { m: '[前:まえ]に[大家:おおや]さんに/[教えて:おしえて:教える]{もらった:g261201021706}ことを[思い出して:おもいだして:思い出す]、/まず[使って:つかって:使う]いたものの[電源:でんげん]を[切りました:きりました:切る]。', c: ['Tôi nhớ lại điều chủ nhà', 'đã chỉ cho trước đây', 'và trước hết tắt nguồn những thứ đang dùng'], t: 'Tôi nhớ lại điều chủ nhà từng chỉ cho, và trước hết tắt nguồn những thứ đang dùng.' },
      { m: 'それから、/ブレーカーのスイッチを[上:うえ]に[上げました:あげました:上げる]。', c: ['Sau đó', 'tôi gạt công tắc cầu dao lên'], t: 'Sau đó tôi gạt công tắc cầu dao lên.' },
      { m: 'すぐに[電気:でんき]が[戻って:もどって:戻る]、/ほっとしました。', c: ['Điện có lại ngay', 'tôi thở phào'], t: 'Điện có lại ngay, tôi thở phào.' },
    ], [
      { m: '[大家:おおや]さんは「[一度:いちど]にたくさん[使う:つかう]と、/[落ちる:おちる]{ことがある:g261201005615}から[気をつけて:きをつけて:気をつける]ね」と[言って:いって:言う]いました。', c: ['Chủ nhà bảo: "Nếu dùng nhiều thứ cùng một lúc', 'thì có khi cầu dao sập đấy, nên cẩn thận nhé"'], t: 'Chủ nhà bảo: "Nếu dùng nhiều thứ cùng một lúc thì có khi cầu dao sẽ sập đấy, nên cẩn thận nhé."' },
      { m: 'それからは、/エアコンとドライヤーを[一緒:いっしょ]に[使わない:つかわない:使う]{ようにしています:g261201005601}。', c: ['Từ đó', 'tôi cố gắng không dùng điều hòa và máy sấy tóc cùng lúc'], t: 'Từ đó tôi cố gắng không dùng điều hòa và máy sấy tóc cùng lúc.' },
      { m: '[皆:みな]さんも/[気をつけ:きをつけ:気をつける]{たほうがいい:g261201011703}と[思います:おもいます:思う]。', c: ['Tôi nghĩ mọi người cũng', 'nên cẩn thận'], t: 'Tôi nghĩ mọi người cũng nên cẩn thận.' },
    ]],
  },
  vocab: {
    "急": ["きゅう", "CẤP", "đột ngột, gấp", [["急に雨が降ってきた。", "Trời đột nhiên đổ mưa."], ["急に呼ばれてびっくりした。", "Bị gọi đột ngột nên tôi giật mình."]]],
    "真っ暗": ["まっくら", "CHÂN ÁM", "tối om, tối như mực", [["停電で部屋が真っ暗になった。", "Mất điện nên phòng tối om."], ["真っ暗な道は怖い。", "Con đường tối om thật đáng sợ."]]],
    "玄関": ["げんかん", "HUYỀN QUAN", "cửa ra vào, tiền sảnh (chỗ cởi giày)", [["玄関で靴を脱いでください。", "Xin cởi giày ở lối vào."], ["玄関のチャイムが鳴った。", "Chuông cửa đã reo."]]],
    "上": ["うえ", "THƯỢNG", "trên, phía trên"],
    "電源": ["でんげん", "ĐIỆN NGUYÊN", "nguồn điện", [["使わないときは電源を切ってください。", "Khi không dùng hãy tắt nguồn."], ["電源が入らないんです。", "Máy không lên nguồn."]]],
    "電気": ["でんき", "ĐIỆN KHÍ", "điện, đèn điện"],
    "皆": ["みな", "GIAI", "mọi người, tất cả"],
  },
  grammar: {
    g261201053602: {"p": "〜と(…したら…だった)", "m": "khi làm… thì thấy/phát hiện…", "n": "Động từ thể từ điển + と; vế sau là điều phát hiện hoặc sự việc xảy ra, không dùng ý chí của người nói.", "ex": [["ドアを開けると、猫がいた。", "Mở cửa ra thì thấy có con mèo."], ["窓を見ると、雪が降っていた。", "Nhìn ra cửa sổ thì thấy tuyết đang rơi."]]},
  },
};
