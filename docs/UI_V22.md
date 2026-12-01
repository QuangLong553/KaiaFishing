# V22 — Sửa dấu Việt và giao diện chung

Dữ liệu tên Huyền Vân Hồ trong mã ở dạng Unicode NFC. Tiêu đề cũ dùng Georgia/serif phụ thuộc font trên thiết bị; khung thông báo dùng ảnh banner ngang làm viền cắt chín phần, đồng thời thêm tiêu đề, dẫn đến chữ và trang trí chen nhau.

## Thay đổi

`typography.css` đăng ký KaiaText từ Noto Sans và KaiaDisplay từ Noto Serif, mỗi họ có bản thường và đậm. Bốn font WOFF đi kèm giữ đầy đủ chữ Việt, dấu kết hợp, GPOS/GDEF/GSUB và được tải trước. Các màn hình DOM và chữ canvas đều dùng hai họ này. Bỏ Google Fonts và font tiêu đề hệ thống khỏi mã giao diện. Font được phân phối theo SIL OFL 1.1 trong `assets/fonts/OFL.txt`.

`typography.js` chuyển chữ hiển thị về NFC, áp dụng cho chữ DOM thêm hoặc cập nhật sau này và ba lệnh canvas fillText/strokeText/measureText. Không chỉnh giá trị input, textarea, mật khẩu hay nội dung đang soạn. Sảnh và nền nông trại vẽ lại sau khi font sẵn sàng để không giữ chữ vẽ bằng font dự phòng lúc tải.

Thông báo chỉ còn icon và nội dung, giữ status/alert, chống lặp và thời gian tự đóng. Dùng cùng khung panel của UI hiện có; không kéo banner hoa sen thành viền. Nội dung dài tự xuống dòng và tăng chiều cao, không đè lên khung. Thông điệp nông trại dùng cùng loại khung.

GUI chung có background trong suốt, không ảnh nền, không viền và không bóng khối dài. Chữ dùng bóng mảnh để đọc trên cảnh sáng; nút vẫn giữ nền và vùng bấm. Header có pointer-events none, nút có pointer-events auto, nên phần trống không che thao tác map.

## Quy ước để tránh tái diễn

Chữ mới viết ở dạng NFC và dùng KaiaText hoặc KaiaDisplay; với canvas có thể dùng `KaiaTypography.font(size,{display:true,weight:700})`. Thông báo mới gọi `toast(message,type)` hoặc `KaiaUITheme.notice`, không tự thêm tiêu đề hoặc dựng khung banner riêng. Các kiểu chữ cần đủ khoảng cho dấu trên và dưới, tránh ép chiều cao theo chữ Latin không dấu.

Bộ kiểm thử đọc trực tiếp bảng cmap của từng font WOFF, kiểm tra toàn bộ chữ Việt U+1EA0–U+1EF9, các chữ Ă Â Đ Ê Ô Ơ Ư và dấu kết hợp, kèm các bảng định vị dấu. Kiểm tra tự động phát hiện mã nguồn không chuẩn NFC hoặc đưa Georgia/Inter/font mạng trở lại. Có kiểm tra chữ động DOM/canvas, giữ nguyên nội dung đang soạn, thông báo chỉ có nội dung, chống lặp NFC/NFD và tự đóng.

Dựng lại font bằng `python scripts/build-fonts.py`, cần fontTools và fonts-noto-core; có thể truyền thư mục font TTF và file copyright làm hai tham số. Giữ giấy phép khi phân phối và chạy lại `node --test tests/*.cjs`.

## Kết quả kiểm tra

93/93 ca Node đạt. Kiểm tra trong trình duyệt trên 17 khu/map: Sảnh, năm khu câu, sáu khu mở rộng, nông trại, Cổ Lộ và ba hoạt động. Tất cả báo font ready và nền header rgba(0,0,0,0), không lỗi JavaScript trong fixture. Kiểm tra bảng chữ Việt hoa/thường, dữ liệu NFD, chữ canvas, balo, bộ sưu tập, cửa hàng, thông báo ngắn/dài/lặp trên desktop, màn hình dọc và ngang. Đã xác nhận bấm xuyên nền trống tới canvas và các nút GUI vẫn nhận thao tác. Fixture chỉ nằm trong preview.

Các kiểm tra trình duyệt này dùng Chrome của môi trường thử; chưa thay cho kiểm tra trực tiếp trên mọi thiết bị và mọi hệ điều hành.
