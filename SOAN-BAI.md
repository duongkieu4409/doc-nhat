# Luật soạn bài đọc

File này dành cho việc soạn bài tự động mỗi ngày. Người soạn đọc hết trước khi viết.

## Người học

Web có 5 cấp N5, N4, N3, N2, N1, mỗi cấp chia Dễ, Trung bình, Khó. Người dùng đọc trên điện thoại, muốn học từ vựng và câu nói dùng hằng ngày ở Nhật, nên mỗi bài phải có nhiều từ mới và mẫu câu mới, khó hơn một chút so với mức ghi trên bài.

## Mỗi lần chạy 5 bài

1. Chạy `node scripts/kiem-tra.mjs`. Dòng "Số bài theo mức" cho biết mỗi mức đã có bao nhiêu bài.
2. Có 15 mức (5 cấp nhân 3 độ khó). Chọn 5 mức đang ít bài nhất, mỗi mức một bài, không lấy hai bài cùng cấp nếu còn cấp khác ít bài hơn. Hai mức bằng nhau thì ưu tiên cấp cao hơn (N1 trước N5), rồi ưu tiên mức khó hơn.
3. Đọc tên và thể loại các bài đã có (`title`, `genre` trong `src/data/bai/*.js` và `src/data/passages.js`) để không trùng chủ đề.

## Độ khó theo cấp

- N5: 6 đến 8 câu ngắn, thể ます và thể thường đơn giản, từ cơ bản về gia đình, mua sắm, nhà ga, đồ ăn, thời gian. Vẫn ghi cách đọc cho mọi kanji.
- N4: 7 đến 9 câu, thể て, 〜たい, 〜たり, 〜と思う, 〜ことがある, chuyện sinh hoạt hằng ngày.
- N3: 8 đến 10 câu, câu ghép hai vế, 〜ようにする, 〜ばかり, 〜はず, chuyện đi làm thêm, thủ tục đơn giản.
- N2 và N1: theo các điều bên dưới.
- Chủ đề thực tế dùng cho mọi cấp. Ở N5, N4 viết đơn giản: ví dụ hỏi đường đến phòng hành chính, nói với nhân viên ngân hàng là mất thẻ.

## Nội dung bài

- 8 đến 12 câu, chia 2 đến 3 đoạn.
- Văn nói của người thật đang kể: nhật ký, giới thiệu quê hương, chuyện công ty, chuyện nhà ở, đi khám bệnh, ngân hàng, mua sắm, hàng xóm, nuôi con, du lịch trong nước, sở thích, tâm sự. Không viết văn báo chí hay văn nghị luận.
- Mỗi lần chạy ít nhất 3 trong 5 bài lấy từ danh sách "Chủ đề thực tế" bên dưới.
- Ngữ pháp: chỉ dùng mẫu hay gặp khi nói chuyện. Không dùng mẫu chỉ có trong văn viết trang trọng (〜ものの, 〜に際して, 〜をもって, 〜べからず...).
- N2 Dễ vẫn phải có ít nhất 15 từ mới cấp N3 đến N2. N1 Khó có thành ngữ, từ ghép N1, câu dài nhiều mệnh đề.
- Bản dịch tiếng Việt viết như phiên dịch viên: đúng ý, tự nhiên, không dịch từng chữ. Không dùng dấu gạch ngang dài.

## Chủ đề thực tế

Đây là những việc người nước ngoài sống ở Nhật hay gặp. Bài nên cho người học từ vựng và câu nói dùng được ngay khi gặp chuyện thật. Mỗi chủ đề có thể viết nhiều bài với tình huống khác nhau.

- Lừa đảo qua điện thoại: giả cảnh sát, giả nhân viên ngân hàng, giả người nhà (オレオレ詐欺), lừa hoàn tiền (還付金詐欺). Cách nhận ra, cách từ chối, gọi cho ai.
- Lừa đảo qua mạng: tin nhắn giả công ty giao hàng, trang web giả ngân hàng, lừa đầu tư, lừa việc làm thêm trên mạng xã hội.
- Tài khoản ngân hàng bị dùng trái phép hoặc bị đóng băng (口座凍結): gọi ngân hàng khóa thẻ, báo cảnh sát, giấy tờ cần chuẩn bị.
- Gọi điện lên cục xuất nhập cảnh (入管): hỏi gia hạn thời hạn lưu trú, đổi tư cách lưu trú, mất thẻ lưu trú (在留カード), xin phép làm thêm (資格外活動許可), báo đổi nơi làm việc.
- Phòng hành chính (市役所, 区役所): chuyển địa chỉ, bảo hiểm y tế quốc dân, thuế cư trú, lương hưu và tiền rút một lần khi về nước.
- Bệnh viện: đặt lịch, kể triệu chứng với bác sĩ, gọi cấp cứu, mua thuốc.
- Công việc: bị nợ lương, làm thêm giờ không được trả, nghỉ phép có lương, hỏi phòng thanh tra lao động.
- Thuế: quyết toán thuế (確定申告), giấy khấu trừ thuế (源泉徴収票).
- Nhà ở: ký hợp đồng thuê, hàng xóm ồn, hỏng điều hòa, trả nhà.
- Động đất, bão: chuẩn bị đồ, đi sơ tán, liên lạc với gia đình.
- Giao thông: va chạm xe đạp, bị phạt, đổi bằng lái.

