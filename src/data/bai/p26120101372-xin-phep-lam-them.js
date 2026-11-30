// N4 · Khó · Cục xuất nhập cảnh
const K = 'từ thuần Nhật, không có Hán Việt';
export default {
  passage: {
    id: 'p26120101372', lv: 'N4', diff: 'Khó', title: 'アルバイトの許可', vt: 'Xin phép đi làm thêm', genre: 'Cục xuất nhập cảnh',
    paras: [[
      { m: '[職員:しょくいん]：「はい、/[出入国在留管理局:しゅつにゅうこくざいりゅうかんりきょく]です。」', c: ['Nhân viên: "Vâng', 'Cục Quản lý xuất nhập cảnh và lưu trú xin nghe ạ."'], t: 'Nhân viên: "Vâng, Cục Quản lý xuất nhập cảnh và lưu trú xin nghe ạ."' },
      { m: '[私:わたし]：「[留学生:りゅうがくせい]ですが、/アルバイトを{したいです:g261201005609}。」', c: ['Tôi: "Tôi là du học sinh', 'và muốn đi làm thêm."'], t: 'Tôi: "Tôi là du học sinh và muốn đi làm thêm."' },
      { m: '[職員:しょくいん]：「[資格外活動許可:しかくがいかつどうきょか]は/[持って:もって:持つ]いますか。」', c: ['Nhân viên: "Anh/chị có giấy phép hoạt động ngoài tư cách lưu trú', 'chưa ạ?"'], t: 'Nhân viên: "Anh/chị đã có giấy phép hoạt động ngoài tư cách lưu trú chưa ạ?"' },
      { m: '[私:わたし]：「いいえ、/まだ[持って:もって:持つ]いません。/どうすれば{いい:g261201005613}ですか。」', c: ['Tôi: "Chưa ạ', 'tôi vẫn chưa có', 'tôi nên làm thế nào ạ?"'], t: 'Tôi: "Chưa ạ, tôi vẫn chưa có. Tôi nên làm thế nào ạ?"' },
    ], [
      { m: '[職員:しょくいん]：「[申請書:しんせいしょ]を[書いて:かいて:書く]、/[在留:ざいりゅう]カードと[学生証:がくせいしょう]と[一緒:いっしょ]に[出して:だして:出す]{ください:g261201005608}。」', c: ['Nhân viên: "Anh/chị hãy điền đơn đăng ký', 'rồi nộp cùng với thẻ lưu trú và thẻ sinh viên nhé."'], t: 'Nhân viên: "Anh/chị hãy điền đơn đăng ký, rồi nộp cùng với thẻ lưu trú và thẻ sinh viên nhé."' },
      { m: '[私:わたし]：「[申請書:しんせいしょ]は、/[郵送:ゆうそう]し{てもいいですか:g261201013704}。」', c: ['Tôi: "Đơn đăng ký', 'gửi qua bưu điện có được không ạ?"'], t: 'Tôi: "Đơn đăng ký gửi qua bưu điện có được không ạ?"' },
      { m: '[職員:しょくいん]：「はい、/[郵送:ゆうそう]で[大丈夫:だいじょうぶ]です。/[許可:きょか]が[出る:でる]まで、/[二週間:にしゅうかん]ぐらいかかります。」', c: ['Nhân viên: "Vâng', 'gửi bưu điện cũng được', 'Cho đến khi giấy phép được cấp', 'mất khoảng hai tuần."'], t: 'Nhân viên: "Vâng, gửi bưu điện cũng được. Từ lúc nộp đến khi có giấy phép mất khoảng hai tuần."' },
    ], [
      { m: '[私:わたし]：「[許可:きょか]が[出る:でる][前:まえ]に、/アルバイトを[始め:はじめ:始める]{てもいいですか:g261201013704}。」', c: ['Tôi: "Trước khi giấy phép được cấp', 'tôi bắt đầu đi làm thêm có được không ạ?"'], t: 'Tôi: "Trước khi giấy phép được cấp, tôi bắt đầu đi làm thêm có được không ạ?"' },
      { m: '[職員:しょくいん]：「いいえ、/[許可:きょか]をもらうまで、/[働い:はたらい:働く]{てはいけません:g261201013705}。」', c: ['Nhân viên: "Không được', 'cho đến khi nhận được giấy phép', 'thì anh/chị không được làm việc."'], t: 'Nhân viên: "Không được. Cho đến khi nhận được giấy phép, anh/chị không được làm việc."' },
    ]],
  },
  vocab: {
    '留学生': ['りゅうがくせい', 'LƯU HỌC SINH', 'du học sinh', [['私は日本語学校の留学生です。', 'Tôi là du học sinh trường tiếng Nhật.'], ['留学生の友達がたくさんいる。', 'Tôi có nhiều bạn là du học sinh.']]],
    '資格外活動許可': ['しかくがいかつどうきょか', 'TƯ CÁCH NGOẠI HOẠT ĐỘNG HỨA KHẢ', 'giấy phép hoạt động ngoài tư cách lưu trú (cần để du học sinh làm thêm)', [['留学生は資格外活動許可がないとアルバイトができない。', 'Du học sinh không có giấy phép hoạt động ngoài tư cách lưu trú thì không làm thêm được.'], ['資格外活動許可は在留カードの裏に書いてある。', 'Giấy phép này được ghi ở mặt sau thẻ lưu trú.']]],
    '学生証': ['がくせいしょう', 'HỌC SINH CHỨNG', 'thẻ sinh viên', [['学生証を見せると安くなる。', 'Cho xem thẻ sinh viên thì được giảm giá.'], ['学生証を家に忘れてきた。', 'Tôi để quên thẻ sinh viên ở nhà.']]],
    '一緒': ['いっしょ', 'NHẤT TỰ', 'cùng nhau, cùng với', [['一緒に行きませんか。', 'Đi cùng nhau không?'], ['書類は写真と一緒に出してください。', 'Hãy nộp giấy tờ cùng với ảnh.']]],
    '許可': ['きょか', 'HỨA KHẢ', 'sự cho phép, giấy phép', [['先生の許可をもらった。', 'Tôi đã được thầy cô cho phép.'], ['許可なく入ってはいけない。', 'Không được vào nếu chưa được phép.']]],
    '大丈夫': ['だいじょうぶ', 'ĐẠI TRƯỢNG PHU', 'không sao, ổn, được', [['この方法でも大丈夫ですか。', 'Cách này cũng được ạ?'], ['明日でも大丈夫です。', 'Ngày mai cũng được.']]],
    '始める': ['はじめる', 'THỦY', 'bắt đầu', [['来週からアルバイトを始める。', 'Từ tuần sau tôi bắt đầu đi làm thêm.'], ['何か新しいことを始めたい。', 'Tôi muốn bắt đầu điều gì đó mới.']]],
  },
  grammar: {
    g261201013704: { p: '〜てもいいですか', m: '…có được không ạ?', n: 'Xin phép người khác. Nói thân mật chỉ cần 〜てもいい？', ex: [['ここに座ってもいいですか。', 'Tôi ngồi đây được không ạ?'], ['写真を撮ってもいいですか。', 'Tôi chụp ảnh được không ạ?']] },
    g261201013705: { p: '〜てはいけません', m: 'không được…', n: 'Nói điều bị cấm hoặc quy định không cho phép. Thân mật hơn thì dùng 〜ちゃだめ.', ex: [['ここで電話をしてはいけません。', 'Không được gọi điện ở đây.'], ['約束を忘れてはいけません。', 'Không được quên cuộc hẹn.']] },
  },
};
