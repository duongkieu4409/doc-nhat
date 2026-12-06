// N2 · Dễ · Đọc hiểu JLPT (内容理解・短文): bài viết riêng theo dạng đề
export default {
  passage: {
    id: 'p261207014904', lv: 'N2', diff: 'Dễ', title: '手で書くメモ', vt: 'Ghi chú bằng tay', genre: 'Đọc hiểu JLPT', dang: '内容理解（短文）',
    paras: [[
      { m: '[最近:さいきん]はスマホにメモを[取る:とる][人:ひと]が[多い:おおい]が、/[私:わたし]は/[小さな:ちいさな]ノートに/[手:て]で[書く:かく]{ことにしている:g261201021709}。', c: ['Dạo này nhiều người ghi chú vào điện thoại', 'nhưng tôi', 'ghi chú bằng tay vào cuốn sổ nhỏ', 'như một thói quen cố định.'], t: 'Dạo này nhiều người ghi chú vào điện thoại, nhưng tôi vẫn giữ thói quen ghi tay vào một cuốn sổ nhỏ.' },
      { m: '[書く:かく]のに[時間:じかん]がかかる[分:ぶん]、/[本当:ほんとう]に[必要:ひつよう]なことだけを/[選ぶ:えらぶ]{ようになる:g261201005610}からだ。', c: ['Vì mất thời gian để viết nên', 'chỉ những điều thật sự cần', 'dần dần biết chọn lọc.'], t: 'Vì viết mất thời gian nên ta dần biết chỉ chọn những điều thật sự cần thiết.' },
      { m: 'また、/[後:あと]で[見返した:みかえした:見返す]とき、/[字:じ]の[大きさ:おおきさ]や[書いた:かいた:書く][場所:ばしょ]から/その[時:とき]の[様子:ようす]を/[思い出せる:おもいだせる:思い出す]ことも[多い:おおい]。', c: ['Ngoài ra', 'khi xem lại sau này', 'từ cỡ chữ hay chỗ đã viết', 'có thể nhớ lại tình hình lúc đó', 'là chuyện thường gặp.'], t: 'Ngoài ra, khi xem lại sau này, nhìn cỡ chữ hay chỗ viết là tôi thường nhớ lại được tình hình lúc đó.' },
      { m: '[便利:べんり]さでは、/スマホに{はかなわない:g2612070149002}だろう。', c: ['Về mặt tiện lợi', 'chắc là không địch lại điện thoại.'], t: 'Về độ tiện lợi, chắc chắn là không sánh được với điện thoại.' },
      { m: 'だが、/[書く:かく]という[手間:てま]がある{からこそ:g2612070149003}、/[記憶:きおく]に[残る:のこる]/のではないか。', c: ['Tuy vậy', 'chính vì có công đoạn viết', 'mới in vào trí nhớ', 'phải chăng như vậy?'], t: 'Nhưng chính vì có công đoạn viết tay nên ghi chú mới đọng lại trong trí nhớ, phải không?' },
    ]],
    qs: [
      {
        q: '筆者が手で書くメモを使い続けている理由として、合うものはどれか。', qv: 'Đâu là lý do hợp với việc tác giả tiếp tục dùng ghi chú viết tay?',
        o: [['スマホより早く書けて、便利だから', 'Vì viết nhanh hơn điện thoại và tiện hơn'],
          ['手間がかかる分、内容を選ぶようになり、後で状況も思い出せるから', 'Vì mất công nên biết chọn nội dung, và sau này còn nhớ lại cả hoàn cảnh'],
          ['スマホは電池がなくなると使えなくなるから', 'Vì điện thoại hết pin là không dùng được'],
          ['ノートのほうが、メモをなくしにくいから', 'Vì sổ tay khó bị mất ghi chú hơn']],
        a: 1, why: 'Đoạn 2 và 3: mất thời gian nên chọn lọc điều cần thiết, và nhìn cỡ chữ, chỗ viết thì nhớ lại hoàn cảnh. Phương án 1 trái với câu 4 (tiện lợi thì điện thoại hơn). Phương án 3 và 4 không được nhắc trong bài.',
      },
    ],
  },
  vocab: {
    '記憶': ['きおく', 'KÝ ỨC', 'ký ức, trí nhớ', [['子どもの頃の記憶はあまりない。', 'Tôi không nhớ nhiều chuyện hồi nhỏ.'], ['書いたほうが記憶に残る。', 'Viết ra thì dễ đọng lại trong trí nhớ.']]],
  },
  grammar: {
    g2612070149002: { p: '〜にはかなわない', m: 'không sánh được với…, không địch nổi…', n: 'Thừa nhận đối phương hơn mình. Đi sau danh từ chỉ người hay vật mà mình thua.', ex: [['料理では、母にはかなわない。', 'Nấu ăn thì tôi không sánh được với mẹ.'], ['体力では若い人にはかなわない。', 'Về thể lực thì không địch nổi người trẻ.']] },
    g2612070149003: { p: '〜からこそ', m: 'chính vì…mới…', n: 'Nhấn mạnh lý do là đúng chỗ đó. Hay dùng khi nói ý kiến của mình.', ex: [['大切だからこそ、丁寧に使いたい。', 'Chính vì quý nên tôi muốn dùng cẩn thận.'], ['失敗したからこそ、学べたことがある。', 'Chính vì từng thất bại nên mới học được điều đó.']] },
  },
};
