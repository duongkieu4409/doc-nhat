// N4 · Dễ · Mua sắm
export default {
  passage: {
    id: 'p26120102572', lv: 'N4', diff: 'Dễ', title: '荷物の再配達', vt: 'Xin giao lại hàng', genre: 'Mua sắm',
    paras: [[
      { m: '[昨日:きのう]、/[仕事:しごと]から[帰ったら:かえったら:帰る]、/ポストに[不在票:ふざいひょう]が[入って:はいって:入る]いました。', c: ['Hôm qua', 'khi đi làm về', 'thì thấy giấy báo vắng nhà trong hộp thư'], t: 'Hôm qua đi làm về, tôi thấy giấy báo vắng nhà trong hộp thư.' },
      { m: '[宅配便:たくはいびん]が[来た:きた:来る]{とき:g261201025701}、/[私:わたし]は[留守:るす]でした。', c: ['Lúc nhân viên giao hàng đến', 'tôi không có nhà'], t: 'Lúc nhân viên giao hàng đến, tôi không có nhà.' },
      { m: '[不在票:ふざいひょう]に[書いて:かいて:書く]ある[番号:ばんごう]に、/[電話:でんわ]をかけてみました。', c: ['Vào số ghi trên giấy báo', 'tôi thử gọi điện'], t: 'Tôi thử gọi vào số ghi trên giấy báo vắng nhà.' },
    ], [
      { m: '[私:わたし]：「すみません、/[荷物:にもつ]を[受け取り:うけとり:受け取る]{たいです:g261201005609}。」', c: ['Tôi: "Xin lỗi', 'tôi muốn nhận lại bưu kiện ạ."'], t: 'Tôi: "Xin lỗi, tôi muốn nhận lại bưu kiện ạ."' },
      { m: '[配達員:はいたついん]：「はい。/[何時:なんじ]ごろがいいですか。」', c: ['Nhân viên giao hàng: "Vâng.', 'Khoảng mấy giờ thì tiện cho chị ạ?"'], t: 'Nhân viên giao hàng: "Vâng. Khoảng mấy giờ thì tiện cho chị ạ?"' },
      { m: '[私:わたし]：「[今夜:こんや]の[七時:しちじ]から[九時:くじ]の[間:あいだ]に、/[お願い:おねがい]します。」', c: ['Tôi: "Tối nay trong khoảng từ 7 giờ đến 9 giờ', 'nhờ anh giúp ạ."'], t: 'Tôi: "Tối nay trong khoảng từ 7 giờ đến 9 giờ, nhờ anh giúp ạ."' },
      { m: '[配達員:はいたついん]：「[分かりました:わかりました:分かる]。/[近く:ちかく]に[来たら:きたら:来る]、/[電話:でんわ]します。」', c: ['Nhân viên giao hàng: "Tôi hiểu rồi.', 'Khi đến gần', 'tôi sẽ gọi điện cho chị."'], t: 'Nhân viên giao hàng: "Tôi hiểu rồi. Khi đến gần, tôi sẽ gọi điện cho chị."' },
    ], [
      { m: '[夜:よる]、/[約束:やくそく]の[時間:じかん]に/[荷物:にもつ]が[届きました:とどきました:届く]。', c: ['Buổi tối', 'đúng giờ hẹn', 'bưu kiện đã được giao tới'], t: 'Buổi tối, bưu kiện được giao tới đúng giờ hẹn.' },
      { m: '[次:つぎ]からは、/[宅配:たくはい]ボックスを[使おう:つかおう:使う]{と思います:おもいます:g261201005607}。', c: ['Từ lần sau', 'tôi nghĩ mình sẽ dùng tủ nhận hàng'], t: 'Từ lần sau, tôi nghĩ mình sẽ dùng tủ nhận hàng.' },
    ]],
  },
  vocab: {
    '不在票': ['ふざいひょう', 'BẤT TẠI PHIẾU', 'giấy báo vắng nhà (do người giao hàng để lại)', [['ポストに不在票が入っていた。', 'Trong hộp thư có giấy báo vắng nhà.'], ['不在票を見て電話しました。', 'Tôi xem giấy báo vắng nhà rồi gọi điện.']]],
    '宅配便': ['たくはいびん', 'TRẠCH PHỐI TIỆN', 'dịch vụ giao hàng tận nhà', [['宅配便で荷物を送った。', 'Tôi gửi đồ bằng dịch vụ giao hàng.'], ['宅配便が来る時間に家にいたい。', 'Tôi muốn ở nhà lúc người giao hàng tới.']]],
    '留守': ['るす', 'LƯU THỦ', 'vắng nhà', [['昼は留守にしています。', 'Ban ngày tôi hay vắng nhà.'], ['留守の間に荷物が届いた。', 'Bưu kiện đến lúc tôi vắng nhà.']]],
    '配達員': ['はいたついん', 'PHỐI ĐẠT VIÊN', 'nhân viên giao hàng', [['配達員さんが荷物を持ってきた。', 'Anh giao hàng mang bưu kiện đến.'], ['配達員さんにお礼を言った。', 'Tôi nói lời cảm ơn anh giao hàng.']]],
    '七時': ['しちじ', 'THẤT THỜI', '7 giờ'],
    '九時': ['くじ', 'CỬU THỜI', '9 giờ'],
    '約束': ['やくそく', 'ƯỚC THÚC', 'hẹn, lời hứa', [['友達と七時に会う約束をした。', 'Tôi hẹn gặp bạn lúc 7 giờ.'], ['約束は必ず守ります。', 'Tôi nhất định giữ lời hứa.']]],
  },
  grammar: {},
};
