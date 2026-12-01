// N4 · Trung bình · Phòng hành chính
const K = 'từ thuần Nhật, không có Hán Việt';
export default {
  passage: {
    id: 'p26120106074', lv: 'N4', diff: 'Trung bình', title: '年金の支払いが大変で', vt: 'Đóng tiền lương hưu vất vả quá', genre: 'Phòng hành chính',
    paras: [[
      { m: '[私:わたし]は[日本:にほん]の[大学:だいがく]に[通って:かよって:通う]いる[留学生:りゅうがくせい]です。', c: ['Tôi là du học sinh đang học ở một trường đại học Nhật'], t: 'Tôi là du học sinh đang học ở một trường đại học Nhật.' },
      { m: '[先月:せんげつ]、/[国民年金:こくみんねんきん]の[紙:かみ]が[家:いえ]に[届きました:とどきました:届く]。', c: ['Tháng trước', 'giấy báo lương hưu quốc dân gửi đến nhà tôi'], t: 'Tháng trước, giấy báo lương hưu quốc dân gửi đến nhà tôi.' },
      { m: '[毎月:まいつき]の[金額:きんがく]は[約:やく][1万7000円:いちまんななせんえん]で、/[私:わたし]には[高い:たかい]です。', c: ['Số tiền mỗi tháng khoảng 17.000 yên', 'với tôi thì đắt'], t: 'Số tiền mỗi tháng khoảng 17.000 yên, với tôi thì đắt.' },
    ], [
      { m: '[友達:ともだち]に[話したら:はなしたら:話す]、/「[区役所:くやくしょ]で[免除:めんじょ]の[相談:そうだん]ができる{と思う:とおもう:g261201005607}よ」と[教えて:おしえて:教える]{くれました:g261201005612}。', c: ['Khi tôi kể với bạn', 'bạn bảo: "Mình nghĩ là có thể nhờ tư vấn xin miễn đóng ở ủy ban phường đấy"'], t: 'Khi tôi kể với bạn, bạn bảo: "Mình nghĩ là có thể nhờ tư vấn xin miễn đóng ở ủy ban phường đấy."' },
      { m: '[今日:きょう]、/[区役所:くやくしょ]の[窓口:まどぐち]へ[行きました:いきました:行く]。', c: ['Hôm nay', 'tôi đã đến quầy ở ủy ban phường'], t: 'Hôm nay tôi đã đến quầy ở ủy ban phường.' },
      { m: '[在留:ざいりゅう]カードと[学生証:がくせいしょう]を[見せて:みせて:見せる]、/[事情:じじょう]を[話しました:はなしました:話す]。', c: ['Tôi đưa thẻ lưu trú và thẻ sinh viên', 'rồi kể hoàn cảnh của mình'], t: 'Tôi đưa thẻ lưu trú và thẻ sinh viên rồi kể hoàn cảnh của mình.' },
      { m: '[職員:しょくいん]：「[学生:がくせい]のあなたは、/[学生納付特例:がくせいのうふとくれい]という[制度:せいど]を[使う:つかう]ことができます。」', c: ['Nhân viên nói: "Bạn là sinh viên nên', 'có thể dùng chế độ gọi là hoãn đóng dành cho sinh viên."'], t: 'Nhân viên nói: "Bạn là sinh viên nên có thể dùng chế độ gọi là hoãn đóng dành cho sinh viên."' },
    ], [
      { m: '[今:いま]は[払わ:はらわ:払う]なくてもいいと[分かって:わかって:分かる]、/ほっとしました。', c: ['Biết là bây giờ chưa phải đóng cũng được', 'tôi thở phào'], t: 'Biết là bây giờ chưa phải đóng cũng được, tôi thở phào.' },
      { m: '[卒業:そつぎょう]して[働く:はたらく]ようになったら、/ちゃんと[払い:はらい:払う]{たいです:g261201005609}。', c: ['Khi tốt nghiệp và đi làm', 'tôi muốn đóng đầy đủ'], t: 'Khi tốt nghiệp và đi làm, tôi muốn đóng đầy đủ.' },
    ]],
  },
  vocab: {
    '1万7000円': ['いちまんななせんえん', 'NHẤT VẠN THẤT THIÊN VIÊN', '17.000 yên', [['保険料は1万7000円ぐらいだ。', 'Phí bảo hiểm khoảng 17.000 yên.'], ['家賃が一万七千円上がった。', 'Tiền nhà tăng 17.000 yên.']]],
    '国民年金': ['こくみんねんきん', 'QUỐC DÂN NIÊN KIM', 'lương hưu quốc dân (người sống ở Nhật từ 20 đến 59 tuổi đều phải đóng)', [['国民年金は20歳から払う。', 'Lương hưu quốc dân phải đóng từ 20 tuổi.'], ['国民年金の通知が届いた。', 'Giấy báo lương hưu quốc dân đã gửi đến.']]],
    '免除': ['めんじょ', 'MIỄN TRỪ', 'miễn (không phải đóng)', [['収入が少ないと、保険料が免除されることがある。', 'Khi thu nhập thấp, có khi được miễn phí bảo hiểm.'], ['授業料の免除を申請した。', 'Tôi đã xin miễn học phí.']]],
    '学生納付特例': ['がくせいのうふとくれい', 'HỌC SINH NẠP PHÓ ĐẶC LỆ', 'chế độ hoãn đóng lương hưu dành cho sinh viên', [['学生納付特例を申請すれば、今は払わなくていい。', 'Nếu xin chế độ hoãn đóng dành cho sinh viên thì hiện giờ không phải đóng.'], ['学生納付特例は毎年申請が必要だ。', 'Chế độ hoãn đóng cho sinh viên phải xin lại mỗi năm.']]],
  },
  grammar: {},
};
