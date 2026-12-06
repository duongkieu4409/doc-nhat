// N2 · Dễ · Đọc hiểu JLPT (内容理解・短文): bài viết riêng theo dạng đề
export default {
  passage: {
    id: 'p261207014905', lv: 'N2', diff: 'Dễ', title: '納品の遅れについてのお詫び', vt: 'Xin lỗi vì giao hàng chậm', genre: 'Đọc hiểu JLPT', dang: '内容理解（短文）',
    paras: [[
      { m: 'いつも[大変:たいへん]お[世話:せわ]になっております。', c: ['Luôn được quý công ty giúp đỡ nhiều.'], t: 'Xin cảm ơn quý công ty đã luôn quan tâm giúp đỡ.' },
      { m: '[先日:せんじつ]ご[注文:ちゅうもん]いただいた[商品:しょうひん]の[件:けん]で、/[お詫び:おわび]を[申し上げます:もうしあげます:申し上げる]。', c: ['Về mặt hàng quý công ty đặt hôm trước', 'xin gửi lời xin lỗi.'], t: 'Về mặt hàng quý công ty đã đặt hôm trước, chúng tôi xin gửi lời xin lỗi.' },
      { m: '[工場:こうじょう]の[機械:きかい]が[故障:こしょう]した{ため:g261201023708}、/[納品:のうひん]が[予定:よてい]より/[1週間:いっしゅうかん]ほど[遅れる:おくれる][見込み:みこみ]です。', c: ['Vì máy ở nhà máy bị hỏng', 'hàng giao so với kế hoạch', 'dự kiến sẽ chậm khoảng một tuần.'], t: 'Do máy ở nhà máy bị hỏng nên dự kiến hàng sẽ được giao chậm khoảng một tuần so với kế hoạch.' },
      { m: '[ご迷惑:ごめいわく]をおかけして、/[申し訳:もうしわけ]ございません。', c: ['Vì đã gây phiền phức', 'chúng tôi thành thật xin lỗi.'], t: 'Chúng tôi thành thật xin lỗi vì đã gây phiền phức.' },
      { m: 'もし[よろしければ:よろしければ:よろしい]、/[在庫:ざいこ]のある[同じ:おなじ][型:かた]の[商品:しょうひん]を/[先:さき]にお[送り:おくり:送る]することも[可能:かのう]です。', c: ['Nếu quý công ty đồng ý', 'mặt hàng cùng mẫu đang có trong kho', 'gửi trước cũng có thể.'], t: 'Nếu quý công ty đồng ý, chúng tôi cũng có thể gửi trước hàng cùng mẫu đang có trong kho.' },
      { m: 'ご[希望:きぼう]{かどうか:g261201052606}、/[今週中:こんしゅうちゅう]に/お[知らせ:しらせ]いただけないでしょうか。', c: ['Quý công ty có muốn hay không', 'trong tuần này', 'xin vui lòng cho chúng tôi biết được không?'], t: 'Quý công ty có muốn như vậy hay không, xin vui lòng cho chúng tôi biết trong tuần này được không ạ?' },
    ]],
    qs: [
      {
        q: 'このメールで、書き手が相手にしてほしいと言っていることは何か。', qv: 'Trong email, người viết nhờ đối phương làm gì?',
        o: [['注文を取り消すかどうかを、今週中に連絡すること', 'Báo trong tuần này xem có hủy đơn hay không'],
          ['商品が届くまで、あと一週間待つこと', 'Chờ thêm một tuần cho đến khi hàng đến'],
          ['在庫の商品を先に送ってもよいかどうか、今週中に返事すること', 'Trả lời trong tuần này xem có đồng ý để gửi trước hàng trong kho không'],
          ['工場の機械を見に来て、故障の原因を調べること', 'Đến xem máy ở nhà máy và tìm nguyên nhân hỏng']],
        a: 2, why: 'Hai câu cuối: có thể gửi trước hàng cùng mẫu trong kho, và nhờ cho biết 今週中に có muốn hay không. Phương án 2 là hậu quả của việc chậm giao, người viết không nhờ điều đó. Phương án 1 và 4 không có trong bài.',
      },
    ],
  },
  vocab: {
    '申し上げる': ['もうしあげる', 'THÂN THƯỢNG', 'nói (khiêm nhường ngữ của 言う)', [['お礼を申し上げます。', 'Xin được gửi lời cảm ơn.'], ['心よりお祝い申し上げます。', 'Xin chân thành chúc mừng.']]],
    '納品': ['のうひん', 'NẠP PHẨM', 'giao hàng (cho khách), nộp hàng', [['納品は来週の月曜日です。', 'Giao hàng vào thứ Hai tuần sau.'], ['納品が遅れて申し訳ありません。', 'Xin lỗi vì giao hàng chậm.']]],
    'ご迷惑': ['ごめいわく', 'MÊ HOẶC', 'sự phiền phức (kính ngữ)', [['ご迷惑をおかけしました。', 'Xin lỗi đã làm phiền.'], ['ご迷惑でなければお手伝いします。', 'Nếu không phiền thì tôi xin giúp.']]],
    'よろしい': ['よろしい', 'từ thuần Nhật, không có Hán Việt', 'được, ổn (dạng lịch sự của いい)', [['これでよろしいでしょうか。', 'Thế này có được không ạ?'], ['お時間がよろしければご連絡ください。', 'Nếu tiện thời gian xin hãy liên lạc.']]],
    '型': ['かた', 'HÌNH', 'kiểu, mẫu, loại (máy móc)', [['これは古い型のパソコンだ。', 'Đây là máy tính đời cũ.'], ['同じ型の部品を探している。', 'Tôi đang tìm linh kiện cùng mẫu.']]],
  },
  grammar: {},
};
