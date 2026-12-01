# V21 — Bộ cá từ as.zip

61 loài riêng biệt được lấy từ 52 ảnh JPG trong `as.zip` (44 ảnh khác nhau, 8 bản trùng byte). Bốn ảnh đầu là bảng ghép tám loài; các ảnh riêng trùng loài chỉ dùng làm nguồn chất lượng tốt hơn, không thêm loài trùng. Giữ 20 món rác thải hiện có; không giữ loài cá cũ trong danh mục câu.

Ảnh được tách nền bằng công cụ chỉnh ảnh tích hợp, mỗi loài một lần xử lý, giữ màu và hình dáng theo ảnh người dùng. Cắt sát alpha, giới hạn 900×650, chừa 6 px quanh vây/râu/đuôi và chuyển WebP 88. Tổng sprite 4.36 MB. Tất cả 61 sprite đã kiểm tra hình và alpha; không đưa poster, chữ, nền hồ hay giao diện điện thoại vào game. Nguồn, SHA-256 và câu lệnh xử lý nằm trong `assets/v21/provenance.json`; SHA-256 sprite trong `sprites.json`.

Thẻ Cá hiển thị 61 loài, xếp Thường → Khá hiếm → Hiếm → VIP → Huyền thoại → Sử thi → Thần thoại → Chí tôn. Hai mươi món rác có thẻ Rác riêng và vẫn xếp tăng kích thước. Trong mỗi bậc xếp tăng theo bóng, kích thước tối đa, tên. Giữ ô chưa khám phá màu tối và tên ???. Ô đã khám phá dành riêng khoảng cho ảnh và hai dòng tên, tránh chữ bị ép mất trên màn hình nhỏ.

| Bóng | Số loài |
| --- | ---: |
| 1 | 3 |
| 2 | 6 |
| 3 | 13 |
| 4 | 17 |
| 5 | 8 |
| 6 | 10 |
| 7 | 4 |

Mỗi vùng câu đều có cá thường và cá lớn vào cả ngày và đêm. Mức tăng một điểm phần trăm cho nhóm bóng 5 trở lên của V18 được giữ. Không yêu cầu cần mini để bắt các loài nhỏ mới.

## Hiệu ứng bóng 6–7

| Cá | Bóng | Hiệu ứng |
| --- | ---: | --- |
| Lươn điện | 6 | Điện quang |
| Chạch Lấu Hoa Báo | 6 | Linh khí xanh |
| Cá sấu hỏa tiễn | 6 | Sóng dâng / trọng lượng lớn |
| Vồ cờ | 6 | Sóng dâng / trọng lượng lớn |
| Piraipa | 6 | Sóng dâng / trọng lượng lớn |
| Hải tượng | 6 | Sóng dâng / trọng lượng lớn |
| Kim Long Quá Bối | 6 | Ánh kim |
| Huyết Long | 6 | Tàn lửa |
| Hắc Long | 6 | Mực tối |
| Angel Koi Fish | 6 | Cánh hoa |
| Bạch Tạng Cự Ngư | 7 | Sóng dâng / trọng lượng lớn |
| Thái Cổ Tầm Ngư | 7 | Sóng dâng / trọng lượng lớn |
| Black Devil Fish | 7 | Đèn nhử |
| Ma Ngư Vực Thẳm | 7 | Vực thẳm |

Mười bốn loài lớn dùng chính sprite của loài đó. Người câu ở bờ trái, cá quay đầu sang trái. Nhịp gồng → trồi nước → quẫy → kéo về bờ có màu, tốc độ uốn thân và hạt riêng; điện chỉ dành cho Lươn điện. Bỏ qua hoặc kết thúc hiệu ứng không nhân đôi cá hoặc thưởng. Chế độ giảm chuyển động dùng phần hiện cá ngắn.

## Bản lưu và kiểm tra

104 ID cá cũ được ánh xạ sang loài mới, gộp tổng lượt bắt và vương miện, chuyển kích thước theo khoảng cũ/mới. Lưu bản ghi gốc trong `fishLegacy.book`; giữ UID, giá bán vật phẩm đã có, tiền, kim cương và các phần tiến trình khác. Chuyển đổi chạy một lần; tài khoản online được đánh dấu cần đồng bộ bản chuyển đổi.

`node --test tests/*.cjs`: 86/86 đạt, gồm bảy ca mới về đủ loài/alpha/hash, thứ tự bộ sưu tập, chuyển balo/hồ/sổ, toàn bộ ID cũ, nguồn sinh cá ngày/đêm, cùng sprite trên mọi chỗ hiển thị và render 14 hiệu ứng lớn với tọa độ hữu hạn. Kiểm tra giao diện: 61/61 ảnh được tải trong sổ, đủ tám nhóm cá hiếm đúng thứ tự và thẻ Rác riêng, cá bóng 7 trên dọc, lươn điện bóng 6 trên ngang, nhận cá không nhân đôi, giữ đồ và tiền khi tải bản lưu cũ. Fixture kiểm tra chỉ ở preview, không đưa lên bản chơi.

Danh sách đầy đủ ở `docs/FISH_V21.csv`. Việc cân bằng xác suất sau thay toàn bộ quần thể cần thời gian chơi dài hơn; các kiểm thử kiểm tra tính hợp lệ và giữ bonus một điểm phần trăm.
