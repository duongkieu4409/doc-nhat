// N4 · Trung bình · Ngân hàng
const K = 'từ thuần Nhật, không có Hán Việt';
export default {
  passage: {
    id: 'p26120107364', lv: 'N4', diff: 'Trung bình', title: '窓口で振り込み', vt: 'Chuyển tiền ở quầy ngân hàng', genre: 'Ngân hàng',
    paras: [[
      { m: '[引っ越し:ひっこし]の[初期費用:しょきひよう]を[不動産屋:ふどうさんや]に[振り込む:ふりこむ]{ことになった:g8}。', c: ['Tôi phải chuyển khoản chi phí ban đầu của việc chuyển nhà cho công ty môi giới'], t: 'Tôi phải chuyển khoản chi phí ban đầu của việc chuyển nhà cho công ty môi giới.' },
      { m: 'ATMは[苦手:にがて]なので、/[銀行:ぎんこう]の[窓口:まどぐち]で[お願い:おねがい]したいと[思った:おもった:思う]。', c: ['Tôi không quen dùng ATM', 'nên nghĩ là muốn nhờ ở quầy ngân hàng'], t: 'Tôi không quen dùng ATM, nên nghĩ là muốn nhờ ở quầy ngân hàng.' },
      { m: '[番号札:ばんごうふだ]を[取って:とって:取る]、/[順番:じゅんばん]を[待った:まった:待つ]。', c: ['Tôi lấy số thứ tự', 'rồi ngồi đợi đến lượt'], t: 'Tôi lấy số thứ tự rồi ngồi đợi đến lượt.' },
    ], [
      { m: '[呼ばれて:よばれて:呼ぶ]から、/[振込用紙:ふりこみようし]に[相手:あいて]の[口座番号:こうざばんごう]や[名前:なまえ]を[書いた:かいた:書く]。', c: ['Sau khi được gọi', 'tôi viết số tài khoản và tên người nhận vào phiếu chuyển tiền'], t: 'Sau khi được gọi, tôi viết số tài khoản và tên người nhận vào phiếu chuyển tiền.' },
      { m: '[名前:なまえ]のカタカナを[間違えて:まちがえて:間違える]{しまい:g261201005606}、/[書き直す:かきなおす]ことになった。', c: ['Tôi viết sai tên bằng chữ katakana mất', 'nên phải viết lại'], t: 'Tôi viết sai tên bằng chữ katakana mất nên phải viết lại.' },
      { m: '[銀行員:ぎんこういん]の[人:ひと]は[笑顔:えがお]で「[大丈夫:だいじょうぶ]ですよ、/もう[一枚:いちまい][書いて:かいて:書く]ください」と[言って:いって:言う]{くれた:g261201005612}。', c: ['Nhân viên ngân hàng mỉm cười', 'nói "Không sao đâu ạ, anh viết thêm một tờ nữa nhé"'], t: 'Nhân viên ngân hàng mỉm cười nói "Không sao đâu ạ, anh viết thêm một tờ nữa nhé".' },
    ], [
      { m: '[手数料:てすうりょう]はATMより[高い:たかい]けど、/[窓口:まどぐち]は[安心:あんしん]だ。', c: ['Phí thì cao hơn ATM', 'nhưng ở quầy thì yên tâm'], t: 'Phí thì cao hơn ATM, nhưng ở quầy thì yên tâm.' },
      { m: '[お金:おかね]を[出して:だして:出す]、/[受付印:うけつけいん]のある[控え:ひかえ]をもらった。', c: ['Tôi đưa tiền', 'và nhận bản lưu có đóng dấu tiếp nhận'], t: 'Tôi đưa tiền và nhận bản lưu có đóng dấu tiếp nhận.' },
      { m: 'この[控え:ひかえ]は[大事:だいじ]だから、/なくさない{ようにする:g261201025702}。', c: ['Bản lưu này rất quan trọng', 'nên tôi sẽ cố gắng đừng làm mất'], t: 'Bản lưu này rất quan trọng nên tôi sẽ cố gắng đừng làm mất.' },
    ]],
  },
  vocab: {
    '受付印': ['うけつけいん', 'THỤ PHÓ ẤN', 'dấu tiếp nhận', [['受付印のある書類を大切に保管する。', 'Tôi giữ cẩn thận giấy tờ có dấu tiếp nhận.'], ['受付印がないと証明にならない。', 'Không có dấu tiếp nhận thì không dùng làm chứng được.']]],
    '振込用紙': ['ふりこみようし', 'CHẤN (込: chữ do người Nhật tạo) DỤNG CHỈ', 'phiếu chuyển tiền', [['振込用紙に名前を書く。', 'Tôi viết tên vào phiếu chuyển tiền.'], ['振込用紙は窓口にある。', 'Phiếu chuyển tiền có ở quầy.']]],
    '書き直す': ['かきなおす', 'THƯ TRỰC', 'viết lại', [['間違えたので書き直した。', 'Viết sai nên tôi viết lại.'], ['レポートを最初から書き直す。', 'Tôi viết lại báo cáo từ đầu.']]],
    '苦手': ['にがて', 'KHỔ THỦ', 'kém, không giỏi, không ưa', [['数学が苦手だ。', 'Tôi kém môn toán.'], ['辛い物は苦手です。', 'Tôi không ăn cay được.']]],
    '間違える': ['まちがえる', 'GIAN VI', 'nhầm, làm sai', [['電話番号を間違えてかけてしまった。', 'Tôi gọi nhầm số điện thoại.'], ['道を間違えて遅れた。', 'Tôi đi nhầm đường nên bị trễ.']]],
  },
  grammar: {},
};
