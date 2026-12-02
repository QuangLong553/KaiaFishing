# Ảnh và nhân vật V23

Nhân vật dùng 18 frame WebP mới: `assets/v23/hero/0.webp` đến `8.webp` và `assets/v23/hero-female/0.webp` đến `8.webp`. Mỗi bộ có ba hướng (trái lật từ phải) và ba dáng đứng/bước. Đầu người, tóc dài, đạo bào trắng–ngọc, ngọc bội và kiếm sau lưng; cùng một renderer dùng ở sảnh, các vùng đi bộ, bến câu, nông trại, Cổ Lộ và màn kéo cá. Trang phục đã mua và ID bản lưu được giữ.

Prompt nhân vật: “Transparent 3×3 sprite atlas, consistent adult human xianxia sword cultivator in ivory and teal hanfu, long dark hair and jade crown, sword and jade pendant. Columns front/back/right; rows idle and two alternating walking poses. Full body, equal cells, consistent feet baseline, crisp detailed pixel art, no text, animal heads or scenery.” Bộ nữ dùng atlas nam làm tham chiếu để giữ tỷ lệ và phong cách. Tạo bằng công cụ tạo ảnh tích hợp, sau đó cắt frame và mã hóa WebP.

## Cá Kaggle / QUT

Nguồn: [Fish Species Image Data trên Kaggle](https://www.kaggle.com/datasets/sripaadsrinivasan/fish-species-image-data), phiên bản dữ liệu 1, do Sripaad Srinivasan đăng lại bộ QUT Fish. Trang dự án gốc: [QUT Centre for Robotics — Fish images](https://open.qcr.ai/dataset/fish-image/). Công trình nguồn: K. Anantharajah và cộng sự, “Local inter-session variability modelling for object classification,” WACV, 2014.

Kaggle khai báo giấy phép [Creative Commons Attribution-ShareAlike 3.0](https://creativecommons.org/licenses/by-sa/3.0/). Các sprite cá dẫn xuất giữ ghi công Kaggle/QUT và được cung cấp theo cùng giấy phép. Những tệp mã và tài sản cũ khác giữ điều kiện sẵn có của chúng.

Chỉ mục tải về có 483 nhãn. Loại ảnh `bathylagichthys_greyae` vì điều kiện nguồn đánh dấu `rubbish`, và loại nhãn `lutjanus_semicinctus_quoy` trùng `lutjanus_semicinctus`. Bổ sung 481 mục cá vào 61 mục V21, tổng 542 mục trong bộ sưu tập cá, không tính rác. Đây là số mục trong game theo nhãn nguồn; không coi là một danh lục phân loại sinh học đã kiểm chứng. Bốn mã ảnh không có tên loài được đặt tên trong game: Lục Sa Điệp Ngư, Bạch Đới Kỳ Ngư, Xích Vân Linh Ngư, Ngân Diệp Du Ngư.

Tên khoa học lấy từ nhãn/tên tệp nguồn. Phân bóng, độ hiếm, kích thước, giá, thời gian và địa điểm câu là thông số cân bằng gameplay. Cá lớn mới có 23 mục bóng 6–7. Các loài cùng nhóm độ hiếm/bóng chia tỷ trọng thay vì nhân xác suất theo số ảnh; sau đó vẫn áp dụng cộng 1 điểm phần trăm cho bóng 5 trở lên.

Mỗi ảnh được xử lý riêng bằng công cụ tạo ảnh tích hợp: giữ hình cá và hoa văn nguồn, tách nền, khôi phục đầu vây bị cắt và giữ đủ thân/đuôi. Sau đó cắt sát phần cá với viền trong suốt nhỏ, chuẩn hóa đầu sang phải cho renderer hiện tại và mã hóa WebP. Màn kéo cá lật về trái. Ảnh nhỏ dùng giới hạn 480 hoặc 640 px; bóng 6–7 dùng tối đa 900 px. Bộ sưu tập tải ảnh khi cần.

Tệp cá nằm tại `assets/v23/fish/`. [catalog.json](assets/v23/catalog.json) chứa tên, nhãn nguồn, bóng/độ hiếm và đường dẫn từng ảnh; [sprites.json](assets/v23/sprites.json) chứa tên tệp gốc, SHA-256, hướng đầu trước xử lý, kích thước, mép cắt, dung lượng và prompt cho từng sprite. [excluded.json](assets/v23/excluded.json) lưu hai mục loại. Giữ các bản kê này đi cùng ảnh khi phân phối.

Prompt tách ảnh: “Isolate this exact {sourceLabel} specimen from its photograph. Preserve the reference anatomy, colors, patterns, scales, fins and tail. One full-body fish facing left, genuine transparency and a small clear margin. Restore only clipped fin tips. No water, photographic background, objects, text, border, cast shadow or decorative additions.” Các ngoại lệ hướng đầu được đánh dấu từ kiểm tra trực quan; quá trình đóng gói chỉ lật khi cần.

## Kiểm tra trước phát hành

`node --test tests/*.cjs` kiểm tra cả 61 cá cũ, 481 mục mới, tính toàn vẹn WebP/alpha/hash, thứ tự bộ sưu tập qua nhiều trang, lưu tiến trình, đường đi qua cổng, tỷ lệ bóng lớn và hiệu ứng kéo cá. `scripts/build-v23-fish.py --require-complete` chặn đóng gói thiếu ảnh. Các batch ảnh còn được xem trực tiếp để phát hiện nền sót, vây cắt và hướng đầu ngược.
