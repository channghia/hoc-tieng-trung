# Học tiếng Trung HSK1 đến HSK7–9 bằng luyện nói

Mở: https://channghia.github.io/hoc-tieng-trung/

- 11.000 từ, 3.088 chữ, 593 điểm ngữ pháp theo đề cương HSK 3.0 (2025), chia HSK1 (300 từ), HSK2 (200), HSK3 (500), HSK4 (1.000), HSK5 (1.600), HSK6 (1.800) và HSK7–9 (5.600, đề cương gộp chung ba cấp). Số từ là từ mới của riêng từng cấp.
- Chọn cấp ở đầu tab Bài học. Tiến độ tính riêng từng cấp, Ôn tập gộp mọi cấp đã học. HSK1 đến HSK3 xếp bài theo chủ đề; HSK4 trở lên xếp theo họ chữ (từ cùng chứa một chữ học chung), thẻ từ ghép nghĩa từng chữ thay cho tranh.
- Mỗi bài: Từ mới (nói theo) · Nhớ từ (thấy nghĩa, tự nói) · Mẫu câu · Mặt chữ (phân biệt chữ dễ nhầm).
- Thẻ từ: chạm vào từ mới để xem tranh cảnh nhớ vẽ riêng cho từng từ (cảnh lạ gắn với nghĩa, có ô ghi bộ thủ thật trong chữ) và thứ tự nét từng chữ (hoạt hình viết + từng bước, chấm xanh là chỗ đặt bút).
- Phát âm: thanh điệu, phụ âm đầu (thanh mẫu), vần (vận mẫu), biến điệu và từ HSK1 dễ đọc sai, có mẹo cho người Việt; chạm để nghe, bấm micro để nói theo và chấm, bài Nghe và chọn để phân biệt 4 thanh và các cặp âm dễ lẫn. Nội dung chuyển từ trang Phát âm của app học hát, soạn trong `phat-am.js`. Phần Phụ âm và Vần có hình khẩu hình (mặt cắt khoang miệng: vị trí lưỡi, chỗ chạm, luồng hơi, dây thanh rung; kèm môi nhìn thẳng), vẽ SVG bằng mã trong `khau-hinh.js`; vần ghép hiện chuỗi khẩu hình nối nhau.
- Bài tốt nghiệp 🎓 (sau HSK7–9): đọc văn ngôn trọn vẹn Thanh Tĩnh Kinh, Cứu Khổ Diệu Kinh, Thái Ất Cứu Khổ Hộ Thân Diệu Kinh, Thái Thượng Cảm Ứng Thiên, Đạo Đức Kinh (81 chương), Luận Ngữ (512 đoạn). Phiên âm, âm Hán Việt, chú giải và nghĩa ẩn sẵn, bấm mới hiện. Thi tốt nghiệp: 10 đoạn ngẫu nhiên, mỗi đoạn đọc to một câu, chọn nghĩa cả đoạn, chọn nghĩa một chữ; từ 80% là đỗ.
- Ôn tập cách quãng, tiến độ lưu trên máy.
- Dữ liệu `du-lieu.js` tạo tự động: sửa `cong-cu/nghia.txt`, `cong-cu/ngu-phap.txt` rồi chạy `node cong-cu/tao-du-lieu.js`. Cảnh nhớ soạn trong `cong-cu/hinh.txt`; tranh vẽ bằng mã trong `cong-cu/tranh/`, chạy `node cong-cu/ve-tranh.js` để xuất ra `tranh/` (emoji trong `hinh/` chỉ dùng dự phòng); thêm emoji mới thì chạy `cong-cu/chep-tai-nguyen.js` (xem chú thích đầu tệp).
- HSK2 trở lên: `cap/hsk<cấp>.js` tạo bằng `node cong-cu/tao-cap.js`, app chỉ tải cấp đang học. Nguồn soạn tay trong `cong-cu/`: `tu-2.txt`, `tu-3.txt` (bài, nghĩa, hình, cảnh), `nghia-sua.txt` (nghĩa HSK4 trở lên), `ngu-phap-*.txt` (ngữ pháp), `giong.txt` (chữ dễ nhầm). Sửa `nghia-sua.txt` thì chạy `loc-tu-dien.js` trước (xem chú thích đầu tệp).
- Kinh sách: `kinh/*.js` tạo bằng `node cong-cu/tao-kinh.js` từ `cong-cu/kinh/*.txt` (chữ Hán, nghĩa, chú giải; cách ghi ở đầu tệp mã). Thêm `--soat` để in bảng chữ nhiều âm mà soát. Giao diện trong `kinh.js`.

Nguồn từ vựng và ngữ pháp: đề cương HSK 3.0 (2025), bản số hoá [hsk-2025-data](https://github.com/chelsea6502/hsk-2025-data). Khoảng 280 nghĩa HSK7–9 lấy từ [CVDICT](https://github.com/ph0ngp/CVDICT) (CC BY-SA 4.0), còn lại soạn riêng. Nghĩa cả 11.000 từ đã đối chiếu với một bản dịch độc lập (mô hình Gemini) ngày 29/12/2026; chưa có người bản ngữ duyệt.

Nguồn: hình emoji [Twemoji](https://github.com/jdecked/twemoji) (CC-BY 4.0); thứ tự nét [Hanzi Writer](https://github.com/chanind/hanzi-writer) (MIT) với dữ liệu [hanzi-writer-data](https://github.com/chanind/hanzi-writer-data) từ Make Me a Hanzi (Arphic Public License, `lib/net/ARPHICPL.TXT`).

Nguồn kinh sách: văn bản cổ đối chiếu với [Kanripo](https://github.com/kanripo) (KR1h0004 Luận Ngữ, KR5c0073 Đạo Đức Kinh bản Vương Bật, KR5c0001 Thanh Tĩnh Kinh, KR5f0001 Cảm Ứng Thiên, KR5b0058 và KR5b0035 Cứu Khổ Kinh), đổi sang chữ giản thể, chấm câu. Nghĩa Việt và chú giải soạn riêng. Khoảng 40 chữ hiếm chưa có dữ liệu thứ tự nét.
