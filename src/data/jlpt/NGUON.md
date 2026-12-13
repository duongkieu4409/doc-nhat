Danh sách từ N1, N2 lấy từ https://github.com/jamsinclair/open-anki-jlpt-decks (giấy phép MIT),
dựa trên danh sách JLPT của Jonathan Waller (tanos.co.uk). Đã bỏ từ trùng với N3 trở xuống.
Nghĩa tiếng Việt, âm Hán Việt và câu ví dụ kaiwa do scripts/jlpt.py nhờ Gemini soạn thêm.
Mỗi mục trong n1.json, n2.json: [từ, cách đọc, Hán Việt, nghĩa Việt, nghĩa Anh gốc].

noi.json (dấu ★ "hay dùng khi nói chuyện"): đếm số lần từ xuất hiện trong phụ đề phim và phim truyền hình,
lấy từ https://github.com/hermitdave/FrequencyWords (giấy phép MIT, dữ liệu OpenSubtitles 2018). Tạo bằng scripts/noi.py.
noi-gemini.json: Gemini chấm mỗi từ N1, N2 theo mức hay nói trong đời thường (2, 1, 0), do scripts/jlpt.py làm.
