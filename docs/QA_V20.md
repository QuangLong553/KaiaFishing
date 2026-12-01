# Kaia Fishing V20 — Kế hoạch kiểm thử, lỗi và nghiệm thu

Ngày: 01/12/2026. Bản nền: V19, commit e0cf43e. Phương pháp: đọc luật và mã, tạo test hồi quy trước sửa, kiểm thử module, kiểm thử tích hợp bằng dịch vụ giả lập, thao tác trình duyệt với bản lưu thử riêng, rồi kiểm tra bản triển khai. Các góc nhìn Tester, BA và Dev là vai trò rà soát, không đại diện cho quy trình nội bộ của Gameloft.

## Phạm vi và cách đọc kết quả

Bộ tự động có 79 bài: 45 bài giữ từ V19, 29 bài QA/gameplay V20 và 5 bài tích hợp đồng bộ. File TESTCASES_V20.csv liệt kê từng bài, tiền điều kiện, thao tác, kết quả mong đợi và đường dẫn kiểm thử. Một bài có thể kiểm tra nhiều giá trị biên; số bài không đồng nghĩa số người chơi hoặc phiên thử.

Khi tạo test cho V20, lượt đầu có 11 bài không đạt: gồm các lỗi nền đã tái hiện và những chức năng V20 còn chưa triển khai. Không coi cả 11 là 11 lỗi của V19. Sau sửa, toàn bộ bộ tự động phải đạt trước triển khai.

Kiểm thử UI sử dụng Chrome, viewport desktop 1280×800, dọc 390×844 và ngang 844×390. Fixture chuẩn bị dữ liệu và kết quả thắng chỉ nằm trong trang preview, không đưa vào game triển khai. Ví dụ hoàn tất mẻ thử gọi đúng luồng nhận cá để kiểm tra tiền, sổ loài và nhiệm vụ; không được xem đó là playtest đầy đủ tỷ lệ thắng câu cá tự nhiên.

## Lỗi và điểm cải thiện đã xử lý

| ID | Mức | Tái hiện / ảnh hưởng | Cách giải quyết | Bằng chứng |
|---|---|---|---|---|
| BUG-01 | P2 | Còn đúng 1 mồi đặc biệt; đổi mồi thường trước khi chọn cá | Giữ ID mồi của lượt, chọn cá rồi trừ và đổi mồi cho lượt sau | QA-FISH-01; UI thấy castBait=shrimp, tồn=0, mồi tiếp=normal |
| BUG-02 | P2 | Hàm xây chấp nhận NaN/vô cực/ô lẻ vì vòng lặp không chạy đúng | Kiểm tra tọa độ nguyên hữu hạn và xoay 0/1 trước giao dịch | QA-FARM-01; tiền và cấu trúc bản lưu không đổi |
| BUG-03 | P2 | Thiếu ràng buộc nội thất cần có nhà, thiếu kiểm tra ô trước cửa | Ràng buộc ở lớp luật; đặt không hợp lệ không trừ tiền | QA-FARM-02 |
| BUG-04 | P2 | Mưa chỉ vẽ, luống không ẩm | Tưới các ô đã cuốc theo vụ, không trừ thể lực, không cộng sinh trưởng ngay | QA-FARM-03; UI 3 luống ẩm, thể lực giữ 94 |
| BUG-05 | P3 | Không tưới được đất trống; gieo có thể xóa trạng thái ẩm | Cho tưới đất đã cuốc, gieo giữ ẩm của vụ hiện tại | QA-FARM-04 |
| BUG-06 | P1 | Bản lưu có vị trí giữa hồ hoặc trên vật cản có thể kẹt người chơi | Khôi phục vị trí đất hợp lệ gần nhất | QA-FARM-06 |
| BUG-07 | P2 | Dọn hết cây/đá thì không còn nguồn vật liệu tại trang | Hồi phục có giới hạn theo thời gian thực và bán vật liệu ở chợ | QA-FARM-05/07; UI mua 10 gỗ, 10 đá trừ đúng 85 tiền |
| BUG-08 | P1 | Cache tài khoản mới hơn có thể bị cloud cũ đè; upload lỗi chưa có retry đáng tin cậy | Revision, cache theo user ID, retry và chặn phản hồi tài khoản cũ đến trễ | QA-SAVE-01…07, dịch vụ giả lập |
| BUG-09 | P2 | Cầm dụng cụ, đứng gần NPC ở trang, nhấn E hiện lỗi dụng cụ dù có nhắc E để nói chuyện | E và nút E cảm ứng ưu tiên NPC; Space vẫn dùng dụng cụ | Đã tái hiện UI trước sửa; sau sửa cầm Cuốc chim + E mở đúng Linh Miêu |
| BUG-10 | P1, phát sinh khi thêm V20 | Khung sổ tay rộng 920px trong viewport 390px, nút đóng ra ngoài màn hình | Grid minmax(0,1fr), ràng buộc min-width/max-width, chừa chỗ cho balo/loa | Trước: 920px/viewport 390px. Sau: 376px/390px; ngang 834px/844px, nút đóng không đè loa/balo |
| BUG-11 | P3 | Ba khung thông báo lớn lặp liên tục che mục tiêu | Thu gọn khung, gom thông báo ×N, giới hạn hàng đợi | UI gieo/thu hoạch 3 luống hiện một thông báo ×3 |

