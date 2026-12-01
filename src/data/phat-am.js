// Dữ liệu tab Luyện phát âm
// Trọng âm theo giọng Tokyo chuẩn: a = số mora trước chỗ giọng rơi xuống
// a = 0: thấp rồi cao, trợ từ sau vẫn cao; a = 1: cao rồi thấp; a = n: lên cao, rơi sau mora thứ n
export const ACCENT = [
  { k: 'はし', items: [
    { w: '箸', a: 1, m: 'đôi đũa', s: '箸で食べます。', t: 'Ăn bằng đũa.' },
    { w: '橋', a: 2, m: 'cây cầu', s: '橋を渡ります。', t: 'Đi qua cầu.' },
    { w: '端', a: 0, m: 'mép, rìa', s: '端に座ります。', t: 'Ngồi ở mép.' },
  ] },
  { k: 'あめ', items: [
    { w: '雨', a: 1, m: 'mưa', s: '雨が降っています。', t: 'Trời đang mưa.' },
    { w: '飴', a: 0, m: 'kẹo', s: '飴をなめます。', t: 'Ngậm kẹo.' },
  ] },
  { k: 'かき', items: [
    { w: '牡蠣', a: 1, m: 'hàu', s: '牡蠣を食べます。', t: 'Ăn hàu.' },
    { w: '柿', a: 0, m: 'quả hồng', s: '柿を食べます。', t: 'Ăn quả hồng.' },
  ] },
  { k: 'かみ', items: [
    { w: '神', a: 1, m: 'thần, chúa', s: '神に祈ります。', t: 'Cầu nguyện thần linh.' },
    { w: '紙', a: 2, m: 'giấy', s: '紙に書きます。', t: 'Viết lên giấy.' },
  ] },
  { k: 'いま', items: [
    { w: '今', a: 1, m: 'bây giờ', s: '今、行きます。', t: 'Tôi đi ngay đây.' },
    { w: '居間', a: 2, m: 'phòng khách', s: '居間で休みます。', t: 'Nghỉ ở phòng khách.' },
  ] },
  { k: 'さけ', items: [
    { w: '鮭', a: 1, m: 'cá hồi', s: '鮭を焼きます。', t: 'Nướng cá hồi.' },
    { w: '酒', a: 0, m: 'rượu', s: '酒を飲みます。', t: 'Uống rượu.' },
  ] },
  { k: 'はな', items: [
    { w: '花', a: 2, m: 'hoa', s: '花がきれいです。', t: 'Hoa đẹp quá.' },
    { w: '鼻', a: 0, m: 'cái mũi', s: '鼻が高いです。', t: 'Mũi cao.' },
  ] },
  { k: 'きる', items: [
    { w: '切る', a: 1, m: 'cắt', s: '野菜を切る。', t: 'Cắt rau.' },
    { w: '着る', a: 0, m: 'mặc (áo)', s: 'シャツを着る。', t: 'Mặc áo sơ mi.' },
  ] },
  { k: 'かう', items: [
    { w: '飼う', a: 1, m: 'nuôi (con vật)', s: '犬を飼う。', t: 'Nuôi chó.' },
    { w: '買う', a: 0, m: 'mua', s: 'パンを買う。', t: 'Mua bánh mì.' },
  ] },
  { k: 'かえる', items: [
    { w: '帰る', a: 1, m: 'về nhà', s: '家に帰る。', t: 'Về nhà.' },
    { w: '変える', a: 0, m: 'thay đổi', s: '予定を変える。', t: 'Đổi kế hoạch.' },
  ] },
  { k: 'ひ', items: [
    { w: '火', a: 1, m: 'lửa', s: '火が消えた。', t: 'Lửa tắt rồi.' },
    { w: '日', a: 0, m: 'mặt trời, ngày', s: '日が昇る。', t: 'Mặt trời mọc.' },
  ] },
  { k: 'き', items: [
    { w: '木', a: 1, m: 'cây', s: '木が多い。', t: 'Nhiều cây.' },
    { w: '気', a: 0, m: 'tính khí, tâm trạng', s: '気が強い。', t: 'Tính mạnh mẽ.' },
  ] },
  { k: 'あさ', items: [
    { w: '朝', a: 1, m: 'buổi sáng', s: '朝が早い。', t: 'Dậy sớm (buổi sáng bắt đầu sớm).' },
    { w: '麻', a: 2, m: 'vải lanh', s: '麻のシャツ。', t: 'Áo sơ mi vải lanh.' },
  ] },
  { k: 'しろ', items: [
    { w: '白', a: 1, m: 'màu trắng', s: '白が好きです。', t: 'Tôi thích màu trắng.' },
    { w: '城', a: 0, m: 'lâu đài', s: '城を見に行く。', t: 'Đi xem lâu đài.' },
  ] },
  { k: 'あき', items: [
    { w: '秋', a: 1, m: 'mùa thu', s: '秋が好きです。', t: 'Tôi thích mùa thu.' },
    { w: '空き', a: 0, m: 'chỗ trống', s: '空きがあります。', t: 'Còn chỗ trống.' },
  ] },
  { k: 'はれ', items: [
    { w: '晴れ', a: 2, m: 'trời nắng', s: '明日は晴れです。', t: 'Mai trời nắng.' },
    { w: '腫れ', a: 0, m: 'chỗ sưng', s: '腫れが引いた。', t: 'Chỗ sưng đã xẹp.' },
  ] },
];

