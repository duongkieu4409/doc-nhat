// N3 · Trung bình · Công việc
const K = 'từ thuần Nhật, không có Hán Việt';
export default {
  passage: {
    id: 'p26120106073', lv: 'N3', diff: 'Trung bình', title: 'シフトを変えてもらう', vt: 'Nhờ đổi ca làm', genre: 'Công việc',
    paras: [[
      { m: '[私:わたし]は[週:しゅう]に[3日:みっか]、/[駅前:えきまえ]のコンビニでアルバイトをしている。', c: ['Mỗi tuần ba ngày', 'tôi làm thêm ở cửa hàng tiện lợi trước ga'], t: 'Mỗi tuần ba ngày, tôi làm thêm ở cửa hàng tiện lợi trước ga.' },
      { m: '[来週:らいしゅう]の[木曜日:もくようび]は[学校:がっこう]で[試験:しけん]があるので、/シフトを[変えて:かえて:変える]{ほしい:g261201021708}と[思って:おもって:思う]いた。', c: ['Thứ năm tuần sau ở trường có kỳ thi nên', 'tôi đã nghĩ muốn đổi ca làm'], t: 'Thứ năm tuần sau ở trường có kỳ thi nên tôi đã nghĩ là muốn đổi ca làm.' },
      { m: 'でも[人:ひと]が[足りない:たりない:足りる]ときに[休み:やすみ]を[頼む:たのむ]のは、/ちょっと[言いにくい:いいにくい]。', c: ['Nhưng xin nghỉ vào lúc đang thiếu người', 'thì hơi khó mở lời'], t: 'Nhưng xin nghỉ vào lúc đang thiếu người thì hơi khó mở lời.' },
    ], [
      { m: '[思い切って:おもいきって]、/[店長:てんちょう]に[電話:でんわ]で[相談:そうだん]した。', c: ['Tôi liều', 'gọi điện xin ý kiến quản lý'], t: 'Tôi liều gọi điện xin ý kiến quản lý.' },
      { m: '「[来週:らいしゅう]の[木曜:もくよう]なんですが、/[試験:しけん]があるので[休ませて:やすませて:休む]{いただけませんか:g261201045602}」と[言った:いった:言う]。', c: ['Tôi nói: "Về thứ năm tuần sau', 'vì có kỳ thi nên anh cho em nghỉ được không ạ?"'], t: 'Tôi nói: "Về thứ năm tuần sau, vì có kỳ thi nên anh cho em nghỉ được không ạ?"' },
      { m: '[店長:てんちょう]は「[試験:しけん]なら[仕方:しかた]ないね。/[代わり:かわり]に[金曜日:きんようび]に[出て:でて:出る]{もらえる:g261201021706}？」と[聞いた:きいた:聞く]。', c: ['Quản lý nói: "Thi thì đành chịu rồi.', 'Thay vào đó, thứ sáu em đi làm được không?"'], t: 'Quản lý hỏi: "Thi thì đành chịu rồi. Thay vào đó, thứ sáu em đi làm giúp anh được không?"' },
      { m: '[金曜日:きんようび]は[空いて:あいて:空く]いたので、/[喜んで:よろこんで:喜ぶ][引き受けた:ひきうけた:引き受ける]。', c: ['Thứ sáu em đang rảnh nên', 'tôi vui vẻ nhận lời'], t: 'Thứ sáu tôi đang rảnh nên vui vẻ nhận lời.' },
    ], [
      { m: '[電話:でんわ]を[切る:きる]{前に:まえに:g261201052607}、/「ご[迷惑:めいわく]をおかけして[すみません:すみません]」と[謝った:あやまった:謝る]。', c: ['Trước khi cúp máy', 'tôi xin lỗi vì đã làm phiền anh'], t: 'Trước khi cúp máy, tôi xin lỗi vì đã làm phiền anh.' },
      { m: '[休み:やすみ]を[頼む:たのむ]ときは、/できるだけ[早め:はやめ]に[伝える:つたえる]{ようにしている:g261201005601}。', c: ['Mỗi khi xin nghỉ', 'tôi cố gắng báo sớm hết mức có thể'], t: 'Mỗi khi xin nghỉ, tôi cố gắng báo sớm hết mức có thể.' },
      { m: 'おかげで[店長:てんちょう]との[関係:かんけい]も[悪く:わるく:悪い]ならない。', c: ['Nhờ thế quan hệ với quản lý cũng không trở nên xấu đi'], t: 'Nhờ thế mà quan hệ với quản lý cũng không trở nên xấu đi.' },
    ]],
  },
  vocab: {
    '木曜': ['もくよう', 'MỘC DIỆU', 'thứ năm'],
    '試験': ['しけん', 'THÍ NGHIỆM', 'kỳ thi', [['来週は日本語の試験がある。', 'Tuần sau có kỳ thi tiếng Nhật.'], ['試験の前の日は早く寝る。', 'Hôm trước kỳ thi tôi đi ngủ sớm.']]],
    '言いにくい': ['いいにくい', 'NGÔN', 'khó nói, khó mở lời', [['お金の話は言いにくい。', 'Chuyện tiền bạc thì khó mở lời.'], ['言いにくいんですが、少し声が大きいです。', 'Hơi khó nói, nhưng giọng anh hơi to.']]],
    '引き受ける': ['ひきうける', 'DẪN THỤ', 'nhận lời, đảm nhận', [['頼まれた仕事を引き受けた。', 'Tôi nhận lời công việc được nhờ.'], ['幹事を引き受けることにした。', 'Tôi quyết định nhận làm người tổ chức.']]],
    '謝る': ['あやまる', 'TẠ', 'xin lỗi', [['遅れたことを謝った。', 'Tôi xin lỗi vì đến muộn.'], ['すぐに謝ったほうがいい。', 'Nên xin lỗi ngay thì hơn.']]],
    'すみません': ['すみません', K, 'xin lỗi; cảm ơn (cách nói lịch sự)', [['遅れてすみません。', 'Xin lỗi vì tôi đến muộn.'], ['すみません、駅はどこですか。', 'Xin lỗi, nhà ga ở đâu ạ?']]],
  },
  grammar: {},
};
