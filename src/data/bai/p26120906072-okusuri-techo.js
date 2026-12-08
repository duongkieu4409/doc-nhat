// N3 · Dễ · Bệnh viện
const K = 'từ thuần Nhật, không có Hán Việt';
export default {
  passage: {
    id: 'p26120906072', lv: 'N3', diff: 'Dễ', title: 'お薬手帳をもらった', vt: 'Tôi được phát sổ thuốc', genre: 'Bệnh viện',
    paras: [[
      { m: '[先週:せんしゅう]、/[ひどい:ひどい][頭痛:ずつう]が[続いた:つづいた:続く]ので、/[近所:きんじょ]の[内科:ないか]に[行って:いって:行く]きた。', c: ['Tuần trước', 'vì đau đầu dữ dội kéo dài nên', 'tôi đã đến khoa nội gần nhà khám.'], t: 'Tuần trước tôi bị đau đầu dữ dội kéo dài nên đã đến khoa nội gần nhà khám.' },
      { m: '[先生:せんせい]は/[症状:しょうじょう]を[詳しく:くわしく:詳しい][聞いて:きいて:聞く]、/[薬:くすり]を[出して:だして:出す]くれた。', c: ['Bác sĩ', 'hỏi kỹ triệu chứng', 'rồi kê thuốc cho tôi.'], t: 'Bác sĩ hỏi kỹ triệu chứng rồi kê thuốc cho tôi.' },
      { m: '[処方箋:しょほうせん]を[持って:もって:持つ]、/[病院:びょういん]の[近く:ちかく]の[薬局:やっきょく]へ[行った:いった:行く]。', c: ['Cầm đơn thuốc', 'tôi đi đến hiệu thuốc gần bệnh viện.'], t: 'Tôi cầm đơn thuốc đến hiệu thuốc gần bệnh viện.' },
    ], [
      { m: '[薬剤師:やくざいし]さんに/「お[薬手帳:くすりてちょう]はお[持ち:もち]ですか？」と[聞かれた:きかれた:聞く]けど、/[私:わたし]は[持って:もって:持つ]いなかった。', c: ['Dược sĩ hỏi tôi', '"Chị có mang sổ thuốc không ạ?" nhưng', 'tôi không có'], t: 'Dược sĩ hỏi "Chị có mang sổ thuốc không ạ?" nhưng tôi không có.' },
      { m: '[新しく:あたらしく:新しい][作って:つくって:作る]もらったら、/[今:いま]まで[飲んだ:のんだ:飲む][薬:くすり]や/[アレルギー:あれるぎー]の[情報:じょうほう]を[書いて:かいて:書く]おく{ことになった:g8}。', c: ['Khi nhờ làm cho một cuốn mới', 'thì tôi được yêu cầu ghi sẵn các thuốc đã uống đến nay', 'và thông tin dị ứng'], t: 'Khi nhờ làm cuốn sổ mới, tôi phải ghi sẵn các thuốc đã uống đến nay và thông tin dị ứng.' },
      { m: '[薬剤師:やくざいし]さんの[説明:せつめい]によると、/この[手帳:てちょう]があれば、/[他:ほか]の[病院:びょういん]に[行って:いって:行く]も/[飲み合わせ:のみあわせ]を[確認:かくにん]してもらえるそうだ。', c: ['Theo lời giải thích của dược sĩ', 'nếu có cuốn sổ này', 'thì dù đến bệnh viện khác', 'vẫn được kiểm tra xem các thuốc có tương tác không.'], t: 'Theo lời dược sĩ, nếu có cuốn sổ này thì dù đến bệnh viện khác vẫn được kiểm tra xem các thuốc có tương tác với nhau không.' },
    ], [
      { m: '[薬:くすり]は[朝:あさ]と[夜:よる]の[食後:しょくご]に[飲む:のむ]ように[言われた:いわれた:言う]。', c: ['Tôi được dặn uống thuốc sau bữa sáng và bữa tối.'], t: 'Tôi được dặn uống thuốc sau bữa sáng và bữa tối.' },
      { m: '[眠く:ねむく:眠い]なる{ことがある:g261201005615}ので、/[飲んだ:のんだ:飲む][後:あと]は[車:くるま]の[運転:うんてん]をしないでください、と[注意:ちゅうい]された。', c: ['Vì có khi sẽ buồn ngủ nên', 'sau khi uống xin đừng lái xe, tôi được nhắc như vậy'], t: 'Tôi được nhắc là thuốc có thể gây buồn ngủ nên sau khi uống đừng lái xe.' },
      { m: '[手帳:てちょう]は[保険証:ほけんしょう]と[一緒:いっしょ]に、/[財布:さいふ]に[入れて:いれて:入れる]おくことにした。', c: ['Cuốn sổ thì tôi quyết định', 'bỏ vào ví cùng với thẻ bảo hiểm.'], t: 'Tôi quyết định bỏ cuốn sổ vào ví cùng với thẻ bảo hiểm.' },
      { m: '[次:つぎ]からは、/[忘れず:わすれず:忘れる]に[持って:もって:持つ]いこうと[思う:おもう]。', c: ['Từ lần sau', 'tôi nghĩ mình sẽ nhớ mang theo.'], t: 'Từ lần sau tôi sẽ nhớ mang theo.' },
    ]],
  },
  vocab: {
    '頭痛': ['ずつう', 'ĐẦU THỐNG', 'đau đầu', [['頭痛がして薬を飲んだ。', 'Tôi bị đau đầu nên uống thuốc.'], ['頭痛がひどくて寝込んだ。', 'Đau đầu dữ quá nên tôi nằm liệt giường.']]],
    'お持ち': ['おもち', 'TRÌ', 'có, mang (kính ngữ)', [['保険証をお持ちですか。', 'Anh có mang thẻ bảo hiểm không ạ?'], ['傘をお持ちしましょうか。', 'Để tôi cầm ô giúp anh nhé?']]],
    '飲み合わせ': ['のみあわせ', 'ẨM HỢP', 'sự kết hợp khi uống (thuốc, rượu...), tương tác', [['薬の飲み合わせが心配だ。', 'Tôi lo về việc các thuốc uống chung.'], ['お酒との飲み合わせに気をつけて。', 'Hãy cẩn thận khi uống thuốc chung với rượu.']]],
  },
  grammar: {},
};
