// N4 · Trung bình · Thuế
const K = 'từ thuần Nhật, không có Hán Việt';
export default {
  passage: {
    id: 'p26120102374', lv: 'N4', diff: 'Trung bình', title: '源泉徴収票をもらう', vt: 'Xin giấy khấu trừ thuế', genre: 'Thuế',
    paras: [[
      { m: '[今月:こんげつ]、アルバイトを[辞めた:やめた:辞める]ので、/[会社:かいしゃ]に[源泉徴収票:げんせんちょうしゅうひょう]を[もらい:もらい:もらう]に[行った:いった:行く]。', c: ['Tháng này tôi nghỉ việc làm thêm nên', 'đã đến công ty để xin giấy khấu trừ thuế'], t: 'Tháng này tôi nghỉ việc làm thêm nên đã đến công ty xin giấy khấu trừ thuế.' },
      { m: '[友達:ともだち]に「[年末:ねんまつ]に、/[税金:ぜいきん]の[手続き:てつづき]で[必要:ひつよう]になる{ことがある:g261201005615}よ」と[教えて:おしえて:教える]{もらった:g261201021706}。', c: ['Bạn tôi bảo cho tôi biết rằng "Cuối năm', 'có khi giấy này cần cho thủ tục thuế đấy"'], t: 'Bạn tôi cho biết cuối năm có khi giấy này cần cho thủ tục thuế.' },
      { m: '[経理:けいり]の[人:ひと]に「[源泉徴収票:げんせんちょうしゅうひょう]をください」と[言う:いう]と、/「[来月:らいげつ][郵便:ゆうびん]で[送りますね:おくりますね:送る]」と[言われた:いわれた:言う]。', c: ['Tôi nói với người ở phòng kế toán "Cho tôi giấy khấu trừ thuế", thì', 'được trả lời "Tháng sau chúng tôi sẽ gửi qua bưu điện nhé"'], t: 'Tôi nói với người ở phòng kế toán: "Cho tôi giấy khấu trừ thuế", thì được trả lời: "Tháng sau chúng tôi sẽ gửi qua bưu điện nhé".' },
    ], [
      { m: 'でも、[来月:らいげつ]は[国:くに]に[帰る:かえる]ので、/[今:いま]の[住所:じゅうしょ]に[届いて:とどいて:届く]も[受け取れない:うけとれない:受け取る]。', c: ['Nhưng tháng sau tôi về nước nên', 'dù gửi đến địa chỉ hiện tại tôi cũng không nhận được'], t: 'Nhưng tháng sau tôi về nước nên dù gửi đến địa chỉ hiện tại tôi cũng không nhận được.' },
      { m: 'それで、/[国:くに]の[住所:じゅうしょ]を[書いて:かいて:書く]、/そちらに[送って:おくって:送る]{ほしい:g261201021708}と[お願い:おねがい]した。', c: ['Vì vậy', 'tôi viết địa chỉ ở quê', 'và nhờ họ gửi về đó'], t: 'Vì vậy tôi viết địa chỉ ở quê và nhờ họ gửi về đó.' },
      { m: '[経理:けいり]の[人:ひと]は「[分かりました:わかりました:分かる]。/[年末:ねんまつ]までには[送れる:おくれる:送る]{と思います:とおもいます:g261201005607}」と[言って:いって:言う]くれた。', c: ['Người kế toán nói "Tôi hiểu rồi.', 'Tôi nghĩ sẽ gửi được trước cuối năm"'], t: 'Người kế toán nói: "Tôi hiểu rồi. Tôi nghĩ sẽ gửi được trước cuối năm."' },
    ], [
      { m: 'この[紙:かみ]は[大切:たいせつ]なので、/なくさない{ように:g261201013703}、/ファイルに[入れて:いれて:入れる]おこうと[思う:おもう]。', c: ['Tờ giấy này quan trọng nên', 'để không bị mất', 'tôi định cho sẵn vào cặp hồ sơ'], t: 'Tờ giấy này quan trọng nên tôi định cho sẵn vào cặp hồ sơ để không bị mất.' },
      { m: '[来年:らいねん]の[春:はる]、/また[日本:にほん]で[働き:はたらき:働く]たいから、/[税金:ぜいきん]のこともちゃんと[勉強:べんきょう]しようと[思う:おもう]。', c: ['Mùa xuân năm sau', 'vì tôi muốn lại làm việc ở Nhật', 'nên tôi định học cho đàng hoàng cả chuyện thuế'], t: 'Mùa xuân năm sau tôi muốn lại làm việc ở Nhật, nên tôi định học cho đàng hoàng cả chuyện thuế.' },
      { m: '[日本:にほん]で[働く:はたらく]なら、/[知って:しって:知る]おいた{ほうがいい:g261201011703}と[思う:おもう]。', c: ['Nếu làm việc ở Nhật', 'tôi nghĩ nên biết sẵn thì hơn'], t: 'Nếu làm việc ở Nhật, tôi nghĩ nên biết sẵn thì hơn.' },
    ]],
  },
  vocab: {
    'もらう': ['もらう', K, 'nhận'],
    '年末': ['ねんまつ', 'NIÊN MẠT', 'cuối năm', [['年末は仕事が忙しい。', 'Cuối năm công việc bận.'], ['年末までに手続きを済ませたい。', 'Tôi muốn làm xong thủ tục trước cuối năm.']]],
    '経理': ['けいり', 'KINH LÝ', 'kế toán', [['経理の人に領収書を渡した。', 'Tôi đưa hóa đơn cho người bên kế toán.'], ['経理の仕事は細かいことが多い。', 'Công việc kế toán có nhiều chi tiết nhỏ.']]],
    '郵便': ['ゆうびん', 'BƯU TIỆN', 'bưu điện, thư', [['郵便で書類を送った。', 'Tôi gửi giấy tờ qua bưu điện.'], ['郵便が届いていないか見てくる。', 'Tôi đi xem có thư gửi đến chưa.']]],
    '送る': ['おくる', 'TỐNG', 'gửi'],
    '国': ['くに', 'QUỐC', 'đất nước, quê nhà'],
    'お願い': ['おねがい', 'NGUYỆN', 'lời nhờ, xin nhờ', [['お願いがあるんですが。', 'Tôi có chuyện muốn nhờ.'], ['先生に手伝いをお願いした。', 'Tôi nhờ thầy giúp đỡ.']]],
    '春': ['はる', 'XUÂN', 'mùa xuân'],
    '勉強': ['べんきょう', 'MIỄN CƯỜNG', 'học'],
  },
  grammar: {},
};
