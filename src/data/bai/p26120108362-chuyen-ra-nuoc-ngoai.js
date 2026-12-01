// N2 · Trung bình · Thủ tục
const K = 'từ thuần Nhật, không có Hán Việt';
export default {
  passage: {
    id: 'p26120108362', lv: 'N2', diff: 'Trung bình', title: '帰国前の転出届', vt: 'Khai chuyển đi trước khi về nước', genre: 'Thủ tục',
    paras: [[
      { m: '[来月:らいげつ][末:まつ]で[会社:かいしゃ]を[辞めて:やめて:辞める]、/[国:くに]へ[帰る:かえる]{ことになった:g8}。', c: ['Cuối tháng sau tôi sẽ nghỉ việc', 'và quyết định về nước'], t: 'Cuối tháng sau tôi nghỉ việc và sẽ về nước.' },
      { m: '[帰国:きこく]する[前:まえ]に/[区役所:くやくしょ]で[転出届:てんしゅつとどけ]を[出して:だして:出す]おか{ないといけない:g261201013701}と[聞いて:きいて:聞く]、/[有休:ゆうきゅう]を[取って:とって:取る][窓口:まどぐち]へ[行った:いった:行く]。', c: ['Nghe nói trước khi về nước', 'phải nộp giấy khai chuyển đi ở phòng hành chính quận', 'nên tôi xin nghỉ phép có lương rồi ra quầy'], t: 'Nghe nói trước khi về nước phải nộp giấy khai chuyển đi ở phòng hành chính quận, nên tôi xin nghỉ phép có lương rồi ra quầy.' },
      { m: '[在留:ざいりゅう]カードを[見せる:みせる]と、/[職員:しょくいん]は[2週間前:にしゅうかんまえ]から[出せる:だせる:出す]と[教えて:おしえて:教える]{くれた:g261201005612}。', c: ['Khi tôi đưa thẻ lưu trú ra', 'nhân viên cho biết có thể nộp từ hai tuần trước ngày đi'], t: 'Khi tôi đưa thẻ lưu trú ra, nhân viên cho biết có thể nộp từ hai tuần trước ngày đi.' },
    ], [
      { m: '[国民健康保険:こくみんけんこうほけん]は[同じ:おなじ][窓口:まどぐち]で[脱退:だったい]の[手続き:てつづき]もできるので、/[保険証:ほけんしょう]を[返す:かえす]だけで[済んだ:すんだ:済む]。', c: ['Bảo hiểm y tế quốc dân cũng làm thủ tục rút ở cùng quầy', 'nên chỉ cần trả lại thẻ bảo hiểm là xong'], t: 'Bảo hiểm y tế quốc dân cũng làm thủ tục rút ở cùng quầy, nên chỉ cần trả lại thẻ bảo hiểm là xong.' },
      { m: '[国民年金:こくみんねんきん]を[払って:はらって:払う]いた[人:ひと]は、/[帰国:きこく]した[後:あと]に/[脱退一時金:だったいいちじきん]を[請求:せいきゅう]できると[教わった:おそわった:教わる]。', c: ['Người đã đóng lương hưu quốc dân', 'sau khi về nước', 'có thể yêu cầu nhận tiền rút một lần, tôi được hướng dẫn như vậy'], t: 'Người đã đóng lương hưu quốc dân, sau khi về nước có thể yêu cầu nhận tiền rút một lần, tôi được hướng dẫn như vậy.' },
      { m: 'ただし、/[請求:せいきゅう]できるのは[日本:にほん]を[出て:でて:出る]から[2年:にねん][以内:いない]だけなので、/[忘れない:わすれない:忘れる]{ように:g261201013703}メモしておいた。', c: ['Có điều', 'chỉ được yêu cầu trong vòng hai năm sau khi rời Nhật', 'nên tôi ghi chú lại để khỏi quên'], t: 'Có điều chỉ được yêu cầu trong vòng hai năm sau khi rời Nhật, nên tôi ghi chú lại để khỏi quên.' },
    ], [
      { m: '[住民税:じゅうみんぜい]は[1月:いちがつ][1日:ついたち]に[日本:にほん]に[住んで:すんで:住む]いた[人:ひと]にかかるので、/[出国:しゅっこく]する[前:まえ]に[残り:のこり]を[まとめて:まとめて:まとめる][払う:はらう]か、/[納税管理人:のうぜいかんりにん]を[決める:きめる][必要:ひつよう]がある。', c: ['Thuế cư trú tính cho người đang sống ở Nhật vào ngày 1 tháng 1', 'nên trước khi xuất cảnh tôi phải đóng gộp phần còn lại', 'hoặc chỉ định người quản lý nộp thuế'], t: 'Thuế cư trú tính cho người đang sống ở Nhật vào ngày 1 tháng 1, nên trước khi xuất cảnh tôi phải đóng gộp phần còn lại hoặc chỉ định người quản lý nộp thuế.' },
      { m: '[知らずに:しらずに:知る][帰って:かえって:帰る]いたら、/あとで[困る:こまる]{ところだった:g24}。', c: ['Nếu cứ không biết mà về nước', 'thì sau này suýt nữa đã rắc rối'], t: 'Nếu cứ không biết mà về nước thì sau này suýt nữa đã rắc rối.' },
      { m: '[手続き:てつづき]が[全部:ぜんぶ][終わった:おわった:終わる]ときには、/もう[夕方:ゆうがた]になっていた。', c: ['Đến khi làm xong hết thủ tục', 'thì trời đã chiều tối'], t: 'Đến khi làm xong hết thủ tục thì trời đã chiều tối.' },
      { m: '[帰り:かえり]に[友達:ともだち]に[電話:でんわ]して、/「[今度:こんど][送別会:そうべつかい]をやろう」と[誘われた:さそわれた:誘う]。', c: ['Trên đường về tôi gọi cho bạn', 'và được rủ "lần tới làm tiệc chia tay nhé"'], t: 'Trên đường về tôi gọi cho bạn và được rủ: "Lần tới làm tiệc chia tay nhé."' },
    ]],
  },
  vocab: {
    '有休': ['ゆうきゅう', 'HỮU HƯU', 'nghỉ phép có lương (nói tắt)', [['来週、有休を取って旅行に行く。', 'Tuần sau tôi xin nghỉ phép đi du lịch.'], ['有休が全然使えない会社は困る。', 'Công ty không cho dùng phép năm thì phiền lắm.']]],
    '末': ['まつ', 'MẠT', 'cuối (tháng, năm)', [['今月末までに申し込んでください。', 'Xin hãy đăng ký trước cuối tháng này.'], ['年末は忙しくて休めない。', 'Cuối năm bận quá không nghỉ được.']]],
    '脱退': ['だったい', 'THOÁT THOÁI', 'rút khỏi, ngừng tham gia', [['サークルを脱退することにした。', 'Tôi quyết định rút khỏi câu lạc bộ.'], ['保険の脱退の手続きをする。', 'Làm thủ tục rút khỏi bảo hiểm.']]],
    '送別会': ['そうべつかい', 'TỐNG BIỆT HỘI', 'tiệc chia tay', [['金曜日に田中さんの送別会がある。', 'Thứ sáu có tiệc chia tay anh Tanaka.'], ['送別会で花束をもらった。', 'Tôi được tặng hoa trong tiệc chia tay.']]],
  },
  grammar: {},
};
