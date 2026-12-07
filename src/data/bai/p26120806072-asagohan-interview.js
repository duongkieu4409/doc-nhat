// N5 · Trung bình · Kiểu truyền hình
const K = 'từ thuần Nhật, không có Hán Việt';
const S = 'từ khẩu ngữ, không có Hán Việt';
export default {
  passage: {
    id: 'p26120806072', lv: 'N5', diff: 'Trung bình', title: '街角インタビュー：朝ごはん', vt: 'Phỏng vấn đường phố: bữa sáng', genre: 'Kiểu truyền hình', src: 'https://www.tiktok.com/@tbsnewsdig/video/7714307169570606388',
    paras: [[
      { m: '[記者:きしゃ]：「すみません、/[朝ごはん:あさごはん]は/[何:なに]を[食べました:たべました:食べる]か。」', c: ['Phóng viên: "Xin lỗi', 'sáng nay anh', 'đã ăn gì ạ?"'], t: 'Phóng viên: "Xin lỗi, sáng nay anh đã ăn gì ạ?"' },
      { m: '[会社員:かいしゃいん]：「[今日:きょう]は、/バナナだけです。」', c: ['Nhân viên công ty: "Hôm nay', 'chỉ có chuối thôi."'], t: 'Nhân viên công ty: "Hôm nay chỉ có chuối thôi."' },
      { m: '[記者:きしゃ]：「えっ、/それだけですか。」', c: ['Phóng viên: "Hả', 'chỉ thế thôi ạ?"'], t: 'Phóng viên: "Hả, chỉ thế thôi ạ?"' },
      { m: '[会社員:かいしゃいん]：「[朝:あさ]は/[時間:じかん]がないんですよ。{ちょっと:g261208060703}ヤバいです。」', c: ['Nhân viên công ty: "Buổi sáng', 'không có thời gian mà. Hơi tệ nhỉ."'], t: 'Nhân viên công ty: "Buổi sáng không có thời gian mà. Hơi tệ nhỉ."' },
    ], [
      { m: '[記者:きしゃ]：「[次:つぎ]の[方:かた]は、/[何:なに]を[食べました:たべました:食べる]か。」', c: ['Phóng viên: "Người tiếp theo', 'đã ăn gì ạ?"'], t: 'Phóng viên: "Người tiếp theo, chị đã ăn gì ạ?"' },
      { m: '[主婦:しゅふ]：「[ご飯:ごはん]と[味噌汁:みそしる]と、/[卵焼き:たまごやき]です。」', c: ['Bà nội trợ: "Cơm với canh miso', 'và trứng cuộn."'], t: 'Bà nội trợ: "Cơm, canh miso và trứng cuộn."' },
      { m: '[記者:きしゃ]：「[毎朝:まいあさ]ですか。/すごいですね。」', c: ['Phóng viên: "Sáng nào cũng vậy ạ?', 'Giỏi quá nhỉ."'], t: 'Phóng viên: "Sáng nào cũng vậy ạ? Giỏi quá nhỉ."' },
      { m: '[主婦:しゅふ]：「[家族:かぞく]が[いる:いる]から、/{がんばって:g261208060704}[作ります:つくります:作る]。」', c: ['Bà nội trợ: "Vì có gia đình', 'nên tôi cố gắng nấu."'], t: 'Bà nội trợ: "Vì có gia đình nên tôi cố gắng nấu."' },
    ], [
      { m: '[記者:きしゃ]：「[最後:さいご]の[方:かた]、/[お願い:おねがい]します。」', c: ['Phóng viên: "Người cuối cùng', 'xin nhờ anh ạ."'], t: 'Phóng viên: "Người cuối cùng, xin nhờ anh ạ."' },
      { m: '[大学生:だいがくせい]：「[僕:ぼく]は、/[朝:あさ]ごはん、[食べません:たべません:食べる]。」', c: ['Sinh viên: "Tôi', 'không ăn sáng."'], t: 'Sinh viên: "Tôi không ăn sáng."' },
      { m: '[大学生:だいがくせい]：「でも、/[昼:ひる]に[めっちゃ:めっちゃ][食べます:たべます:食べる]。」', c: ['Sinh viên: "Nhưng', 'buổi trưa tôi ăn cực nhiều."'], t: 'Sinh viên: "Nhưng buổi trưa tôi ăn cực nhiều."' },
    ]],
  },
  vocab: {
    'いる': ['いる', K, 'có, ở (người, động vật)'],
  },
  grammar: {
    g261208060703: { p: 'ちょっと + tính từ', m: 'hơi, một chút (làm nhẹ lời nói)', n: 'Người Nhật hay dùng ちょっと để nói giảm, cả khi chê lẫn khi từ chối nhẹ nhàng.', ex: [['このカレーはちょっと辛いです。', 'Món cà ri này hơi cay.'], ['今日はちょっと忙しいです。', 'Hôm nay tôi hơi bận.']] },
    g261208060704: { p: '〜て + động từ', m: 'làm gì đó trong tình trạng/cách thức thế nào', n: 'Thể て nối cách thức với hành động chính. がんばって作る = nấu một cách cố gắng.', ex: [['ゆっくり歩いて帰ります。', 'Tôi đi bộ thong thả về nhà.'], ['急いで食べました。', 'Tôi ăn vội.']] },
  },
};
