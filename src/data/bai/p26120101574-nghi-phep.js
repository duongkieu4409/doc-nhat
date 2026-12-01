// N3 · Dễ · Công việc (nghỉ phép có lương)
const K = 'từ thuần Nhật, không có Hán Việt';
export default {
  passage: {
    id: 'p26120101574', lv: 'N3', diff: 'Dễ', title: '有給休暇を取る', vt: 'Xin nghỉ phép có lương', genre: 'Công việc',
    paras: [[
      { m: '[入社:にゅうしゃ]して[半年:はんとし]、/[有給休暇:ゆうきゅうきゅうか]を[一度:いちど]も[取った:とった:取る]ことがなかった。', c: ['Vào công ty được nửa năm', 'mà tôi chưa lần nào xin nghỉ phép có lương'], t: 'Vào công ty được nửa năm mà tôi chưa lần nào xin nghỉ phép có lương.' },
      { m: '[周り:まわり]の[人:ひと]が/[誰も:だれも][休んで:やすんで:休む]いないので、/[言い出しにくかった:いいだしにくかった:言い出しにくい]のだ。', c: ['Xung quanh', 'chẳng ai nghỉ cả nên', 'tôi cứ ngại mở lời'], t: 'Xung quanh chẳng ai nghỉ cả nên tôi cứ ngại mở lời.' },
      { m: 'でも[先週:せんしゅう]、/[友達:ともだち]に「[有給:ゆうきゅう]は[労働者:ろうどうしゃ]の[権利:けんり]だよ」と[言われた:いわれた:言う]。', c: ['Nhưng tuần trước', 'bạn bảo tôi rằng "Nghỉ phép có lương là quyền lợi của người lao động đấy"'], t: 'Nhưng tuần trước, bạn bảo tôi rằng "Nghỉ phép có lương là quyền lợi của người lao động đấy".' },
    ], [
      { m: '[調べて:しらべて:調べる]みると、/[半年:はんとし][働けば:はたらけば:働く]/[10日:とおか]もらえる{はずだった:g34}。', c: ['Thử tìm hiểu thì', 'làm việc nửa năm', 'lẽ ra tôi đã được hưởng mười ngày'], t: 'Thử tìm hiểu thì thấy làm việc nửa năm là lẽ ra tôi đã được hưởng mười ngày phép.' },
      { m: '[勇気:ゆうき]を[出して:だして:出す]、/[課長:かちょう]に「[来月:らいげつ]、/[2日:ふつか][休み:やすみ:休む]たいんですが」と[相談:そうだん]した。', c: ['Lấy hết can đảm', 'tôi nói với trưởng phòng', '"Tháng sau em muốn nghỉ hai ngày được không ạ?"'], t: 'Lấy hết can đảm, tôi nói với trưởng phòng: "Tháng sau em muốn nghỉ hai ngày, được không ạ?"' },
      { m: '[課長:かちょう]は[意外:いがい]にも「いいよ、/もっと[早く:はやく][言え:いえ:言う]{ばよかった:g37}のに」と[笑った:わらった:笑う]。', c: ['Trưởng phòng bất ngờ cười, bảo "Được chứ', 'giá mà cậu nói sớm hơn thì tốt"'], t: 'Trưởng phòng bất ngờ cười, bảo: "Được chứ, giá mà cậu nói sớm hơn thì tốt."' },
    ], [
      { m: '[休み:やすみ:休む]の[日:ひ]は/ゆっくり[寝て:ねて:寝る]、/[溜まって:たまって:溜まる]いた[用事:ようじ]も[済ませた:すませた:済ませる]。', c: ['Ngày nghỉ', 'tôi ngủ thoải mái', 'và làm xong cả những việc vặt dồn lại'], t: 'Ngày nghỉ tôi ngủ thoải mái và làm xong cả những việc vặt dồn lại.' },
      { m: 'これからは、/[疲れる:つかれる][前:まえ]に/[休む:やすむ]{ようにしている:g261201005601}。', c: ['Từ giờ', 'trước khi mệt', 'tôi cố gắng nghỉ ngơi'], t: 'Từ giờ, trước khi mệt tôi cố gắng nghỉ ngơi.' },
      { m: '[働く:はたらく]だけじゃなくて、/[休む:やすむ]のも/[仕事:しごと]のうちだと[思う:おもう]。', c: ['Không chỉ làm việc', 'mà nghỉ ngơi', 'cũng là một phần của công việc, tôi nghĩ vậy'], t: 'Không chỉ làm việc, nghỉ ngơi cũng là một phần của công việc, tôi nghĩ vậy.' },
    ]],
  },
  vocab: {
    '入社': ['にゅうしゃ', 'NHẬP XÃ', 'vào công ty', [['4月に入社したばかりです。', 'Tôi mới vào công ty hồi tháng tư.'], ['入社して3年になる。', 'Tôi vào công ty được ba năm rồi.']]],
    '有給休暇': ['ゆうきゅうきゅうか', 'HỮU CẤP HƯU HÀ', 'nghỉ phép có lương', [['有給休暇を使って旅行に行く。', 'Tôi dùng phép có lương để đi du lịch.'], ['有給休暇は何日残っていますか。', 'Bạn còn mấy ngày phép có lương?']]],
    '周り': ['まわり', 'CHU', 'xung quanh, những người xung quanh', [['周りの人に迷惑をかけたくない。', 'Tôi không muốn làm phiền những người xung quanh.'], ['周りがうるさくて集中できない。', 'Xung quanh ồn quá nên không tập trung được.']]],
    '言い出しにくい': ['いいだしにくい', 'NGÔN XUẤT', 'khó mở lời', [['頼みごとは言い出しにくい。', 'Nhờ vả thì khó mở lời.'], ['お金の話は言い出しにくいよね。', 'Chuyện tiền bạc thì khó mở lời nhỉ.']]],
    '有給': ['ゆうきゅう', 'HỮU CẤP', 'có lương, phép có lương (nói tắt)', [['明日は有給を取った。', 'Ngày mai tôi xin nghỉ phép.'], ['有給を使い切ってしまった。', 'Tôi đã dùng hết phép rồi.']]],
    '労働者': ['ろうどうしゃ', 'LAO ĐỘNG GIẢ', 'người lao động', [['労働者には休む権利がある。', 'Người lao động có quyền được nghỉ.'], ['外国人労働者が増えている。', 'Số lao động nước ngoài đang tăng.']]],
    '権利': ['けんり', 'QUYỀN LỢI', 'quyền lợi', [['休む権利は誰にでもある。', 'Ai cũng có quyền được nghỉ.'], ['権利ばかり主張してはいけない。', 'Đừng chỉ đòi quyền lợi.']]],
    '10日': ['とおか', 'THẬP NHẬT', 'mười ngày, ngày mùng mười', [['有給が10日ある。', 'Tôi có mười ngày phép có lương.'], ['10日までに出してください。', 'Xin nộp trước ngày mùng mười.']]],
    '勇気': ['ゆうき', 'DŨNG KHÍ', 'dũng khí, can đảm', [['勇気を出して聞いてみた。', 'Tôi lấy hết can đảm hỏi thử.'], ['断る勇気も必要だ。', 'Cũng cần có can đảm để từ chối.']]],
    '2日': ['ふつか', 'NHỊ NHẬT', 'hai ngày, ngày mùng hai', [['二日休みをもらった。', 'Tôi được nghỉ hai ngày.'], ['2日前から熱がある。', 'Tôi bị sốt từ hai ngày trước.']]],
    '意外': ['いがい', 'Ý NGOẠI', 'bất ngờ, ngoài dự đoán', [['結果は意外だった。', 'Kết quả nằm ngoài dự đoán.'], ['意外に簡単だった。', 'Bất ngờ là khá dễ.']]],
    '用事': ['ようじ', 'DỤNG SỰ', 'việc cần làm, việc riêng', [['明日は用事があって行けない。', 'Mai tôi có việc nên không đi được.'], ['用事を済ませてから帰る。', 'Tôi làm xong việc rồi mới về.']]],
    '済ませる': ['すませる', 'TẾ', 'làm xong, giải quyết xong', [['銀行の用事を済ませた。', 'Tôi giải quyết xong việc ở ngân hàng.'], ['食事を済ませてから来てください。', 'Xin hãy ăn xong rồi hãy đến.']]],
    '疲れる': ['つかれる', 'BÌ', 'mệt', [['今日は疲れた。', 'Hôm nay mệt quá.'], ['疲れているときは早く寝る。', 'Lúc mệt thì tôi đi ngủ sớm.']]],
  },
  grammar: {},
};
