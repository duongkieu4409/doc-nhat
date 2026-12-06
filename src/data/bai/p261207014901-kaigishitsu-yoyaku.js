// N2 · Dễ · Đọc hiểu JLPT (内容理解・短文): bài viết riêng theo dạng đề
export default {
  passage: {
    id: 'p261207014901', lv: 'N2', diff: 'Dễ', title: '会議室予約のルール変更', vt: 'Đổi quy định đặt phòng họp', genre: 'Đọc hiểu JLPT', dang: '内容理解（短文）',
    paras: [[
      { m: '[社員:しゃいん]の[皆様:みなさま]へ。/[総務課:そうむか]からの[連絡:れんらく]です。', c: ['Gửi toàn thể nhân viên.', 'Đây là thông báo từ phòng Tổng vụ.'], t: 'Gửi toàn thể nhân viên. Đây là thông báo từ phòng Tổng vụ.' },
      { m: '[来月:らいげつ]の[1日:ついたち]から、/[会議室:かいぎしつ]の[予約:よやく][方法:ほうほう]が/[変わる:かわる]{ことになりました:g8}。', c: ['Từ mùng 1 tháng sau', 'cách đặt phòng họp', 'đã được quyết định thay đổi.'], t: 'Từ mùng 1 tháng sau, cách đặt phòng họp sẽ thay đổi.' },
      { m: 'これまでは/[前日:ぜんじつ]まで[予約:よやく]できましたが、/[今後:こんご]は/[3日前:みっかまえ]までに[予約:よやく]する[必要:ひつよう]があります。', c: ['Từ trước đến nay', 'đặt được đến hôm trước, nhưng', 'từ nay về sau', 'phải đặt trước ít nhất 3 ngày.'], t: 'Trước đây có thể đặt đến hôm trước, nhưng từ nay phải đặt chậm nhất 3 ngày trước.' },
      { m: '[理由:りゆう]は、/[予約:よやく]したのに/[使わない:つかわない:使う][人:ひと]が[増え:ふえ:増える]、/[本当:ほんとう]に[必要:ひつよう]な[人:ひと]が/[使えない:つかえない:使う]ことが[多く:おおく:多い]なったからです。', c: ['Lý do là', 'đã đặt rồi mà không dùng', 'người như vậy tăng lên', 'những người thật sự cần', 'nhiều lần không dùng được.'], t: 'Lý do là số người đặt rồi mà không dùng tăng lên, khiến những người thật sự cần phòng nhiều lần không dùng được.' },
      { m: 'また、/[予約:よやく]の[時間:じかん]から/[30分:さんじゅっぷん]たっても/[連絡:れんらく]がない[場合:ばあい]は、/[自動的:じどうてき]に[取り消され:とりけされ:取り消す]ます。', c: ['Ngoài ra', 'tính từ giờ đã đặt', 'dù 30 phút trôi qua', 'mà không có liên lạc', 'thì sẽ bị tự động hủy.'], t: 'Ngoài ra, nếu quá 30 phút kể từ giờ đã đặt mà vẫn không có liên lạc thì lịch đặt sẽ bị tự động hủy.' },
      { m: '[急:きゅう]な[打ち合わせ:うちあわせ]の[場合:ばあい]は、/[当日:とうじつ]{に限り:にかぎり:g2612070149001}/[空いている:あいている:空く][部屋:へや]を/[使えます:つかえます:使う]。', c: ['Với cuộc họp đột xuất', 'chỉ trong ngày hôm đó', 'phòng đang trống', 'thì có thể sử dụng.'], t: 'Với cuộc họp đột xuất, chỉ riêng trong ngày có thể dùng phòng đang trống.' },
    ]],
    qs: [
      {
        q: '会議室の予約ルールが変わる理由は何か。', qv: 'Lý do quy định đặt phòng họp thay đổi là gì?',
        o: [['会議室の数が減って、全員が使えなくなったから', 'Vì số phòng họp giảm nên không phải ai cũng dùng được'],
          ['予約をしても使わない人がいて、必要な人が使えないことが多くなったから', 'Vì có người đặt rồi mà không dùng, khiến người thật sự cần nhiều khi không dùng được'],
          ['会議に遅れてくる人が増えて、時間どおりに始まらないから', 'Vì người đến họp trễ tăng nên cuộc họp không bắt đầu đúng giờ'],
          ['前日の予約では総務課の準備が間に合わないから', 'Vì đặt từ hôm trước thì phòng Tổng vụ không kịp chuẩn bị']],
        a: 1, why: 'Câu 4 nói rõ: 予約したのに使わない人が増え、本当に必要な人が使えないことが多くなった. Phương án 1 và 4 là ý bài không hề nói. Phương án 3 lấy chuyện "quá 30 phút không liên lạc" ở câu 5 rồi đổi thành chuyện đến trễ, đó là quy định phụ chứ không phải lý do.',
      },
    ],
  },
  vocab: {
    '皆様': ['みなさま', 'GIAI DẠNG', 'quý vị, mọi người (kính ngữ)'],
    '総務課': ['そうむか', 'TỔNG VỤ KHÓA', 'phòng Tổng vụ (lo việc chung của công ty)'],
    '自動的': ['じどうてき', 'TỰ ĐỘNG ĐÍCH', 'một cách tự động', [['期限が過ぎると自動的に解約されます。', 'Quá hạn là hợp đồng tự động bị hủy.'], ['自動的に電気がつく。', 'Đèn tự động bật sáng.']]],
    '打ち合わせ': ['うちあわせ', 'ĐẢ HỢP', 'cuộc họp bàn trước, trao đổi công việc', [['明日の朝、打ち合わせをしましょう。', 'Sáng mai mình họp trao đổi nhé.'], ['取引先との打ち合わせが長引いた。', 'Cuộc trao đổi với đối tác kéo dài.']]],
  },
  grammar: {
    g2612070149001: { p: '〜に限り', m: 'chỉ trong…, chỉ với…', n: 'Thông báo, quy định hay dùng. Giới hạn một điều kiện, thời điểm hay đối tượng. Đi sau danh từ.', ex: [['本日に限り、全品二割引きです。', 'Chỉ riêng hôm nay, tất cả hàng giảm 20%.'], ['会員の方に限り、ご利用いただけます。', 'Chỉ hội viên mới được sử dụng.']] },
  },
};