// Cặp âm người Việt hay nghe nhầm hoặc đọc nhầm
export const PAIRS = [
  { id: 'dai', name: 'Âm dài', note: 'Kéo dài gấp đôi. Đọc thiếu độ dài là thành từ khác.', items: [
    [{ w: 'おばさん', m: 'cô, dì' }, { w: 'おばあさん', m: 'bà' }],
    [{ w: 'おじさん', m: 'chú, bác' }, { w: 'おじいさん', m: 'ông' }],
    [{ w: 'ビル', m: 'tòa nhà' }, { w: 'ビール', m: 'bia' }],
    [{ w: '雪', r: 'ゆき', m: 'tuyết' }, { w: '勇気', r: 'ゆうき', m: 'can đảm' }],
    [{ w: '鳥', r: 'とり', m: 'con chim' }, { w: '通り', r: 'とおり', m: 'con phố' }],
    [{ w: '主人', r: 'しゅじん', m: 'chồng (tôi)' }, { w: '囚人', r: 'しゅうじん', m: 'tù nhân' }],
  ] },
  { id: 'ngat', name: 'Âm ngắt っ', note: 'Dừng lại một nhịp trước phụ âm sau, như nín hơi.', items: [
    [{ w: '来て', r: 'きて', m: 'hãy đến' }, { w: '切手', r: 'きって', m: 'con tem' }],
    [{ w: '坂', r: 'さか', m: 'con dốc' }, { w: '作家', r: 'さっか', m: 'nhà văn' }],
    [{ w: '音', r: 'おと', m: 'âm thanh' }, { w: '夫', r: 'おっと', m: 'chồng' }],
    [{ w: '居た', r: 'いた', m: 'đã ở' }, { w: '行った', r: 'いった', m: 'đã đi' }],
  ] },
  { id: 'duc', name: 'Âm trong và âm đục', note: 'て với で, か với が: âm đục rung cổ họng.', items: [
    [{ w: '天気', r: 'てんき', m: 'thời tiết' }, { w: '電気', r: 'でんき', m: 'điện' }],
    [{ w: '金', r: 'きん', m: 'vàng' }, { w: '銀', r: 'ぎん', m: 'bạc' }],
    [{ w: '蓋', r: 'ふた', m: 'cái nắp' }, { w: '豚', r: 'ぶた', m: 'con lợn' }],
    [{ w: '柿', r: 'かき', m: 'quả hồng' }, { w: '鍵', r: 'かぎ', m: 'chìa khóa' }],
  ] },
  { id: 'ghep', name: 'ゃ ゅ ょ', note: 'Âm ghép đọc liền một nhịp; viết to (や ゆ よ) là hai nhịp.', items: [
    [{ w: '病院', r: 'びょういん', m: 'bệnh viện' }, { w: '美容院', r: 'びよういん', m: 'tiệm làm tóc' }],
    [{ w: '十', r: 'じゅう', m: 'mười' }, { w: '自由', r: 'じゆう', m: 'tự do' }],
    [{ w: '今日', r: 'きょう', m: 'hôm nay' }, { w: '器用', r: 'きよう', m: 'khéo tay' }],
  ] },
  { id: 'tsu', name: 'つ và す', note: 'つ bật đầu lưỡi như "ts", す chỉ là tiếng gió.', items: [
    [{ w: '月', r: 'つき', m: 'mặt trăng' }, { w: '好き', r: 'すき', m: 'thích' }],
    [{ w: '夏', r: 'なつ', m: 'mùa hè' }, { w: '茄子', r: 'なす', m: 'cà tím' }],
  ] },
];