## Văn nói kiểu truyền hình

Người dùng muốn học từ ngữ người Nhật nói thật ngoài đời, kiểu các chương trình tạp kỹ và phỏng vấn đường phố (月曜から夜ふかし, ナニコレ珍百景...). Không chép lời thoại, phụ đề hay nội dung của chương trình có thật, không dùng tên chương trình hay tên người thật. Tự viết bài mới theo kiểu đó:

- Thể loại `genre: 'Kiểu truyền hình'`. Dạng phỏng vấn người đi đường, khách mời kể chuyện, người dẫn chương trình bình luận, viết thành hội thoại như bài gọi điện.
- Người nói: `[記者:きしゃ]` (phóng viên), `[男性:だんせい]`, `[女性:じょせい]`, `[司会:しかい]`... kèm tuổi hay nghề nếu cần, ví dụ `[会社員:かいしゃいん]`.
- Dùng nhiều văn nói suồng sã có thật: めっちゃ, マジで, ヤバい, ぶっちゃけ, ガチで, 〜じゃん, 〜っすね, 〜みたいな, 〜的な, なんか, てか, 〜っていうか, 〜しちゃう, 〜とく. Có thể có vài câu giọng Kansai (〜やねん, あかん, めっちゃ〜やん) và ghi rõ trong nghĩa là giọng Kansai.
- Chủ đề đời thường: món ăn địa phương lạ, thói quen kỳ cục, chuyện đi làm, tiền lương, chuyện yêu đương, ở trọ, đi nhậu, quê nhà.
- Mỗi từ lóng hay văn nói phải có trong `vocab` với nghĩa tiếng Việt kèm mức độ suồng sã (ví dụ "rất, cực kỳ (văn nói, thân mật)").
- Ở N5, N4 cũng viết được nhưng dùng ít từ lóng hơn.
- Nguồn do người dùng thêm nằm trong thư mục `nguon/` (mỗi file: dòng 1 là link, sau đó là ghi chú; bỏ qua file tên bắt đầu bằng `_`). Mỗi bài kiểu truyền hình chọn một nguồn chưa dùng nhiều, thử đọc tiêu đề và mô tả của link bằng `curl`. Không đọc được thì dựa vào ghi chú. Chỉ lấy chủ đề, tình huống và kiểu nói, không chép câu nào trong nguồn. Ghi link nguồn đã dùng vào trường `src: 'link'` của passage.

Bài kiểu gọi điện thoại thì viết thành hội thoại. Mỗi lượt lời là một câu, tên người nói viết trước bằng dấu hai chấm toàn khổ, ví dụ `[職員:しょくいん]：「...」` hoặc `[私:わたし]：「...」`. Không dùng dấu `:` thường vì dấu này dùng trong cú pháp từ.

Số điện thoại, tên cơ quan và thủ tục phải đúng với thực tế ở Nhật. Chỉ ghi những thứ chắc chắn, ví dụ 110 (cảnh sát), 119 (cứu hỏa, cấp cứu), #9110 (tư vấn cảnh sát không khẩn cấp), 188 (trung tâm tư vấn người tiêu dùng), #7119 (tư vấn có nên gọi cấp cứu hay không, chỉ có ở một số vùng). Không chắc thì không ghi số, chỉ ghi tên cơ quan.

## Cú pháp câu

```
[地元:じもと]            từ kanji kèm cách đọc
[囲まれた:かこまれた:囲む] từ đã chia, phần thứ ba là từ gốc để tra
[くたくた:くたくた]        từ thuần Nhật cũng tra được
{たびに:g2}              mẫu ngữ pháp cách đọc trùng chữ
{甲斐あって:かいあって:g3} mẫu ngữ pháp có kanji
/                       ranh giới giữa các cụm
```

Mỗi câu là `{ m: '...', c: ['nghĩa cụm 1', 'nghĩa cụm 2'], t: 'bản dịch cả câu' }`. Số phần tử trong `c` bằng số dấu `/` cộng một. Nghĩa các cụm ghép liền nhau đọc vẫn phải xuôi.