QA-INPUT-01 kiểm tra riêng handler Space gốc, không phải bằng chứng Space đã xuyên màn tài khoản trong toàn bộ V19: V19 đã có guard ở upgrade.js. V20 bổ sung kiểm tra ngay tại handler và mở rộng chặn theo modal/cảnh, đồng thời dừng thử thách khi mở sổ/balo. Đây là gia cố, không được báo như một lỗi xuyên tài khoản đã tái hiện ngoài giao diện.

## Nhóm testcase trọng tâm

| Nhóm | Tiền điều kiện và thao tác | Kỳ vọng |
|---|---|---|
| Câu cá | Mồi cuối; cần hỏng; sửa cần đầy; mẻ thường; bóng 6/7; bỏ qua hoạt ảnh; bấm kết quả nhiều lần | Đúng mồi, đúng hao hụt, không cộng cá/thưởng hai lần, phim đúng loài và hướng |
| Đầu vào | Space trong form/sổ/balo; E gần NPC khi cầm dụng cụ; chuyển map khi giữ phím | Không thao tác xuyên modal, không giữ di chuyển sai cảnh, E đúng nhắc tương tác |
| Nông trại | Tọa độ biên/NaN; nước/vật cản; cửa nhà; thiếu tài nguyên; tưới trước gieo; mưa; qua vụ; thu hoạch; mua/thu hồi | Không trừ sai, không chín ngay, không nhân tài nguyên khi dưỡng sức liên tục |
| Cổ Lộ | Làn an toàn; tốc độ có trần; nhảy/trượt; ngự kiếm; tạm dừng; rời qua GUI; chạy lại | Phản hồi điều khiển, không chạy ngầm dưới sổ, tiền/progress kết toán đúng một lần |
| Xã hội | Trò chuyện lặp; quà đã mất; thiếu vật phẩm; lời nhờ; quà mốc; qua ngày | Đúng tiêu thụ, đúng điểm, đúng giới hạn ngày và thưởng một lần |
| Hành trình | Chưa đủ mục tiêu; bỏ qua chương; bấm thưởng lặp; tải lại; làm mục tiêu sớm; đường thay thế cá hiếm | Không vượt chương hoặc mất tiến độ, không kẹt bởi RNG |
| Ủy thác | Hoạt động trước mốc; qua ngày chưa nhận; nhận lặp; nhận đủ và sang ngày mới | Không tính lại lịch sử cũ, không mất thưởng chưa nhận, không farm lại bằng reload |
| Lưu | JSON lỗi; cache mới/cloud cũ; upload lỗi; đổi tài khoản; phản hồi cũ đến trễ | Không ghi đè bản mới, không lộ tiến độ tài khoản trước, retry có trần |
| Trình bày | GUI một bộ; sổ trên màn hình hẹp; nút đóng; focus; lớp cảnh, nước, bóng và thời tiết | Không tràn ngang, nút tiếp cận được, giữ hình ảnh và luật V19 |

## Bằng chứng UI đã thực hiện

Luồng mở đầu: bản lưu thử 500 tiền/10 ngọc; trò chuyện Vân Khải; dùng đúng mồi Tôm cuối; hoàn tất luồng nhận Cá Chép; sửa 1 độ bền mất 1 tiền; nhận chương 1 được 80 tiền, 2 ngọc, 5 Mồi Tôm. Kết quả 579 tiền/14 ngọc bao gồm 2 ngọc phát hiện loài mới. Tải lại giữ nguyên tiền, chương arrival đã nhận và chuyển sang garden; không nhận lại thưởng arrival.

Luồng nông trại: cuốc và gieo 3 luống mất tổng 6 thể lực; mưa tưới cả 3, không giảm thêm thể lực, sinh trưởng vẫn 0. Mua 10 gỗ/10 đá mất 85 tiền. Dưỡng sức sang vụ mới rồi thu 3 Cà Rốt; thể lực 97. Gặp Linh Miêu, Đào Nương để đủ 3 người; nhận chương 2 được 150 tiền, 12 gỗ, 6 đá, 3 Linh Mạch, 2 Linh Thảo. Kết quả 644 tiền, 34 gỗ, 24 đá, 6 hạt Linh Mạch, 2 hạt Linh Thảo; chuyển sang chương home.

