// N3 · Trung bình · Gọi điện (ngân hàng, chuyển khoản nhầm)
const K = 'từ thuần Nhật, không có Hán Việt';
export default {
  passage: {
    id: 'p26120706073', lv: 'N3', diff: 'Trung bình', title: '振り込み先を間違えた', vt: 'Chuyển khoản nhầm người nhận', genre: 'Gọi điện',
    paras: [[
      { m: '[私:わたし]：「[お忙しい:おいそがしい:忙しい]ところすみませんが、/[振り込み:ふりこみ]の[相手:あいて]を/[間違えて:まちがえて:間違える]{しまった:g261201005606}んです。」', c: ['Xin lỗi đã làm phiền lúc anh bận, nhưng', 'tôi chuyển tiền cho người nhận', 'bị nhầm mất rồi'], t: 'Tôi: "Xin lỗi đã làm phiền lúc anh đang bận, nhưng tôi lỡ chuyển khoản nhầm người nhận."' },
      { m: '[行員:こういん]：「[承知:しょうち]いたしました。/[振り込んだ:ふりこんだ:振り込む][日:ひ]と、/[金額:きんがく]を[教えて:おしえて:教える]いただけますか。」', c: ['Tôi đã rõ', 'ngày chuyển tiền và', 'số tiền, anh vui lòng cho biết được không?'], t: 'Nhân viên ngân hàng: "Tôi đã rõ. Anh vui lòng cho biết ngày chuyển và số tiền được không ạ?"' },
      { m: '[私:わたし]：「[今日:きょう]の[午前:ごぜん][10時:じゅうじ]ごろに、/[5万円:ごまんえん]を[振り込み:ふりこみ:振り込む]ました。」', c: ['Khoảng 10 giờ sáng nay', 'tôi đã chuyển 50.000 yên'], t: 'Tôi: "Khoảng 10 giờ sáng nay, tôi đã chuyển 50.000 yên."' },
      { m: '[行員:こういん]：「[間違えた:まちがえた:間違える][相手:あいて]の[名前:なまえ]は、/[分かり:わかり:分かる]ますか？」', c: ['Tên của người bị chuyển nhầm', 'anh có biết không ạ?'], t: 'Nhân viên ngân hàng: "Anh có biết tên người đã bị chuyển nhầm không ạ?"' },
    ], [
      { m: '[私:わたし]：「[口座番号:こうざばんごう]を[一桁:ひとけた][打ち間違えた:うちまちがえた:打ち間違える]{ようで:g261201082603}、/[知らない:しらない:知る][人:ひと]の[口座:こうざ]に[入って:はいって:入る]しまいました。」', c: ['Có vẻ tôi đã gõ nhầm một chữ số của số tài khoản', 'nên tiền đã vào tài khoản của người lạ'], t: 'Tôi: "Có vẻ tôi đã gõ nhầm một chữ số của số tài khoản, nên tiền đã vào tài khoản của một người lạ."' },
      { m: '[行員:こういん]：「まず、/[組戻し:くみもどし]という[手続き:てつづき]で、/[相手:あいて]の[銀行:ぎんこう]に[連絡:れんらく]します。」', c: ['Trước hết', 'bằng thủ tục gọi là "kumimodoshi" (hủy lệnh chuyển tiền)', 'chúng tôi sẽ liên lạc với ngân hàng của người nhận'], t: 'Nhân viên ngân hàng: "Trước hết, chúng tôi sẽ liên lạc với ngân hàng của người nhận bằng thủ tục gọi là kumimodoshi, tức là hủy lệnh chuyển tiền."' },
      { m: '[行員:こういん]：「ただ、/[相手:あいて]の[方:かた]が[同意:どうい]してくれないと、/[お金:おかね]は[戻りません:もどりません:戻る]。」', c: ['Có điều', 'nếu người nhận không đồng ý', 'thì tiền sẽ không quay lại được'], t: 'Nhân viên ngân hàng: "Có điều, nếu người nhận không đồng ý thì tiền sẽ không quay lại được."' },
    ], [
      { m: '[私:わたし]：「もし[戻らなかった:もどらなかった:戻る][場合:ばあい]は、/どうしたらいいですか？」', c: ['Nếu tiền không quay lại', 'thì tôi nên làm thế nào?'], t: 'Tôi: "Nếu tiền không quay lại thì tôi nên làm thế nào?"' },
      { m: '[行員:こういん]：「それでもダメな[場合:ばあい]は、/[弁護士:べんごし]に[相談:そうだん]することになりますので、/まず[手続き:てつづき]を[急ぎましょう:いそぎましょう:急ぐ]。」', c: ['Nếu vậy mà vẫn không được', 'thì sẽ phải trao đổi với luật sư, nên', 'trước hết hãy làm thủ tục sớm'], t: 'Nhân viên ngân hàng: "Nếu vậy mà vẫn không được thì sẽ phải trao đổi với luật sư, nên trước hết ta hãy làm thủ tục thật sớm."' },
      { m: '[私:わたし]：「[分かりました:わかりました:分かる]。/[書類:しょるい]を[書き:かき:書く]ますので、/よろしくお[願いします:ねがいします:お願いする]。」', c: ['Tôi hiểu rồi', 'tôi sẽ điền giấy tờ nên', 'mong anh giúp đỡ'], t: 'Tôi: "Tôi hiểu rồi. Tôi sẽ điền giấy tờ, mong anh giúp đỡ."' },
    ]],
  },
  vocab: {
    '一桁': ['ひとけた', 'NHẤT HẠNG', 'một chữ số', [['一桁違うだけで別の人になる。', 'Chỉ sai một chữ số là thành người khác.'], ['点数が一桁だった。', 'Điểm chỉ có một chữ số.']]],
    '打ち間違える': ['うちまちがえる', 'ĐẢ GIAN VI', 'gõ nhầm, bấm nhầm', [['暗証番号を打ち間違えた。', 'Tôi bấm nhầm mã PIN.'], ['メールの宛先を打ち間違えた。', 'Tôi gõ nhầm địa chỉ nhận email.']]],
    '組戻し': ['くみもどし', 'TỔ LỆ', 'thủ tục hủy lệnh chuyển tiền (nhờ ngân hàng đòi lại tiền chuyển nhầm)', [['組戻しは手数料がかかる。', 'Thủ tục kumimodoshi có mất phí.'], ['組戻しの依頼書を書いた。', 'Tôi đã viết đơn yêu cầu hủy lệnh chuyển tiền.']]],
  },
  grammar: {},
};
