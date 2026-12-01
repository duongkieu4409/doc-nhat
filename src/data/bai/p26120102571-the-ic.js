// N5 · Dễ · Giao thông
const K = 'từ thuần Nhật, không có Hán Việt';
export default {
  passage: {
    id: 'p26120102571', lv: 'N5', diff: 'Dễ', title: 'ICカードを買う', vt: 'Mua thẻ IC', genre: 'Giao thông',
    paras: [[
      { m: '[毎日:まいにち]、/[電車:でんしゃ]に[乗ります:のります:乗る]。', c: ['Mỗi ngày', 'tôi đi tàu điện'], t: 'Mỗi ngày tôi đi tàu điện.' },
      { m: '[切符:きっぷ]を[買う:かう]のは、/[大変:たいへん]です。', c: ['Mua vé giấy', 'thì vất vả'], t: 'Mua vé giấy thì vất vả.' },
      { m: 'だから、/[駅:えき]の[機械:きかい]で/ICカードを[買いました:かいました:買う]。', c: ['Vì vậy', 'ở máy trong ga', 'tôi đã mua thẻ IC'], t: 'Vì vậy tôi đã mua thẻ IC ở máy trong ga.' },
    ], [
      { m: 'はじめに、/[1000円:せんえん]を[入れました:いれました:入れる]。', c: ['Trước hết', 'tôi cho 1000 yên vào máy'], t: 'Trước hết tôi cho 1000 yên vào máy.' },
      { m: 'すぐ、/[機械:きかい]から/カードが[出ました:でました:出る]。', c: ['Ngay sau đó', 'từ máy', 'thẻ chui ra'], t: 'Ngay sau đó, thẻ chui ra từ máy.' },
      { m: '[改札:かいさつ]で、/カードを/ピッとタッチします。', c: ['Ở cổng soát vé', 'tôi chạm thẻ', 'nghe "píp"'], t: 'Ở cổng soát vé, tôi chạm thẻ vào, nghe một tiếng "píp".' },
    ], [
      { m: 'お[金:かね]が[足りない:たりない:足りる]{とき:g261201025701}は、/[駅:えき]でチャージします。', c: ['Khi tiền không đủ', 'tôi nạp thêm ở ga'], t: 'Khi tiền không đủ, tôi nạp thêm ở ga.' },
      { m: 'とても[便利:べんり]ですから、/[皆さん:みなさん]も[使って:つかって:使う]みて{ください:g261201005608}。', c: ['Vì rất tiện', 'mọi người cũng hãy dùng thử nhé'], t: 'Vì rất tiện, mọi người cũng hãy dùng thử nhé.' },
    ]],
  },
  vocab: {
    '切符': ['きっぷ', 'THIẾT PHÙ', 'vé (tàu, xe)', [['切符はどこで買いますか。', 'Mua vé ở đâu ạ?'], ['切符をなくしてしまった。', 'Tôi làm mất vé rồi.']]],
    '大変': ['たいへん', 'ĐẠI BIẾN', 'vất vả, khó khăn'],
    '機械': ['きかい', 'CƠ GIỚI', 'máy móc', [['この機械はお金が入りません。', 'Cái máy này không nhận tiền.'], ['機械の使い方を教えてください。', 'Xin chỉ tôi cách dùng máy.']]],
    '1000円': ['せんえん', 'THIÊN VIÊN', '1000 yên'],
    '改札': ['かいさつ', 'CẢI TRÁT', 'cổng soát vé', [['改札の前で待っています。', 'Tôi đợi ở trước cổng soát vé.'], ['改札を出て右に行ってください。', 'Ra khỏi cổng soát vé rồi đi sang phải.']]],
    '足りる': ['たりる', 'TÚC', 'đủ', [['お金が足りません。', 'Không đủ tiền.'], ['これで足りますか。', 'Chừng này có đủ không ạ?']]],
    '便利': ['べんり', 'TIỆN LỢI', 'tiện lợi'],
    '皆さん': ['みなさん', 'GIAI', 'mọi người, các bạn'],
  },
  grammar: {
    g261201025701: { p: '〜とき(は)', m: 'khi…, lúc…', n: 'Nói tình huống hoặc thời điểm xảy ra việc gì. Đứng sau động từ thể thường hoặc danh từ + の.', ex: [['困ったときは、電話してください。', 'Khi gặp khó, hãy gọi điện cho tôi.'], ['日本に来たとき、まだ日本語が話せなかった。', 'Lúc mới đến Nhật, tôi chưa nói được tiếng Nhật.']] },
  },
};
