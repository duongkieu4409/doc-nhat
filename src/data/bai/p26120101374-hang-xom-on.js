// N3 · Trung bình · Nhà ở
const K = 'từ thuần Nhật, không có Hán Việt';
export default {
  passage: {
    id: 'p26120101374', lv: 'N3', diff: 'Trung bình', title: '隣の部屋がうるさい', vt: 'Phòng bên cạnh ồn quá', genre: 'Nhà ở',
    paras: [[
      { m: '[最近:さいきん]、/[隣:となり]の[部屋:へや]から/[夜中:よなか]に[音:おと]が/[聞こえて:きこえて:聞こえる]くる。', c: ['Dạo này', 'từ phòng bên cạnh', 'nửa đêm cứ có tiếng động', 'vọng sang'], t: 'Dạo này nửa đêm cứ có tiếng động vọng sang từ phòng bên cạnh.' },
      { m: '[毎晩:まいばん]、/テレビの[音:おと]や[笑い声:わらいごえ]{ばかり:g261201011702}[聞こえて:きこえて:聞こえる]、/なかなか[眠れない:ねむれない:眠る]。', c: ['Đêm nào cũng', 'toàn nghe tiếng ti vi và tiếng cười', 'nên mãi không ngủ được'], t: 'Đêm nào cũng toàn nghe tiếng ti vi và tiếng cười nên mãi không ngủ được.' },
      { m: '[直接:ちょくせつ][文句:もんく]を[言い:いい:言う]に[行く:いく]のは、/[ちょっと:ちょっと][怖い:こわい]。', c: ['Đích thân sang phàn nàn thì', 'hơi đáng sợ'], t: 'Đích thân sang phàn nàn thì hơi đáng sợ.' },
    ], [
      { m: 'それで、/[管理会社:かんりがいしゃ]に[電話:でんわ]して、/[相談:そうだん]して{みた:g261201005614}。', c: ['Vì thế', 'tôi gọi điện cho công ty quản lý', 'và thử nhờ họ tư vấn'], t: 'Vì thế tôi gọi điện cho công ty quản lý và thử nhờ họ tư vấn.' },
      { m: '[担当:たんとう]の[人:ひと]は/「[注意:ちゅうい]の[紙:かみ]を[入れて:いれて:入れる]{おきます:g261201005611}」と/[言って:いって:言う]{くれた:g261201005612}。', c: ['Người phụ trách', '"Chúng tôi sẽ bỏ sẵn giấy nhắc nhở vào hòm thư nhà bên"', 'đã nói với tôi như vậy'], t: 'Người phụ trách nói với tôi: "Chúng tôi sẽ bỏ sẵn giấy nhắc nhở vào hòm thư nhà bên."' },
    ], [
      { m: 'その[夜:よる]から、/[音:おと]は/[だいぶ:だいぶ][静か:しずか]になった。', c: ['Từ đêm hôm đó', 'tiếng động', 'đã yên tĩnh hơn nhiều'], t: 'Từ đêm hôm đó, tiếng động đã yên tĩnh hơn nhiều.' },
      { m: '[注意:ちゅうい]の[紙:かみ]が/[効いた:きいた:効く]{かもしれない:g261201013708}。', c: ['Tờ giấy nhắc nhở', 'có lẽ đã có tác dụng'], t: 'Có lẽ tờ giấy nhắc nhở đã có tác dụng.' },
      { m: 'これで/[ぐっすり:ぐっすり][眠れる:ねむれる:眠る]{はずだ:g261201005603}。', c: ['Thế này thì', 'hẳn là sẽ ngủ ngon giấc được rồi'], t: 'Thế này thì hẳn là sẽ ngủ ngon giấc được rồi.' },
      { m: '[もし:もし]また[うるさかったら:うるさかったら:うるさい]、/[今度:こんど]は[大家:おおや]さんにも/[話して:はなして:話す]{みよう:g261201005614}。', c: ['Nếu lại', 'ồn ào nữa thì', 'lần tới tôi sẽ thử nói cả với chủ nhà'], t: 'Nếu lại ồn ào nữa thì lần tới tôi sẽ thử nói cả với chủ nhà.' },
    ]],
  },
  vocab: {
    '夜中': ['よなか', 'DẠ TRUNG', 'nửa đêm, đêm khuya', [['夜中に目が覚めた。', 'Nửa đêm tôi tỉnh giấc.'], ['夜中にお腹が空いて、ラーメンを食べた。', 'Nửa đêm đói bụng nên tôi ăn mì.']]],
    '聞こえる': ['きこえる', 'VĂN', 'nghe thấy, vọng tới', [['外から子どもの声が聞こえる。', 'Từ ngoài vọng vào tiếng trẻ con.'], ['すみません、よく聞こえません。', 'Xin lỗi, tôi nghe không rõ.']]],
    '毎晩': ['まいばん', 'MỖI VÃN', 'mỗi tối, đêm nào cũng', [['毎晩、十二時ごろに寝る。', 'Tối nào tôi cũng ngủ khoảng mười hai giờ.'], ['毎晩電話してくる。', 'Tối nào nó cũng gọi điện.']]],
    '笑い声': ['わらいごえ', 'TIẾU THANH', 'tiếng cười', [['隣の部屋から笑い声が聞こえる。', 'Từ phòng bên vọng sang tiếng cười.'], ['楽しそうな笑い声がした。', 'Có tiếng cười nghe vui vẻ.']]],
    '眠る': ['ねむる', 'MIÊN', 'ngủ', [['昨夜はよく眠れなかった。', 'Đêm qua tôi ngủ không ngon.'], ['赤ちゃんが眠っている。', 'Em bé đang ngủ.']]],
    '直接': ['ちょくせつ', 'TRỰC TIẾP', 'trực tiếp', [['直接会って話したい。', 'Tôi muốn gặp trực tiếp để nói.'], ['直接言うのは気まずい。', 'Nói thẳng thì ngại lắm.']]],
    '文句': ['もんく', 'VĂN CÚ', 'lời phàn nàn, than phiền', [['店に文句を言った。', 'Tôi đã phàn nàn với cửa hàng.'], ['文句ばかり言わないで。', 'Đừng có suốt ngày phàn nàn.']]],
    'ちょっと': ['ちょっと', K, 'một chút, hơi', [['ちょっと待ってください。', 'Xin chờ một chút.'], ['この部屋はちょっと狭い。', 'Phòng này hơi chật.']]],
    '怖い': ['こわい', 'BỐ', 'đáng sợ, sợ', [['夜の道は怖い。', 'Đường ban đêm đáng sợ.'], ['怖い顔で見られた。', 'Tôi bị nhìn bằng vẻ mặt đáng sợ.']]],
    '注意': ['ちゅうい', 'CHÚ Ý', 'chú ý; nhắc nhở', [['足元に注意してください。', 'Xin chú ý bước chân.'], ['うるさいと注意された。', 'Tôi bị nhắc là ồn quá.']]],
    '紙': ['かみ', 'CHỈ', 'giấy; tờ giấy', [['紙に名前を書いてください。', 'Hãy viết tên vào tờ giấy.'], ['ドアに紙が貼ってあった。', 'Có tờ giấy dán trên cửa.']]],
    'だいぶ': ['だいぶ', K, 'khá nhiều, đã khá hơn nhiều', [['風邪はだいぶよくなった。', 'Cảm đã đỡ nhiều rồi.'], ['だいぶ日本語に慣れた。', 'Tôi đã khá quen với tiếng Nhật.']]],
    '効く': ['きく', 'HIỆU', 'có tác dụng, hiệu nghiệm', [['この薬はよく効く。', 'Thuốc này rất hiệu nghiệm.'], ['エアコンが効きすぎて寒い。', 'Điều hòa chạy mạnh quá nên lạnh.']]],
    'ぐっすり': ['ぐっすり', K, 'ngủ say, ngủ ngon giấc', [['昨夜はぐっすり眠れた。', 'Đêm qua tôi ngủ rất ngon.'], ['子どもはぐっすり寝ている。', 'Đứa bé đang ngủ say.']]],
    'もし': ['もし', K, 'nếu, giả sử', [['もし雨が降ったら、行かない。', 'Nếu trời mưa thì tôi không đi.'], ['もし分からなかったら、聞いてね。', 'Nếu không hiểu thì hỏi nhé.']]],
    'うるさい': ['うるさい', K, 'ồn ào, phiền', [['隣の音がうるさい。', 'Tiếng ồn nhà bên cạnh ồn quá.'], ['うるさくて眠れない。', 'Ồn quá không ngủ được.']]],
    '今度': ['こんど', 'KIM ĐỘ', 'lần tới, lần này', [['今度、一緒にご飯を食べよう。', 'Lần tới cùng đi ăn nhé.'], ['今度の日曜日は休みだ。', 'Chủ nhật tới tôi được nghỉ.']]],
  },
  grammar: {
    g261201013708: { p: '〜かもしれない', m: 'có lẽ…, biết đâu…', n: 'Phỏng đoán không chắc chắn. Khi nói chuyện thân mật hay rút gọn thành 〜かも.', ex: [['明日は雨が降るかもしれない。', 'Mai có thể trời mưa.'], ['あの人は先生かもしれない。', 'Người đó có thể là thầy giáo.']] },
  },
};
