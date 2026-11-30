# Hướng dẫn dùng web Đọc Nhật Mỗi Ngày

Web chạy được ngay trên máy mà không cần tài khoản. Khi đó từ, câu và ngữ pháp đã lưu chỉ nằm trong trình duyệt đang dùng. Muốn đăng nhập, lưu trên tài khoản và mở bằng điện thoại ở bất kỳ đâu thì làm theo phần 2 đến phần 5. Mọi bước đều dùng gói miễn phí của Firebase (gói Spark), không cần thẻ ngân hàng.

## 1. Chạy thử trên máy

Mở Terminal, chạy lần lượt:

```bash
cd ~/Documents/doc-nhat
```

```bash
npm install
```

```bash
npm run dev
```

Mở trình duyệt vào địa chỉ `http://localhost:5173`. Điện thoại dùng chung mạng Wi-Fi với máy tính thì mở địa chỉ "Network" mà Terminal in ra (dạng `http://192.168.x.x:5173`).

## 2. Tạo dự án Firebase

1. Vào https://console.firebase.google.com, đăng nhập bằng tài khoản Google của bạn.
2. Bấm "Create a project" (hoặc "Add project"), đặt tên, ví dụ `doc-nhat`.
3. Ở bước Google Analytics, tắt đi cho gọn, rồi bấm "Create project".

## 3. Bật đăng nhập bằng email và mật khẩu

1. Trong dự án, mở mục Build, chọn Authentication, bấm "Get started".
2. Ở thẻ "Sign-in method", chọn "Email/Password", bật công tắc đầu tiên, bấm "Save".

Cấp tài khoản cho một người:

1. Vẫn trong Authentication, mở thẻ "Users", bấm "Add user".
2. Nhập email và mật khẩu cho người đó, bấm "Add user".
3. Gửi email và mật khẩu đó cho họ. Web không có nút tự đăng ký, nên chỉ người được bạn cấp mới vào được.

Muốn đổi mật khẩu hay khoá ai đó: ở thẻ "Users", bấm dấu ba chấm cuối dòng của người đó.

## 4. Tạo nơi lưu dữ liệu (Firestore)

1. Mở Build, chọn Firestore Database, bấm "Create database".
2. Chọn vị trí `asia-southeast1 (Singapore)` cho gần Việt Nam, bấm tiếp.
3. Chọn "Start in production mode", bấm "Create".
4. Mở thẻ "Rules", xoá hết chữ trong ô, dán nội dung file `firestore.rules` trong thư mục dự án vào, bấm "Publish". Luật này cho mỗi người chỉ đọc và ghi được sổ của chính mình.

## 5. Nối web với Firebase

1. Bấm hình bánh răng cạnh "Project Overview", chọn "Project settings".
2. Kéo xuống phần "Your apps", bấm biểu tượng `</>` (Web). Đặt tên app, không cần tick Hosting, bấm "Register app".
3. Firebase hiện một đoạn `firebaseConfig`. Giữ trang đó lại.
4. Trong thư mục dự án, chép file `.env.example` thành file mới tên `.env`, rồi điền 4 dòng theo đoạn `firebaseConfig`:

```
VITE_FIREBASE_API_KEY=giá trị apiKey
VITE_FIREBASE_AUTH_DOMAIN=giá trị authDomain
VITE_FIREBASE_PROJECT_ID=giá trị projectId
VITE_FIREBASE_APP_ID=giá trị appId
```

5. Tắt `npm run dev` (bấm Ctrl+C) rồi chạy lại. Web sẽ hiện màn đăng nhập.

Lần đầu đăng nhập, những gì đã lưu trên máy được chép lên tài khoản. Từ lần sau, đăng nhập ở máy nào cũng thấy cùng một sổ.

## 6. Đưa web lên mạng

Chạy lần lượt trong thư mục dự án. Lệnh thứ hai mở trình duyệt để bạn đăng nhập Google.

```bash
npm run build
```

```bash
npx firebase-tools login
```

```bash
npx firebase-tools deploy --project ID_DU_AN
```

Thay `ID_DU_AN` bằng giá trị `projectId` ở phần 5. Xong, Terminal in ra địa chỉ dạng `https://ID_DU_AN.web.app`. Mở địa chỉ đó trên điện thoại. Trên iPhone, bấm nút Chia sẻ rồi "Thêm vào MH chính" để có biểu tượng như một ứng dụng.

Mỗi lần web có bài mới hoặc sửa giao diện, chạy lại lệnh `npm run build` và lệnh `deploy`.

## 7. Thêm bài đọc

Bài nằm trong `src/data/passages.js`, từ vựng trong `src/data/vocab.js`, ngữ pháp trong `src/data/grammar.js`. Mỗi câu viết theo mẫu:

- `[地元:じもと]` là từ kanji kèm cách đọc.
- `[囲まれた:かこまれた:囲む]` là từ đã chia, phần thứ ba là từ gốc để tra nghĩa.
- `{たびに:g2}` là mẫu ngữ pháp, `g2` là mã trong file ngữ pháp.
- Dấu `/` chia câu thành các cụm. Mỗi cụm có một nghĩa trong danh sách `c`, cả câu có bản dịch `t`.
