# Học tiếng Trung HSK1 bằng luyện nói

Mở: https://channghia.github.io/hoc-tieng-trung/

- 300 từ, 246 chữ nhận mặt, câu ví dụ theo đề cương HSK 3.0 cấp 1 (2025).
- Mỗi bài: Từ mới (nói theo) · Nhớ từ (thấy nghĩa, tự nói) · Mẫu câu · Mặt chữ (phân biệt chữ dễ nhầm).
- Thẻ từ: chạm vào từ mới để xem tranh cảnh nhớ vẽ riêng cho từng từ (cảnh lạ gắn với nghĩa, có ô ghi bộ thủ thật trong chữ) và thứ tự nét từng chữ (hoạt hình viết + từng bước, chấm xanh là chỗ đặt bút).
- Phát âm: thanh điệu, phụ âm đầu (thanh mẫu), vần (vận mẫu), biến điệu và từ HSK1 dễ đọc sai, có mẹo cho người Việt; chạm để nghe, bấm micro để nói theo và chấm, bài Nghe và chọn để phân biệt 4 thanh và các cặp âm dễ lẫn. Nội dung chuyển từ trang Phát âm của app học hát, soạn trong `phat-am.js`. Phần Phụ âm và Vần có hình khẩu hình (mặt cắt khoang miệng: vị trí lưỡi, chỗ chạm, luồng hơi, dây thanh rung; kèm môi nhìn thẳng), vẽ SVG bằng mã trong `khau-hinh.js`; vần ghép hiện chuỗi khẩu hình nối nhau.
- Ôn tập cách quãng, tiến độ lưu trên máy.
- Dữ liệu `du-lieu.js` tạo tự động: sửa `cong-cu/nghia.txt`, `cong-cu/ngu-phap.txt` rồi chạy `node cong-cu/tao-du-lieu.js`. Cảnh nhớ soạn trong `cong-cu/hinh.txt`; tranh vẽ bằng mã trong `cong-cu/tranh/`, chạy `node cong-cu/ve-tranh.js` để xuất ra `tranh/` (emoji trong `hinh/` chỉ dùng dự phòng); thêm emoji mới thì chạy `cong-cu/chep-tai-nguyen.js` (xem chú thích đầu tệp).

Nguồn: hình emoji [Twemoji](https://github.com/jdecked/twemoji) (CC-BY 4.0); thứ tự nét [Hanzi Writer](https://github.com/chanind/hanzi-writer) (MIT) với dữ liệu [hanzi-writer-data](https://github.com/chanind/hanzi-writer-data) từ Make Me a Hanzi (Arphic Public License, `lib/net/ARPHICPL.TXT`).
