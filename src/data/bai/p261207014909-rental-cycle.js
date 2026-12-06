// N2 · Dễ · Đọc hiểu JLPT (情報検索): bài viết riêng theo dạng đề
export default {
  passage: {
    id: 'p261207014909', lv: 'N2', diff: 'Dễ', title: 'レンタサイクルのご利用案内', vt: 'Hướng dẫn thuê xe đạp', genre: 'Đọc hiểu JLPT', dang: '情報検索',
    paras: [[
      { m: '【[利用:りよう][時間:じかん]】/[午前:ごぜん][7時:しちじ]から[午後:ごご][8時:はちじ]まで。/[返却:へんきゃく]は[午後:ごご][8時:はちじ]までにお[願い:ねがい]します。', c: ['[Giờ sử dụng]', 'từ 7 giờ sáng đến 8 giờ tối.', 'Xin trả xe trước 8 giờ tối.'], t: '[Giờ sử dụng] Từ 7 giờ sáng đến 8 giờ tối. Xin trả xe trước 8 giờ tối.' },
      { m: '【[料金:りょうきん]】/[普通:ふつう]の[自転車:じてんしゃ]は[1日:いちにち][500円:ごひゃくえん]、/[電動:でんどう]アシスト[付き:つき]は[1日:いちにち][1000円:せんえん]です。', c: ['[Giá]', 'xe đạp thường 500 yên một ngày', 'xe đạp trợ lực điện 1000 yên một ngày.'], t: '[Giá] Xe đạp thường 500 yên một ngày, xe trợ lực điện 1000 yên một ngày.' },
      { m: '[借りて:かりて:借りる]から/[3時間:さんじかん][以内:いない]に[返す:かえす][場合:ばあい]は、/[料金:りょうきん]は[半額:はんがく]になります。', c: ['Trường hợp mượn rồi', 'trả trong vòng 3 tiếng', 'thì giá được giảm nửa.'], t: 'Nếu mượn rồi trả trong vòng 3 tiếng thì giá giảm một nửa.' },
      { m: '【[貸し出し:かしだし]】/[予約:よやく]は[不要:ふよう]です。/ただし、/[身分:みぶん][証明書:しょうめいしょ]（[運転:うんてん][免許証:めんきょしょう]、[在留:ざいりゅう]カード、[学生証:がくせいしょう]など）の/[提示:ていじ]が[必要:ひつよう]です。', c: ['[Cho thuê]', 'Không cần đặt trước.', 'Tuy nhiên', 'giấy tờ tùy thân (bằng lái, thẻ lưu trú, thẻ sinh viên, v.v.)', 'cần được xuất trình.'], t: '[Cho thuê] Không cần đặt trước. Tuy nhiên cần xuất trình giấy tờ tùy thân (bằng lái, thẻ lưu trú, thẻ sinh viên, v.v.).' },
      { m: '【[返却:へんきゃく]】/[借りた:かりた:借りる][場所:ばしょ][以外:いがい]の[駐輪場:ちゅうりんじょう]でも[返せます:かえせます:返す]が、/その[場合:ばあい]は/[300円:さんびゃくえん]の[追加:ついか][料金:りょうきん]がかかります。', c: ['[Trả xe]', 'trả ở bãi xe khác nơi đã mượn cũng được nhưng', 'trong trường hợp đó', 'phải trả thêm phí 300 yên.'], t: '[Trả xe] Trả ở bãi xe khác với nơi đã mượn cũng được, nhưng khi đó mất thêm phí 300 yên.' },
      { m: '【[注意:ちゅうい]】/ヘルメットは[無料:むりょう]で[貸し出し:かしだし]ます。/[18歳:じゅうはっさい][未満:みまん]の[方:かた]は、/[必ず:かならず][着用:ちゃくよう]してください。', c: ['[Lưu ý]', 'Mũ bảo hiểm cho mượn miễn phí.', 'Người dưới 18 tuổi', 'nhất định phải đội.'], t: '[Lưu ý] Mũ bảo hiểm cho mượn miễn phí. Người dưới 18 tuổi nhất định phải đội.' },
    ]],
    qs: [
      {
        q: '午後2時に電動アシスト付き自転車を借りて、2時間後に借りた場所とは別の駐輪場に返す場合、料金はいくらか。', qv: 'Mượn xe trợ lực điện lúc 2 giờ chiều, 2 tiếng sau trả ở bãi xe khác nơi mượn thì tiền là bao nhiêu?',
        o: [['500円', '500 yên'], ['800円', '800 yên'], ['1000円', '1000 yên'], ['1300円', '1300 yên']],
        a: 1, why: 'Xe trợ lực điện 1000 yên, trả trong 3 tiếng nên giảm nửa còn 500 yên, cộng thêm 300 yên vì trả ở bãi khác: 800 yên. 500 yên là quên phí thêm, 1000 yên là quên giảm nửa, 1300 yên là cộng phí thêm nhưng quên giảm nửa.',
      },
      {
        q: '自転車を借りるときに必要なものはどれか。', qv: 'Khi mượn xe đạp cần có gì?',
        o: [['前日までの予約', 'Đặt trước từ hôm trước'], ['身分を証明できるもの', 'Giấy tờ chứng minh nhân thân'],
          ['ヘルメットを買うお金', 'Tiền mua mũ bảo hiểm'], ['保証金として1000円', '1000 yên làm tiền đặt cọc']],
        a: 1, why: 'Mục 貸し出し: không cần đặt trước nhưng phải xuất trình giấy tờ tùy thân như bằng lái, thẻ lưu trú, thẻ sinh viên. Mũ bảo hiểm cho mượn miễn phí, và bài không nhắc đến tiền đặt cọc.',
      },
    ],
  },
  vocab: {
    '返却': ['へんきゃく', 'PHẢN KHƯỚC', 'trả lại (đồ đã mượn)', [['本の返却は来週までです。', 'Hạn trả sách là đến tuần sau.'], ['借りた物は期日までに返却する。', 'Đồ đã mượn phải trả đúng hạn.']]],
    '付き': ['つき', 'PHÓ', 'có kèm, đi kèm (hậu tố)', [['朝食付きのプランを選んだ。', 'Tôi chọn gói có kèm bữa sáng.'], ['駐車場付きの部屋を探している。', 'Tôi đang tìm phòng có bãi đỗ xe.']]],
    '貸し出し': ['かしだし', 'THẢI XUẤT', 'cho mượn, cho thuê', [['本の貸し出しは三冊までです。', 'Cho mượn tối đa ba cuốn sách.'], ['自転車の貸し出しを行っている。', 'Nơi này có cho thuê xe đạp.']]],
    '身分': ['みぶん', 'THÂN PHẬN', 'thân phận, tư cách (身分証明書: giấy tờ tùy thân)', [['身分を証明するものを見せてください。', 'Vui lòng xuất trình giấy tờ tùy thân.'], ['身分証明書をなくしてしまった。', 'Tôi làm mất giấy tờ tùy thân.']]],
    '提示': ['ていじ', 'ĐỀ THỊ', 'xuất trình, đưa ra', [['入場の際、会員証を提示してください。', 'Khi vào cửa xin xuất trình thẻ hội viên.'], ['身分証の提示を求められた。', 'Tôi bị yêu cầu xuất trình giấy tờ tùy thân.']]],
    '18歳': ['じゅうはっさい', 'THẬP BÁT TUẾ', '18 tuổi'],
    '着用': ['ちゃくよう', 'TRƯỚC DỤNG', 'mặc, đội, đeo (trang phục, đồ bảo hộ)', [['ヘルメットを着用してください。', 'Xin hãy đội mũ bảo hiểm.'], ['シートベルトの着用は義務です。', 'Thắt dây an toàn là bắt buộc.']]],
  },
  grammar: {},
};
