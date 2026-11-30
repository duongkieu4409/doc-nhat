// N5 · Khó · Phòng hành chính
export default {
  passage: {
    id: 'p26120100563', lv: 'N5', diff: 'Khó', title: '区役所はどこですか', vt: 'Phòng hành chính quận ở đâu ạ?', genre: 'Phòng hành chính',
    paras: [[
      { m: '[私:わたし]：「すみません、/[区役所:くやくしょ]はどこですか。」', c: ['Tôi: "Xin lỗi', 'phòng hành chính quận ở đâu ạ?"'], t: 'Tôi: "Xin lỗi, phòng hành chính quận ở đâu ạ?"' },
      { m: '[男の人:おとこのひと]：「[区役所:くやくしょ]ですか。/この[道:みち]をまっすぐ[行って:いって:行く]{ください:g261201005608}。」', c: ['Người đàn ông: "Phòng hành chính quận à', 'cứ đi thẳng con đường này."'], t: 'Người đàn ông: "Phòng hành chính quận à? Cứ đi thẳng con đường này."' },
      { m: '[男の人:おとこのひと]：「[二つ目:ふたつめ]の[信号:しんごう]を/[右:みぎ]に[曲がって:まがって:曲がる]{ください:g261201005608}。」', c: ['Người đàn ông: "Đến đèn giao thông thứ hai', 'thì rẽ phải."'], t: 'Người đàn ông: "Đến đèn giao thông thứ hai thì rẽ phải."' },
      { m: '[私:わたし]：「[右:みぎ]ですね。/[郵便局:ゆうびんきょく]の[隣:となり]ですか。」', c: ['Tôi: "Rẽ phải nhỉ', 'có phải cạnh bưu điện không ạ?"'], t: 'Tôi: "Rẽ phải nhỉ. Có phải cạnh bưu điện không ạ?"' },
    ], [
      { m: '[男の人:おとこのひと]：「はい、/[白い:しろい][大きい:おおきい][建物:たてもの]です。」', c: ['Người đàn ông: "Vâng', 'là tòa nhà lớn màu trắng."'], t: 'Người đàn ông: "Vâng, là tòa nhà lớn màu trắng."' },
      { m: '[私:わたし]：「[引っ越し:ひっこし]の[手続き:てつづき]を{したいです:g261201005609}。」', c: ['Tôi: "Tôi muốn làm thủ tục chuyển nhà."'], t: 'Tôi: "Tôi muốn làm thủ tục chuyển nhà."' },
      { m: '[男の人:おとこのひと]：「それなら、/[一階:いっかい]の[窓口:まどぐち]へ[行って:いって:行く]{ください:g261201005608}。」', c: ['Người đàn ông: "Nếu vậy', 'bạn hãy đến quầy ở tầng một."'], t: 'Người đàn ông: "Nếu vậy thì bạn hãy đến quầy ở tầng một."' },
      { m: '[私:わたし]：「ありがとうございました。」', c: ['Tôi: "Cảm ơn anh nhiều."'], t: 'Tôi: "Cảm ơn anh nhiều."' },
    ]],
  },
  vocab: {
    '区役所': ['くやくしょ', 'KHU DỊCH SỞ', 'phòng hành chính quận', [['区役所で住所を変えた。', 'Tôi đổi địa chỉ ở phòng hành chính quận.'], ['区役所は平日しか開いていない。', 'Phòng hành chính quận chỉ mở vào ngày thường.']]],
    '男の人': ['おとこのひと', 'NAM NHÂN', 'người đàn ông'],
    '右': ['みぎ', 'HỮU', 'bên phải'],
    '信号': ['しんごう', 'TÍN HIỆU', 'đèn giao thông', [['次の信号を左に曲がってください。', 'Đến đèn giao thông tiếp theo thì rẽ trái.'], ['信号が赤の時は渡らない。', 'Đèn đỏ thì không băng qua.']]],
    '二つ目': ['ふたつめ', 'NHỊ MỤC', 'cái thứ hai', [['二つ目の角を右です。', 'Góc thứ hai thì rẽ phải.'], ['二つ目の駅で降りる。', 'Tôi xuống ở ga thứ hai.']]],
    '曲がる': ['まがる', 'KHÚC', 'rẽ, cong', [['あの角を左に曲がります。', 'Tôi rẽ trái ở góc kia.'], ['道が右に曲がっている。', 'Con đường cong sang phải.']]],
    '郵便局': ['ゆうびんきょく', 'BƯU TIỆN CỤC', 'bưu điện'],
    '白い': ['しろい', 'BẠCH', 'trắng'],
    '大きい': ['おおきい', 'ĐẠI', 'lớn'],
    '建物': ['たてもの', 'KIẾN VẬT', 'tòa nhà', [['古い建物がたくさんある町だ。', 'Đó là thị trấn có nhiều tòa nhà cũ.'], ['あの高い建物は何ですか。', 'Tòa nhà cao kia là gì vậy?']]],
    '引っ越し': ['ひっこし', 'DẪN VIỆT', 'chuyển nhà', [['来月、引っ越しをする。', 'Tháng sau tôi chuyển nhà.'], ['引っ越しの手伝いを頼んだ。', 'Tôi nhờ người giúp chuyển nhà.']]],
    '一階': ['いっかい', 'NHẤT GIAI', 'tầng một'],
  },
  grammar: {
    g261201005609: { p: '〜たいです', m: 'muốn…', n: 'Nói điều mình muốn làm. Bỏ ます của động từ rồi thêm たいです. Phủ định: 〜たくないです.', ex: [['日本の料理を作りたいです。', 'Tôi muốn nấu món Nhật.'], ['今日はどこにも行きたくないです。', 'Hôm nay tôi không muốn đi đâu cả.']] },
  },
};
