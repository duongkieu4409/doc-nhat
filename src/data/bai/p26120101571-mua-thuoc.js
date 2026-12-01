// N5 · Dễ · Bệnh viện (mua thuốc)
const K = 'từ thuần Nhật, không có Hán Việt';
export default {
  passage: {
    id: 'p26120101571', lv: 'N5', diff: 'Dễ', title: '薬局で薬を買う', vt: 'Mua thuốc ở hiệu thuốc', genre: 'Bệnh viện',
    paras: [[
      { m: '[昨日:きのう]から/[頭:あたま]が[痛い:いたい]です。', c: ['Từ hôm qua', 'tôi bị đau đầu'], t: 'Từ hôm qua tôi bị đau đầu.' },
      { m: '[熱:ねつ]はありませんが、/[少し:すこし][寒い:さむい]です。', c: ['Tôi không bị sốt, nhưng', 'hơi thấy lạnh'], t: 'Tôi không bị sốt, nhưng hơi thấy lạnh.' },
      { m: '[病院:びょういん]は[休み:やすみ:休む]でした。', c: ['Bệnh viện hôm nay nghỉ'], t: 'Bệnh viện hôm nay nghỉ.' },
      { m: 'それで、/[薬局:やっきょく]に[行きました:いきました:行く]。', c: ['Vì vậy', 'tôi đã đến hiệu thuốc'], t: 'Vì vậy tôi đã đến hiệu thuốc.' },
    ], [
      { m: '[薬局:やっきょく]の[人:ひと]に/「[頭:あたま]が[痛い:いたい]です」と[言いました:いいました:言う]。', c: ['Tôi nói với người ở hiệu thuốc', '"Tôi bị đau đầu"'], t: 'Tôi nói với người ở hiệu thuốc: "Tôi bị đau đầu."' },
      { m: '[人:ひと]は/「この[薬:くすり]を[飲んで:のんで:飲む]{ください:g261201005608}」と[言いました:いいました:言う]。', c: ['Người đó nói', '"Hãy uống loại thuốc này"'], t: 'Người đó nói: "Hãy uống loại thuốc này."' },
      { m: '[ご飯:ごはん]の[後:あと]に、/[1日:いちにち][3回:さんかい][飲みます:のみます:飲む]。', c: ['Sau bữa ăn', 'mỗi ngày uống ba lần'], t: 'Sau bữa ăn, mỗi ngày uống ba lần.' },
      { m: '[薬:くすり]は/[500円:ごひゃくえん]でした。', c: ['Thuốc', 'giá năm trăm yên'], t: 'Thuốc giá năm trăm yên.' },
      { m: '[早く:はやく]/[元気:げんき]になり{たいです:g261201005609}。', c: ['Tôi muốn nhanh chóng', 'khỏe lại'], t: 'Tôi muốn nhanh chóng khỏe lại.' },
    ]],
  },
  vocab: {
    '1日': ['いちにち', 'NHẤT NHẬT', 'một ngày', [['一日に三回、薬を飲む。', 'Một ngày uống thuốc ba lần.'], ['今日は一日、家にいた。', 'Hôm nay tôi ở nhà cả ngày.']]],
    '3回': ['さんかい', 'TAM HỒI', 'ba lần', [['一日三回、歯をみがく。', 'Một ngày đánh răng ba lần.'], ['この薬は食後に三回飲みます。', 'Thuốc này uống ba lần sau bữa ăn.']]],
    'ご飯': ['ごはん', 'PHẠN', 'cơm, bữa ăn', [['ご飯を食べましたか。', 'Bạn ăn cơm chưa?'], ['晩ご飯は何にしますか。', 'Bữa tối ăn gì đây?']]],
    '500円': ['ごひゃくえん', 'NGŨ BÁCH VIÊN', 'năm trăm yên', [['この薬は500円です。', 'Thuốc này năm trăm yên.'], ['500円でお弁当が買える。', 'Có năm trăm yên là mua được hộp cơm.']]],
    '元気': ['げんき', 'NGUYÊN KHÍ', 'khỏe, khỏe mạnh', [['お元気ですか。', 'Bạn khỏe không?'], ['薬を飲んだら元気になった。', 'Uống thuốc xong tôi khỏe lại.']]],
  },
  grammar: {},
};
