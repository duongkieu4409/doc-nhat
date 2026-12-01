// N4 · Trung bình · Điện thoại, đặt chỗ
const K = 'từ thuần Nhật, không có Hán Việt';
export default {
  passage: {
    id: 'p26120111362', lv: 'N4', diff: 'Trung bình', title: '居酒屋の予約', vt: 'Đặt bàn quán nhậu', genre: 'Cuộc sống, điện thoại',
    paras: [[
      { m: '[私:わたし]：「もしもし、/[金曜日:きんようび]の[夜:よる]、/[席:せき]は[空いて:あいて:空く]いますか。」', c: ['Tôi: "Alo,', 'tối thứ sáu', 'quán còn bàn trống không ạ?"'], t: 'Tôi: "Alo, tối thứ sáu quán còn bàn trống không ạ?"' },
      { m: '[店員:てんいん]：「[何人:なんにん]ですか。/[何時:なんじ]ごろがいいですか。」', c: ['Nhân viên: "Đi mấy người ạ?', 'Anh chị muốn khoảng mấy giờ?"'], t: 'Nhân viên: "Đi mấy người ạ? Anh chị muốn khoảng mấy giờ?"' },
      { m: '[私:わたし]：「[5人:ごにん]で、/[7時:しちじ]ごろに/お[願い:ねがい]したいんですが。」', c: ['Tôi: "Năm người', 'khoảng bảy giờ', 'tôi muốn nhờ quán xếp chỗ."'], t: 'Tôi: "Năm người, khoảng bảy giờ, tôi muốn nhờ quán xếp chỗ."' },
    ], [
      { m: '[店員:てんいん]：「[7時:しちじ]は/[満席:まんせき]なので、/[7時半:しちじはん]か[8時:はちじ]でしたら/[大丈夫:だいじょうぶ]です。」', c: ['Nhân viên: "Bảy giờ', 'thì hết chỗ rồi nên', 'bảy rưỡi hoặc tám giờ thì', 'được ạ."'], t: 'Nhân viên: "Bảy giờ thì hết chỗ rồi, nên bảy rưỡi hoặc tám giờ thì được ạ."' },
      { m: '[私:わたし]：「じゃあ、/[7時半:しちじはん]でお[願い:ねがい]します。/お[酒:さけ]は[飲み放題:のみほうだい]にできますか。」', c: ['Tôi: "Vậy thì', 'cho tôi bảy rưỡi.', 'Có thể gọi gói uống thoải mái không ạ?"'], t: 'Tôi: "Vậy cho tôi bảy rưỡi. Có thể gọi gói uống thoải mái không ạ?"' },
      { m: '[店員:てんいん]：「はい、/[2時間:にじかん]で[2000円:にせんえん]です。/お[名前:なまえ]をお[願い:ねがい]します。」', c: ['Nhân viên: "Được ạ,', 'hai tiếng hết hai nghìn yên.', 'Xin cho tôi tên của anh chị."'], t: 'Nhân viên: "Được ạ, hai tiếng hết hai nghìn yên. Xin cho tôi tên của anh chị."' },
    ], [
      { m: '[私:わたし]：「グエンです。/それから、/[一人:ひとり]、/えびのアレルギーが{あるんですが:g261201113601}。」', c: ['Tôi: "Tôi tên Nguyễn.', 'À còn nữa,', 'có một người', 'bị dị ứng tôm ạ."'], t: 'Tôi: "Tôi tên Nguyễn. À còn nữa, có một người bị dị ứng tôm ạ."' },
      { m: '[店員:てんいん]：「かしこまりました。/キッチンに[伝えて:つたえて:伝える]{おきますね:g261201005611}。」', c: ['Nhân viên: "Tôi hiểu rồi ạ.', 'Tôi sẽ báo trước cho nhà bếp."'], t: 'Nhân viên: "Tôi hiểu rồi ạ. Tôi sẽ báo trước cho nhà bếp."' },
      { m: '[私:わたし]：「ありがとうございます。/じゃあ、/[金曜日:きんようび]に[行きます:いきます:行く]。」', c: ['Tôi: "Cảm ơn chị.', 'Vậy thì', 'tối thứ sáu chúng tôi sẽ đến."'], t: 'Tôi: "Cảm ơn chị. Vậy thì tối thứ sáu chúng tôi sẽ đến."' },
    ]],
  },
  vocab: {
    '5人': ['ごにん', 'NGŨ NHÂN', 'năm người'],
    '満席': ['まんせき', 'MÃN TỊCH', 'hết chỗ, kín bàn', [['今日は満席です。', 'Hôm nay hết chỗ rồi ạ.'], ['金曜の夜はどこの店も満席だ。', 'Tối thứ sáu quán nào cũng kín chỗ.']]],
    '7時半': ['しちじはん', 'THẤT THỜI BÁN', 'bảy giờ rưỡi'],
    '酒': ['さけ', 'TỬU', 'rượu', [['お酒は20歳になってからです。', 'Rượu thì phải đủ hai mươi tuổi mới được uống.'], ['今日はお酒を飲まない。', 'Hôm nay tôi không uống rượu.']]],
    '飲み放題': ['のみほうだい', 'ẨM PHÓNG ĐỀ', 'uống thoải mái trong thời gian quy định (gói đồ uống)', [['飲み放題つきのコースにしよう。', 'Chọn suất có kèm uống thoải mái đi.'], ['飲み放題は2時間までです。', 'Gói uống thoải mái giới hạn hai tiếng.']]],
  },
  grammar: {
    g261201113601: { p: '〜んですが', m: '… ạ (nêu tình huống để nhờ vả, hỏi)', n: 'Nói tình huống trước rồi để người nghe đáp lại, nên câu nghe mềm và lịch sự. Dùng nhiều khi gọi điện, nhờ vả, hỏi nhân viên.', ex: [['明日の予約をしたいんですが。', 'Tôi muốn đặt chỗ cho ngày mai.'], ['財布をなくしたんですが、どうしたらいいですか。', 'Tôi bị mất ví, tôi phải làm thế nào ạ?']] },
  },
};