Số đi với đơn vị đếm viết bằng chữ số, không viết bằng chữ Hán: `[300円:さんびゃくえん]`, `[3時:さんじ]`, `[38度:さんじゅうはちど]`, `[2万円:にまんえん]`. Giữ chữ Hán khi chữ số là một phần của nghĩa: 一番, 一緒, 一人, 二人, 一度, 一つ, 一時的, 十分 (đủ), 第三者. Lệnh kiểm tra sẽ báo chỗ nào cần đổi.

Mọi kanji trong câu phải nằm trong `[...]` hoặc `{...}`. Chữ kana, dấu câu và chữ katakana vay mượn (アパート, カラオケ) được để trơn.

## File bài

Mỗi bài một file `src/data/bai/pSỐ-ten-khong-dau.js`, theo đúng mẫu `src/data/bai/p2-cuoi-tuan.js`:

```js
export default {
  passage: { id: 'p7', lv: 'N1', diff: 'Khó', title: '...', vt: 'tên tiếng Việt', genre: '...', paras: [[...], [...]] },
  vocab: { 'từ gốc': ['cách đọc', 'HÁN VIỆT', 'nghĩa', [['câu ví dụ', 'dịch'], ['câu ví dụ', 'dịch']]] },
  grammar: { g24: { p: '〜mẫu', m: 'nghĩa', n: 'cách dùng', ex: [['câu', 'dịch'], ['câu', 'dịch']] } },
};
```

- Có thể có nhiều lần chạy cùng lúc, nên mã không tăng tiếp từ số lớn nhất. Lấy giờ Nhật lúc bắt đầu chạy dạng `YYMMDDHHmm` (lệnh `TZ=Asia/Tokyo date +%y%m%d%H%M`). Mã bài là `p` + mốc giờ + số thứ tự 1 đến 5, ví dụ `p26120103151`. Mã ngữ pháp mới là `g` + mốc giờ + hai chữ số, ví dụ `g2612010315` + `01` thành `g261201031501`. File đặt tên `pMÃ-ten-khong-dau.js`.
- `vocab` chỉ chứa từ chưa có ở đâu. Từ đã có thì dùng lại, không định nghĩa lại.
- Từ không phải từ cơ bản có đúng 2 câu ví dụ đời thường (câu nói thật, ngắn). Từ cơ bản (私, 山, 食べる...) được bỏ câu ví dụ.
- Âm Hán Việt viết hoa, đúng từng chữ. Chữ do người Nhật tạo (畑, 匂...) ghi "chữ do người Nhật tạo, không có âm Hán Việt". Từ không có kanji ghi "từ thuần Nhật, không có Hán Việt".
- Mẫu ngữ pháp đã có thì dùng lại mã cũ, không tạo mã mới.

## Đẩy lên GitHub khi chạy song song

1. Commit chỉ các file bài mới.
2. `git pull --rebase origin main` để lấy bài của các lần chạy khác.
3. Chạy lại `node scripts/kiem-tra.mjs`. Nếu báo từ hoặc mã ngữ pháp trùng với file của lần chạy khác thì xoá định nghĩa trùng trong file của mình (giữ bản của file kia), commit thêm.
4. `git push origin HEAD:main`. Bị từ chối vì có commit mới thì lặp lại từ bước 2, tối đa 5 lần.

## Kiểm tra trước khi xong

1. `node scripts/kiem-tra.mjs` phải báo `0 lỗi`.
2. `npm run build` phải chạy xong không lỗi.
3. Đọc lại từng câu tiếng Nhật một lần: cách đọc đúng, chia động từ đúng, nghe tự nhiên như người Nhật nói.

## Dịch phụ đề video (tab Xem)

Sau khi xong bài đọc, làm thêm phần này. Mỗi lần dịch tối đa 400 câu.