## Điều kiện chưa được coi là đã đạt

Chưa chạy hai tài khoản thật ở hai máy cùng lúc, chưa thử ngắt mạng vật lý trên thiết bị người dùng, chưa xác nhận âm thanh đầu ra YouTube, chưa kiểm tra Safari/iOS/Android thật hoặc chạy tải nhiều người. Retry/đổi tài khoản được kiểm tra bằng dịch vụ giả lập, không thay thế nghiệm thu mạng thật. Chưa có playtest nhóm để khẳng định nhịp chơi cân bằng hoặc thời lượng phiên. Phần logic hoàn thành cả sáu chương được kiểm tra tự động; UI tập trung các luồng xuyên hệ thống và điều kiện mới.

## Cách chạy lại

Chạy `node --test tests/*.cjs` tại gốc dự án. Không có phụ thuộc cài thêm cho bộ test. Các fixture v20-qa chỉ ở môi trường preview; không nằm trong repository và không được triển khai. Báo cáo không cam kết game không còn lỗi; chỉ xác nhận các phạm vi có bằng chứng ở trên và bảng kết quả cuối cùng.


## Kết quả kiểm tra bổ sung trước phát hành

Bản dọc sau sửa đo cửa sổ 376px trong viewport 390px, không còn tràn ngang toàn dialog; nút Đóng nằm trong khung và tách khỏi balo/loa. Bản ngang đo 834px trong viewport 844px, nội dung cuộn được. Khi cầm Cuốc chim ở cạnh Linh Miêu, nhấn E đã mở đúng hội thoại thay vì thao tác đất.

Bảng ủy thác thử có đủ điều kiện nhận: nhận việc câu cá tăng tiền từ 644 lên 704, nút nhận của việc đó biến mất và dòng đổi sang Đã nhận thưởng. Kiểm tra module đã xác nhận reload và qua ngày không nhận trùng. Lượt Cổ Lộ đang chạy được mở sổ ngay trong game: chỉ số giữ nguyên 46 m khi chuyển các trang của sổ, rồi kết toán khi rời qua GUI. Chỉ đường ở chương cuối đưa đúng tới minigame linh trùng và khai khoáng; chương cuối được mở bằng fixture, không được báo như đã chơi xong toàn tuyến trong UI.

Phát hiện thêm ở minigame cũ: class flex/inline-block làm phần tử hidden vẫn hiện, và nút quay lại cũ nằm dưới GUI chung. Bổ sung quy tắc ẩn đúng thuộc tính hidden, bỏ nút quay lại trùng và chừa khoảng GUI chung; cảnh rừng/khoáng dùng canvas hiện có. Tài nguyên hồi phục cũng được kiểm tra không mọc lên lối đá/công trình bước qua được (QA-FARM-08).


Kiểm tra kinh tế bổ sung: chăm pet hai lần liên tiếp chỉ tăng tiền từ 705 lên 770 một lần; lần sau hiển thị chờ 30 giây. Cooldown lưu theo pet và được kiểm tra sau serialize/deserialize. Nút nghỉ cũ không còn xóa số lượt đã dùng cùng ngày (QA-FISH-03). Đây là hai đường tạo tiền/lượt vô hạn đã được đóng. Kiểm tra đầu vào giữ lại Space trên nút câu cá để kéo lực, đồng thời không chặn thao tác Space/Enter tự nhiên trên nút giao diện khác.


Kết quả cuối trước triển khai: 79/79 bài tự động đạt. Kiểm tra cú pháp mọi module/script HTML và đường dẫn tài nguyên cục bộ đạt. QA-SAVE-08 còn kiểm tra lỗi quota đồng thời lỗi mạng: giao diện không báo sai đã lưu trên máy, giữ trạng thái cần retry. Kiểm tra UI sau sửa minigame không còn phần tử hidden hiện bằng class flex/inline-block. Các giới hạn nghiệm thu nêu trên vẫn áp dụng.


Kiểm tra trên game đã triển khai phát hiện mở sổ từ sảnh trả focus về klCanvas. Đã sửa cầu nối GUI để giữ focus trong dialog và đưa Tab trở lại sổ nếu focus rời ngoài. Có testcase QA-INPUT-04; bản sửa cache-bust shared-gui.js/journey.js để người chơi nhận đúng mã mới.
