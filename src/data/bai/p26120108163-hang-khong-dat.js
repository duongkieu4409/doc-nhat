// N3 · Dễ · Lừa đảo, hàng thu tiền khi nhận
const K = 'từ thuần Nhật, không có Hán Việt';
export default {
  passage: {
    id: 'p26120108163', lv: 'N3', diff: 'Dễ', title: '頼んでいない荷物', vt: 'Kiện hàng tôi không hề đặt', genre: 'Lừa đảo, hàng thu tiền khi nhận',
    paras: [[
      { m: '[先週:せんしゅう]の[夕方:ゆうがた]、/[宅配便:たくはいびん]の[人:ひと]が/[荷物:にもつ]を[届け:とどけ:届ける]に[来た:きた:来る]。', c: ['Chiều tuần trước', 'có người của công ty chuyển phát', 'đến giao một kiện hàng'], t: 'Chiều tuần trước, nhân viên chuyển phát đến giao một kiện hàng.' },
      { m: '[配達員:はいたついん]：「[代金引換:だいきんひきかえ]の[お荷物:おにもつ]です。/[3000円:さんぜんえん]になります。」', c: ['Nhân viên giao hàng: "Đây là kiện hàng thu tiền khi nhận', 'tổng cộng 3.000 yên ạ."'], t: 'Nhân viên giao hàng: "Đây là kiện hàng thu tiền khi nhận. Tổng cộng 3.000 yên ạ."' },
      { m: '[私:わたし]：「あれ？/[何:なに]も[頼んで:たのんで:頼む]いない{はずです:g261201005603}が。」', c: ['Tôi: "Ơ', 'tôi nhớ là mình có đặt gì đâu mà."'], t: 'Tôi: "Ơ, tôi nhớ là mình có đặt gì đâu mà."' },
      { m: '[配達員:はいたついん]：「[宛名:あてな]は[確かに:たしかに][お名前:おなまえ]ですね。/[送り主:おくりぬし]は[会社:かいしゃ]の[名前:なまえ]になっています。」', c: ['Nhân viên giao hàng: "Tên người nhận đúng là tên anh chị', 'còn người gửi thì ghi tên một công ty."'], t: 'Nhân viên giao hàng: "Tên người nhận đúng là tên anh chị, còn người gửi thì ghi tên một công ty."' },
    ], [
      { m: '[家族:かぞく]が[注文:ちゅうもん]した{かもしれない:g261201013708}ので、/[確認:かくにん]してから[受け取り:うけとり:受け取る]たいと[伝えて:つたえて:伝える]、/[荷物:にもつ]はいったん[持ち帰って:もちかえって:持ち帰る]もらった。', c: ['Vì có thể người nhà đã đặt', 'tôi nói là muốn xác nhận rồi mới nhận', 'nên nhờ họ mang hàng về trước'], t: 'Vì có thể người nhà đã đặt nên tôi nói muốn xác nhận rồi mới nhận, và nhờ họ mang hàng về trước.' },
      { m: '[母:はは]に[聞いて:きいて:聞く]みると、/[何:なに]も[注文:ちゅうもん]していない{そうだ:g261201013710}。', c: ['Hỏi mẹ thử thì', 'nghe nói mẹ cũng chẳng đặt gì cả'], t: 'Hỏi mẹ thử thì mẹ cũng chẳng đặt gì cả.' },
      { m: 'あとで[調べる:しらべる]と、/[身に覚えのない:みにおぼえのない:身に覚えがない][代引き:だいびき]の[荷物:にもつ]を/[勝手:かって]に[送りつける:おくりつける][手口:てぐち]があった。', c: ['Sau này tìm hiểu thì', 'thấy có thủ đoạn tự ý gửi', 'kiện hàng thu tiền khi nhận mà mình không hề đặt'], t: 'Sau này tìm hiểu mới biết có thủ đoạn tự ý gửi những kiện hàng thu tiền khi nhận mà mình không hề đặt.' },
    ], [
      { m: '[お金:おかね]を[払って:はらって:払う]{しまう:g261201005606}と、/[中:なか]にはゴミしか[入って:はいって:入る]いないことが[多い:おおい]らしい。', c: ['Một khi đã trả tiền', 'thì bên trong thường chỉ toàn rác, nghe nói là vậy'], t: 'Một khi đã trả tiền thì bên trong thường chỉ toàn rác, nghe nói là vậy.' },
      { m: '[困った:こまった:困る]ときは、/188に[電話:でんわ]して[相談:そうだん]すれ{ばいい:g261201005613}。', c: ['Khi gặp rắc rối', 'cứ gọi 188 để hỏi ý kiến là được'], t: 'Khi gặp rắc rối thì cứ gọi 188 để được tư vấn là được.' },
      { m: '[分からない:わからない:分かる][荷物:にもつ]は、/[受け取らない:うけとらない:受け取る]のが[一番:いちばん]だ。', c: ['Kiện hàng không rõ nguồn gốc', 'không nhận là tốt nhất'], t: 'Kiện hàng không rõ nguồn gốc thì không nhận là tốt nhất.' },
    ]],
  },
  vocab: {
    '代金引換': ['だいきんひきかえ', 'ĐẠI KIM DẪN HOÁN', 'thu tiền khi nhận hàng', [['代金引換で注文した。', 'Tôi đặt hàng theo hình thức thu tiền khi nhận.'], ['代金引換は手数料がかかる。', 'Thu tiền khi nhận hàng thì mất phí dịch vụ.']]],
    'お荷物': ['おにもつ', 'HÀ VẬT', 'hành lý, kiện hàng (cách nói lịch sự)', [['お荷物をお預かりします。', 'Tôi xin giữ hành lý của quý khách.'], ['お荷物が届いております。', 'Có kiện hàng của quý khách đã đến.']]],
    '宛名': ['あてな', 'UYỂN DANH', 'tên người nhận', [['宛名を間違えて書いてしまった。', 'Tôi lỡ viết nhầm tên người nhận.'], ['封筒の宛名を確認してください。', 'Xin hãy kiểm tra tên người nhận trên phong bì.']]],
    'お名前': ['おなまえ', 'DANH TIỀN', 'tên (cách nói lịch sự)'],
    '代引き': ['だいびき', 'ĐẠI DẪN', 'thu tiền khi nhận (nói tắt)', [['代引きだと手数料がかかる。', 'Nếu thu tiền khi nhận thì mất phí.'], ['代引きの荷物が届いた。', 'Kiện hàng thu tiền khi nhận đã đến.']]],
    '送りつける': ['おくりつける', 'TỐNG', 'tự ý gửi (ép người ta nhận)', [['頼んでいない商品を送りつけられた。', 'Tôi bị gửi tới món hàng mà mình không đặt.'], ['一方的に請求書を送りつけてくる。', 'Họ đơn phương gửi hóa đơn đến.']]],
  },
  grammar: {
  },
};