1. File `src/data/video/*.json` do quy trình GitHub "Lam phu de video" tạo từ link trong `nguon/`. Mỗi câu trong `segs` có `s`, `e` (giây), `m` (cú pháp giống bài đọc: `[chữ:cách đọc:từ gốc]`, cụm chia bằng `/`) và `t` (nghĩa tiếng Việt). Tìm các câu có `t` rỗng hoặc chưa có `c`.
2. Điền `t`: nghĩa tiếng Việt tự nhiên của câu, đọc cả câu trước và sau để hiểu đúng. Câu bị cắt giữa chừng thì dịch phần có.
3. Điền `c`: mảng nghĩa tiếng Việt cho từng cụm của câu, số phần tử đúng bằng số cụm trong `m` (đếm theo dấu `/`), giống trường `c` của bài đọc. Khi người dùng tô một đoạn, web hiện nghĩa các cụm đó thay vì nghĩa cả câu. Nếu sửa chữ trong `m` làm đổi số cụm thì đếm lại.
4. Phụ đề do máy nghe chép lại nên có chữ sai (ví dụ 転倒 thay cho 店頭, 財高値 thay cho 最高値). Thấy chữ sai rõ ràng theo ngữ cảnh và tiêu đề thì sửa luôn trong `m`, giữ đúng cú pháp và cách đọc. Sửa cả cách đọc sai (金 trong tin giá vàng là きん). Không đổi `s`, `e`.
5. File `video-may/<mã>.json` là phụ đề video trong máy người dùng gửi lên (`id`, `name`, `dur`, `segs` không có `t`). Với mỗi file chưa có `src/data/video/<mã>.json` cùng mã: tạo file đó với `{ "id", "title": name, "dur", "src": "local", "cach": "whisper", "segs" }` và điền `t` và `c` như trên. Không xoá file trong `video-may/`.
6. Thêm trường `vocab` vào file video: `{ "từ gốc": ["cách đọc", "HÁN VIỆT", "nghĩa tiếng Việt"] }` cho mọi từ trong phụ đề (chữ Hán, katakana, cả từ ghép như ゲーム機 và từng phần của nó như ゲーム, 機; lấy từ gốc là phần thứ ba trong `[chữ:cách đọc:từ gốc]`, không có thì phần thứ nhất) mà chưa có trong kho từ (src/data/vocab.js và src/data/bai/). Người dùng bôi đen chữ nào thì web tra nghĩa chữ đó trong kho, nên từ càng đủ thì nghĩa càng đúng.
7. Giữ file JSON hợp lệ (`node -e "JSON.parse(require('fs').readFileSync(f))"`), commit chung với bài đọc hoặc riêng với lời nhắn "Dich phu de video".

## Đọc hiểu kiểu đề JLPT (mục Đọc hiểu)

Bài N2 và N1 viết theo dạng phần 読解 của đề JLPT, có câu hỏi trắc nghiệm. Mẫu: `src/data/bai/p26120707001-matsu.js`. Bài tự viết, không chép đề thật hay sách luyện thi.

- File, mã bài, `vocab`, `grammar`, cú pháp câu và cụm giống bài thường. Thêm `genre: 'Đọc hiểu JLPT'`, `dang` (tên dạng bài tiếng Nhật) và `qs` (câu hỏi) trong `passage`. Có `qs` thì bài tự vào mục Đọc hiểu.
- Văn viết đuôi だ・である như bài luận, báo, sách. Thông báo, email công việc dùng です・ます.
- Dạng bài, độ dài, số câu hỏi và mức `diff`:
  - 内容理解（短文）: 200 đến 250 chữ, 1 câu hỏi, `Dễ`. Bài luận ngắn, email, thông báo.
  - 情報検索: thông báo, nội quy, hướng dẫn đăng ký có nhiều điều kiện, 2 câu hỏi, `Dễ`. Câu hỏi bắt tìm đúng điều kiện (ngày, phí, đối tượng).
  - 内容理解（中文）: 450 đến 550 chữ, 3 câu hỏi, `Trung bình`.
  - 統合理解: hai bài ngắn A và B (mỗi bài khoảng 250 chữ) nói về cùng một chuyện với ý kiến khác nhau, 2 câu hỏi (A và B giống/khác nhau ở đâu). Đoạn đầu mở bằng câu `【A】`, đoạn sau mở bằng `【B】`. `Trung bình`.
  - 主張理解（長文）: 900 đến 1100 chữ, 3 hoặc 4 câu hỏi, `Khó`.
- N2 dùng từ, ngữ pháp N2 và chủ đề đời sống, công việc. N1 trừu tượng hơn: xã hội, văn hoá, khoa học, cách nghĩ.
- Câu hỏi theo kiểu đề thật: 筆者によると…, 「…」とあるが、どういうことか, …とは何か, 筆者の考えに合うものはどれか, この文章で筆者が最も言いたいことは何か. Câu hỏi về một chỗ trong bài thì trích đúng chữ trong bài.
- Mỗi câu hỏi: `{ q: 'câu hỏi tiếng Nhật', qv: 'dịch', o: [[lựa chọn, dịch] x4], a: số thứ tự đáp án đúng 0 đến 3, why: 'giải thích tiếng Việt' }`. Đáp án đúng nói lại ý trong bài bằng từ khác. Ba lựa chọn sai là bẫy kiểu đề thật: lấy chữ có trong bài nhưng sai ý, nói quá, nói ngược, hoặc đưa ý bài không có. `why` chỉ ra câu nào trong bài cho đáp án và vì sao từng bẫy sai.
- Đáp án đúng rải đều các vị trí １ đến ４, không dồn vào một số.
- Câu hỏi, lựa chọn không có cú pháp `[...]`, viết chữ thường.
