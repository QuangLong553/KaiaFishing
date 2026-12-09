# Kaia Fishing — Vân Tiêu Giới V24

V24 thêm minimap lớn hơn 75%, đạo đội tối đa 5 người cho cả 6 minigame, kết quả từng lượt/BXH server, nhìn thấy bạn bè câu cá, chat trên đầu ở mọi khu và trang phục tu tiên có lớp chi tiết. Mở **Chơi cùng** để tạo/tham gia phòng; mọi người sẵn sàng rồi chủ phòng bắt đầu. Xem [cách chơi, kiểm thử và triển khai V24](docs/QA-V24.md). Supabase hiện có cần chạy thêm `party.sql` và `party-seed.sql`.

Chạy `index.html` qua một HTTP server để chơi khách. Deploy toàn bộ repository lên Vercel (Framework Preset: Other, không cần build). Đăng nhập và sảnh chat yêu cầu cấu hình riêng:

1. Tạo project Supabase, chạy lại `supabase.sql` (có thể chạy trên DB V2, giữ dữ liệu cũ) trong SQL Editor.
2. Bật Email authentication và **tắt Confirm email**; đặt Site URL là URL Vercel. V3 dùng tên đăng nhập (a–z, 0–9, _) ánh xạ nội bộ sang email kỹ thuật thuộc miền .example, không gửi email thật. Mật khẩu tối thiểu 8 ký tự, xác nhận hai lần khi đăng ký. Tài khoản email cũ có thể nhập email cũ vào ô tên đăng nhập để tiếp tục dùng; tài khoản mới không cần email.
3. Vercel → Settings → Environment Variables: `SUPABASE_URL` là Project URL, `SUPABASE_PUBLISHABLE_KEY` là publishable key hoặc anon key (không dùng service_role). Redeploy.
4. Đăng ký hai tài khoản bằng hai trình duyệt để thử chat và đăng nhập lại để thử lưu tiến trình. Chat tự tải lại mỗi 2,5 giây. Chế độ khách dùng localStorage; tài khoản mới bắt đầu từ đầu. Không lưu mật khẩu trong mã game.

Bóng 4+ giảm trọng số còn 30% cũ, tổng tỷ lệ tối đa 30%. Bóng 6 và 7 có thêm hệ số 0,55 và 0,12. Xác suất đứt dây tăng theo bóng, cần tốt giảm nguy cơ. Bóng 6/7 có rung, sóng và linh khí riêng.

Lưu ý: lưu tiến trình client-side có RLS nhưng chưa chống gian lận điểm số; không dùng hệ thống kinh tế này cho giao dịch thật. Sảnh chat có giới hạn độ dài và tốc độ gửi, chưa có bộ lọc nội dung/quản trị viên. Không có dịch vụ Supabase mặc định vì mỗi triển khai cần project riêng.

V3: 71 vật phẩm câu (20 rác, 16 thường, 12 khá hiếm, 11 hiếm, 12 VIP); bộ sưu tập gồm cả rác và côn trùng, bộ lọc và kỷ lục. Tài khoản mới/khách mới có 10 đá quý; không sửa số dư của người chơi cũ. Không có khôi phục mật khẩu qua email đối với tài khoản tên người dùng; cần quy trình quản trị riêng. Hiệu ứng linh thú bóng 6 và 7 khác nhau; rừng và mỏ quặng dùng canvas, nút quay về câu cá. Các hiệu ứng là đồ họa tự dựng.

## V4
Hư cần được kiểm tra một lần khi quăng câu hợp lệ: 10%, 8%, 6%, 4,5%, 3%, 2%, 1,2%, 0,5%. Không trừ độ bền mỗi lần bắt cá; cần hỏng phải sửa mới dùng lại. Phí sửa bằng 10% giá tiền chuẩn, Kim Long Cần chế tạo dùng giá quy đổi 18.000 tiền (sửa 1.800), Thần Long Cần dùng giá chuẩn 25.000 tiền dù mua bằng đá quý. Đứt dây cá vẫn là cơ chế riêng. Bộ sưu tập ô đen ??? khi chưa khám phá. A/D di chuyển, Space vợt hoặc đập đá; nút cảm ứng vẫn hoạt động. Đập đá tự chọn mạch sáng; canh vùng vàng. SQL V3 có lỗi cú pháp ở trigger, V4 đã sửa, chạy lại file SQL. Nếu /api/config trả URL/key rỗng thì cần cấu hình project Vercel thật, không có tài khoản online giả lập.

### Kết nối Supabase
Game dùng URL và publishable key mặc định của project KaiaFishing, đây là khóa công khai dành cho trình duyệt, được bảo vệ bằng RLS. API /api/config có thể ghi đè bằng cấu hình Vercel khi cần. Không đưa service-role key vào client. Cần tắt Confirm email tại Authentication > Providers > Email để đăng ký bằng username nội bộ.

## V5 — Vân Tiêu Tiên Cảnh
Sảnh multiplayer dành cho tài khoản đăng nhập. WASD/phím mũi tên di chuyển, T mở emote (6 loại), Enter nhập chat, Esc đóng menu/sảnh; điện thoại có D-pad. Tên trên đầu, bong bóng chat 8 giây, bản đồ canvas tự dựng có va chạm. Đồng bộ vị trí với Supabase Postgres Changes và polling dự phòng. Trạng thái quá 25 giây không cập nhật sẽ bị ẩn, rời sảnh xóa trạng thái. Tải và chạy `lobby.sql` sau `supabase.sql` cho project mới. Không cần chạy lại cho project KaiaFishing đã áp migration. Hiện giới hạn hiển thị 100 người, thiết kế cho sảnh nhỏ, không phải kiến trúc MMO.

## V6 — Tiên Đạo
Tab mở balo trong sảnh, Cầm đồng bộ cá trên tay, Khoe gửi bong bóng 8 giây có màu tên theo độ hiếm. Đến cổng trước Vân Tiêu Điện (x 655–945, y 350–445) mới hiện E. Tu luyện minigame thanh linh lực, Space giữ/thả; 90 tiểu cấp. Mỗi cấp giảm 2% tương đối xác suất đứt dây còn lại (hệ số 0,98^cấp), không thay đổi tỷ lệ hư cần hay đứt do thanh căng đạt 100%. Tiến trình lưu trong kaia_saves. Chạy cultivation.sql nếu dùng project Supabase mới. Hiệu ứng cần câu tăng theo cấp. Tiến trình và cá sở hữu vẫn do client lưu, không chống gian lận hoàn toàn.

## V7 — Bách Vật
Quăng cần hợp lệ tính 1 lượt ngay lập tức và kiểm tra hư cần 1 lần. Hủy câu, hụt cá, đứt dây hoặc bắt thành công không tăng thêm lượt. Giữ giới hạn 500 lượt. 30 loài côn trùng (25 mới), nhóm xuất hiện Thường 50%, Khá hiếm 30%, Hiếm 16%, VIP 4%, chia đều trong mỗi nhóm. Bắt được côn trùng vẫn nhận thưởng như trước và giữ mẫu trong balo (không bán mẫu lần nữa); mẫu đã bắt trước đây được khôi phục từ bộ sưu tập. Quặng dùng số nguyên liệu hiện có để cầm/khoe, lịch sử khai thác lưu riêng trong oreBook. Với dữ liệu cũ, lịch sử quặng được suy ra từ mineBook và số quặng hiện có (không đánh dấu 2 đá cường hóa khởi đầu là đã khai thác). Bộ sưu tập và balo sảnh có 3 tab: Cá/Côn trùng/Quặng. K khoe vật phẩm đang cầm, giữ nguyên bong bóng 8 giây, màu tên theo độ hiếm. Tận dụng cột đồng bộ cũ với ID chung và cm=0 cho côn trùng/quặng, không cần migration. Không chống gian lận hoàn toàn vì dữ liệu tiến trình do client gửi.

## V8 — Vạn Tượng
110 trang phục (90 món thuộc 15 chủ đề, 20 món tấu hài), 6 ô đầu/áo/quần/giày/lưng/phụ kiện. Shop trang phục trong Cửa Hàng; Quần áo trong balo chính và Tab trong sảnh. Dùng tiền xanh, mua một lần, mặc/tháo tự do, không buff chỉ số. Trang phục và hào quang 10 cảnh giới được vẽ bằng canvas, đồng bộ outfit qua Supabase. `fashion.sql` dùng cho project mới. Hào quang không xuất hiện với Phàm Nhân. Các mẫu đồ được tạo theo lớp đồ họa và emoji hài hước; không phải sprite ảnh riêng cho 110 món. Tiến trình client-side như các bản trước.

## V8.1
Sửa lỗi scope khiến tab quần áo và cửa hàng thời trang trống; không thay đổi tiền hoặc đồ đã mua. Nhấp mồi làm phao chìm nhẹ, rung, cá nghiêng đầu và tạo gợn nước nhỏ, âm thanh riêng. Cắn thật phao chìm sâu, bắn nước và dấu ! trắng nổi trên đầu nhân vật. Giữ nguyên thời gian phản ứng, xác suất cá, lượt câu, hư cần và đứt dây.

## V8.2 — Độ bền cần câu
Độ bền tối đa = làm tròn 75% giá tiền chuẩn của cần (Kim Long dùng giá quy đổi 18.000). Quăng cần hợp lệ trừ đúng 1 độ bền, kiểm tra gãy ngẫu nhiên như cũ, và gãy bắt buộc nếu độ bền về 0. Lượt gây gãy vẫn tính vào giới hạn câu, không bắt cá. Gãy ngẫu nhiên đưa độ bền về 0. Sửa đầy cần giá 1 tiền mỗi điểm thiếu, kể cả chưa gãy; sửa nhanh cạnh chữ Tốt/Hỏng, chỉ khi không đang thả câu. Bản cũ chuyển cần còn hoạt động sang đầy độ bền mới, cần đã hỏng giữ 0, không đổi số dư. Lưu durVersion=2 để không tự hồi khi tải lại. Không đổi tỷ lệ gãy, câu cá và tu luyện.

## V9 — Thiên Tượng Hải Vực
5 nền Canvas riêng. Đồng hồ Unix chung: 1 giây thực = 1 phút game, 24 phút thực = 24 giờ game. Thời tiết hash theo khung 12 phút thực (06:00/18:00), không roll lại khi tải trang, đổi map. Đồng hồ thiết bị sai có thể lệch. Ngày 30/30/20/15/5% nắng/lặng/gió/mưa/bão, đêm 40/28/22/10% lặng/gió/mưa/bão. Trọng số Hiếm/VIP .8/1/1.1/1.35/1.7 ở bóng 5; chênh lệch ×.4 ở bóng 1–3, ×.75 bóng 4, ×1.25 bóng 6, ×1.5 bóng 7; trần bóng 4–7 30% giữ nguyên. Cá ambient chỉ trang trí. HUD thời tiết/tu luyện/pet. Không migration.

## V9.1 — Gãy cần theo hao mòn
Thay hoàn toàn xác suất gãy cố định 10%–0,5% của các bản trước. Mỗi lượt quăng hợp lệ kiểm tra đúng một lần theo xác suất (độ bền tối đa − độ bền hiện tại)/độ bền tối đa, lấy độ bền trước khi trừ 1 điểm. Đầy cần = 0% gãy ngẫu nhiên; còn 98% = 2%; hết độ bền vẫn gãy bắt buộc. Gãy đưa độ bền về 0, sửa 1 tiền/điểm thiếu như V8.2. HUD và balo hiện xác suất lượt tiếp theo. Giữ nguyên đứt dây, tu luyện, thời tiết và dữ liệu cũ.

## V10 — Linh Thú
Tích hợp 64 sprite người dùng cung cấp, WebP trong 8 gói JS cache được. 18 cá và 6 côn trùng đã có dùng hình mới giữ ID/tên/giá/độ hiếm cũ; 9 cá và 3 côn trùng mới, tổng 80 vật phẩm câu và 33 loài côn trùng. Thêm 1 skin Nữ Kiếm Tiên (850 tiền, ô áo), 111 trang phục. 15 ảnh nguyên bộ hiển thị khi mặc đủ 6 món đồng bộ và làm ảnh tham khảo shop; đồ phối lẻ giữ lớp Canvas, 9 món hài có sprite. Nhân vật nam idle/pull, Shiba trưởng thành, cá/côn trùng được vẽ ảnh trong bắt cá/balo/sưu tập/khoe, boss dùng ảnh theo loài khi có; bóng cá không tiết lộ loài. Tài nguyên chưa có dùng hình cũ. 8 sheet JPG là tài liệu nguồn, không đưa vào runtime. Không thay đổi tiến trình, tỷ lệ gãy cần hay SQL. Sprite tĩnh được chuyển động bằng Canvas, không phải sprite sheet animation từng frame.

## V11 — Vân Tiêu Giới
Sảnh 2400×1560, sân trung tâm, đường lát đá, 10 cổng E dẫn đến 5 vùng câu, tu luyện, Linh Trùng Cốc, Huyền Khoáng Động, Phường Thị, Động Phủ. Đăng nhập/khôi phục session tự vào sảnh. Tọa độ đồng bộ được quy đổi về khung cũ để không đổi SQL. Tham khảo lưới, cổng và va chạm Pixel2D-TuTien, không import mã hoặc dữ liệu của dự án khác. Các vùng hoạt động vẫn dùng gameplay riêng; không phải tất cả là bản đồ multiplayer tự do. Icon SVG menu và hình riêng sáu loại trang phục, ảnh full set chỉ dùng xem bộ/đủ bộ. Bóng cá tăng 36% cả chiều ngang/dọc. Cá hiếm/VIP có hoạt ảnh kéo lên chậm và hạt sáng, cá/côn trùng có lắc/giãy bằng transform; ảnh sinh vật còn thiếu dùng SVG minh họa theo nhóm. Giữ toàn bộ dữ liệu cũ, không đổi kinh tế/độ bền/tỉ lệ bắt.

## V11.1 — Bảy khu đi bộ
Năm khu câu cá, Linh Trùng Cốc và Huyền Khoáng Động có vùng khám phá 1400×960 riêng; đi từ sảnh bằng E, tiếp tục tới bến/điểm hoạt động hoặc cổng về sảnh. `regions.sql` thêm map_id vào bảng vị trí; người chơi chỉ nhìn thấy nhân vật cùng khu, chat vẫn toàn máy chủ. Bản đồ nhỏ hiển thị cổng và vị trí. `regions.sql` cần cho cài đặt Supabase mới, project hiện tại đã migrate. Phường Thị và Động Phủ mở giao diện tương ứng trực tiếp. Bản đồ hoạt động sau khi bấm E vẫn sử dụng minigame gốc.

## V12 — Vạn Cân & Tinh Tú

Giữ 80 vật phẩm cũ, thêm 16 loài Vạn Cân và 28 Tinh Tú Ngư, tổng 124 vật phẩm câu. Đây là danh mục thiết kế cho game; Nhị Thập Bát Tinh Tú là phần mở rộng lấy cảm hứng từ thần thoại. Các ID, vật phẩm, kỷ lục và tiến trình cũ được giữ nguyên.

Bốn bậc mới: Huyền thoại (hồng), Sử thi (cam), Thần thoại (lam ngọc), Chí tôn (tím và hạt sáng đổi màu). Thêm bóng 8–10, trọng số xuất hiện giảm dần, khả năng đứt dây tăng theo bóng; cần, thuộc tính, mồi, pet, thời tiết và tu luyện vẫn áp dụng. Tổng tỷ lệ bóng 4–10 giữ trần 30%. Mọi loài mới đều có vùng câu và khung ngày/đêm hợp lệ; không cần chạy SQL mới.

Khung hình cá trong hoạt ảnh và bảng kết quả tăng theo chiều ngang viewport: bóng 1–9 tương ứng 10–90%; bóng 10 dùng 94% để chừa lề. Chiều cao được giới hạn để thông tin và hai nút Cất/Bán luôn thao tác được trên màn hình hẹp hoặc nằm ngang. Hình giữ tỷ lệ gốc trong khung. Các bậc mới có màu, thời lượng, vòng sáng và tinh trận riêng; có thể bỏ qua bằng chạm, Enter, Space hoặc Esc, và hỗ trợ giảm chuyển động theo cài đặt thiết bị.

Danh mục và hình SVG được khai báo trong `mythos.js`; bố cục kết quả nằm trong `catch-showcase.css`. Balo, sổ tay, bể cá và cầm/khoe trong sảnh sử dụng cùng mã loài và màu độ hiếm.

Đã kiểm tra khởi động game, 124 ID duy nhất, 28 Tinh Tú, dữ liệu và trọng số của 5 vùng ở cả ngày/đêm, giới hạn bóng lớn, cơ chế kéo bóng 8–10 với cần/thuộc tính phù hợp, cất/bán cá, sổ tay và khung kết quả trên desktop, điện thoại dọc và ngang. Phần đồng bộ giữa hai tài khoản chưa được chạy lại trong bản cập nhật này.

## V13 — Bách Yêu Cổ Lộ & Thanh Vân Trang

Thêm hai cổng ở phía nam Sảnh Đạo Hữu: Thanh Vân Trang (x900, y1370) và Bách Yêu Cổ Lộ (x1500, y1370). Đến gần rồi nhấn E. Hai nút vào nhanh trên màn hình câu cá cũng dùng được ở chế độ khách. Các khu mới giữ ví tiền, balo cá và tiến trình đã có; dữ liệu `farm` và `runner` nằm trong bản lưu hiện tại, không cần SQL mới.

Bách Yêu Cổ Lộ là đường chạy ba làn theo góc nhìn phối cảnh. A/D hoặc trái/phải để đổi làn, W/Space hoặc lên để nhảy, S/xuống để trượt; điện thoại hỗ trợ vuốt và nút chạm. Có ba máu, độ khó tăng dần, ba cảnh quan, tiền nhặt trên đường, khiên, nam châm và nhân đôi tiền. Các hàng quái luôn để lại ít nhất một làn trống; quái thấp có thể nhảy qua, quái bay có thể trượt bên dưới, cự thú cần đổi làn. Tiền trong lượt cộng vào ví khi thua hoặc nhấn Về sảnh, cộng một lần duy nhất. P tạm dừng; mất tiêu điểm tự tạm dừng. Bách Yêu Lục hiển thị đủ 100 mẫu: 60 quái trong gói Pixel2D cùng 40 biến thể ghép thêm đầu, mắt, cánh hoặc chân, có tên và dáng riêng.

Thanh Vân Trang là nông trại cá nhân 34×24 ô: WASD/phím mũi tên di chuyển, E/Space hoặc chạm để dùng dụng cụ, M mở chợ và G xây dựng; B mở bộ sưu tập. Có sáu loại hạt, cuốc đất, gieo, tưới, thu hoạch, bán nông sản, chặt cây lấy gỗ và đập đá lấy vật liệu. Mỗi ngày nông trại dài bốn phút thực; ngủ tại chòi/giường chuyển ngày và hồi thể lực. Cây chỉ tăng trưởng qua các ngày đã tưới; vòi tưới tự chăm các luống trong phạm vi hai ô và tính cả thời gian thoát game. Nông trại, cây và công trình tự lưu; khách lưu trên trình duyệt, tài khoản đăng nhập dùng luồng đồng bộ sẵn có.

Xây Nhà Gỗ, Kho Nông Sản, Giếng Ngọc, Vòi Tưới, Hàng Rào, Lối Đá và Đèn Lồng. Chọn vị trí gần nhân vật, nhấn E/chạm để đặt; R xoay. Công trình kiểm tra va chạm và tài nguyên trước khi trừ tiền. Dùng Thu hồi để gỡ và nhận lại nửa gỗ/đá. Sau khi dựng nhà, chọn Tương tác rồi E tại cửa để vào; có giường, rương, bàn, ghế và bếp để bố trí. Nhà nâng được ba cấp qua bảng nghỉ tại giường. Đây là khu nông trại và xây dựng lấy cảm hứng từ Stardew Valley, chưa có toàn bộ hệ thống dân làng, lễ hội hay chăn nuôi của trò chơi đó.

Nạp lại đủ 64 PNG trong `assets(1).zip` thành tám gói WebP, giữ nguyên ID. Nhập thêm 350 sprite/chuỗi khung từ `Pixel2D-TuTien-FULL-SRC(1).zip` vào atlas WebP: quái, cây, nhà, nền, đồ nội thất và nhân vật. Sảnh, các khu đi bộ, cảnh câu cá và cá mới sử dụng thêm hình có sẵn trong hai gói; có cánh hoa, đom đóm, bóng, đèn và lớp cảnh xa. Hai script nhập lại tài nguyên nằm trong `tools/`, nhận đường dẫn ZIP làm tham số; ZIP nguồn không cần đưa lên web.

Cách phát nhạc qua bảng YouTube/file cục bộ của V13 đã được thay bằng nhạc nền tự phát trong V14 bên dưới.

Kiểm tra: `node --test tests/life.test.cjs` gồm 13 trường hợp về 100 ID quái, tài nguyên ảnh, trồng/tưới/ngủ/thu hoạch/bán, tăng trưởng khi thoát game, chi phí và va chạm công trình, giữ dữ liệu cũ, đường chạy có lối thoát, né theo loại quái và thưởng một lần. Đã kiểm tra giao diện và thao tác trên trình duyệt: vào hai khu, bắt đầu chạy, đổi làn/nhảy, sổ 100 quái, mua/gieo/tưới/ngủ, dựng nhà, vào nội thất, tải lại giữ tiến trình và bố cục 390px. Trình phát YouTube tải đúng tên bài và có điều khiển; không xác nhận được âm thanh đầu ra trong môi trường kiểm tra. Chưa chạy lại phiên hai tài khoản online trong bản cập nhật này. Tiến trình và thưởng vẫn là logic phía client như bản cũ, không phải hệ thống chống gian lận cho game thương mại.


## V14 — Giao diện assets & nhạc tự phát

Balo, Phường Thị, Linh Cần Các, Pháp Y Các, bộ sưu tập, tài khoản/chat, bảng kết quả câu cá, bảng nông trại/xây dựng và đường chạy dùng chung hệ giao diện tím–vàng từ gói Pixel2D đã gửi. 38 tệp WebP bao gồm khung cửa sổ, nút tím/vàng, ô vật phẩm, thông báo sen, biểu tượng và hình cần câu. Tab đang chọn và hành động mua/bán nổi màu vàng; chữ, trường nhập, trạng thái, thanh cuộn và nút đóng thống nhất. Thông báo toàn cục và thông báo nông trại dùng một mẫu, tối đa ba thông báo cùng lúc. Ô chưa khám phá tiếp tục có nền tối và dấu ???. Điện thoại có tab cuộn, nút đóng riêng và hàng mua hạt tách rõ thông tin với hai nút.

Nhạc nền là **Vân Cung Tấn Âm — Bass Cover, Giang Hardenough**, lưu ngay trong dự án và tự lặp. Không có bảng chọn nguồn, nút nhạc riêng, file picker hay trình phát YouTube. Nút loa chung tắt/bật cả nhạc và hiệu ứng; chuyển khu không tạo lại trình phát hay đưa bài về đầu. Trình duyệt cho phép autoplay có tiếng sẽ phát ngay khi tải; nếu bị chặn, lần bấm/chạm/phím đầu tiên trong game sẽ tự mở âm thanh. Đây là giới hạn autoplay của trình duyệt, không cần chọn bài hay nhấn Play. Tên nguồn và giấy phép bản cover ở `assets/audio/CREDITS.md`.

Nhập lại ảnh giao diện: `python tools/import-v14-ui.py "Pixel2D-TuTien-FULL-SRC(1).zip"`. Không cần ZIP nguồn khi chạy game.

Kiểm tra: `node --test tests/life.test.cjs tests/music.test.cjs` đạt 16/16; kiểm tra cú pháp các tệp sửa và `git diff --check`. Đã thao tác trình duyệt trên desktop, điện thoại dọc/ngang: mở balo, shop, cần câu, trang phục, bộ sưu tập, tài khoản, mua mồi và hạt, sổ 100 quái; kiểm tra nhạc có thời gian phát tăng, không lỗi tải, tắt/bật giữ vị trí và tiếp tục giữa các khu. Bản cập nhật chỉ đổi giao diện/âm nhạc; chưa chạy lại kiểm thử hai tài khoản online.


## V15 — Tương phản, nhân vật chung & đường chạy cong

Sửa hai vị trí trong ảnh phản hồi: nút thời tiết dùng nền tím đậm/chữ ngà, Sửa dùng nền vàng/chữ tối; khi vô hiệu vẫn đọc được. Chữ phụ trong trang phục, bảng đường chạy, nông trại và tài khoản được tăng độ sáng. Bố cục nút câu/mồi và chuyển chế độ trên điện thoại không còn chồng nhau.

Câu cá, sảnh và các vùng đi bộ, nông trại, đường chạy cùng dùng `KaiaFashion.draw`, cùng `state.outfit` và cấp tu luyện. Bỏ nhân vật `hero.nam` riêng của hai khu mới và ảnh kéo cần khác người; tư thế và tỷ lệ được điều chỉnh theo hoạt động, trang phục và nhận diện giữ chung.

Bách Yêu Cổ Lộ tăng tốc đầu từ 39 lên 82 đơn vị/giây, trần từ 88 lên 172. Đường uốn liên tục, có thay đổi cao độ, chuyển cảnh màu dần và rừng dọc hai bên. Quái được sinh ở độ sâu 580, sau vùng sương; mờ dần từ 510 và rõ hoàn toàn ở 370, còn hơn hai giây phản ứng ngay cả ở tốc độ tối đa. Hình và va chạm dùng chung làn; không tăng độ khó bằng cách chặn cả ba làn.

Cú nhảy có quỹ đạo cao hơn, kéo giãn tư thế khi bay, bóng đổ thu nhỏ, bụi bật nhảy, vệt chuyển động, vòng tiếp đất và chấn động camera nhẹ. Cài đặt giảm chuyển động tắt các hiệu ứng phụ. Logic nhảy/trượt, khiên, tiền và thưởng một lần vẫn giữ.

Nhạc đổi đúng video người dùng gửi: https://www.youtube.com/watch?v=rV-Rt1KotJA — Vân Cung Tấn Âm / Celestial Symphony, bản Tây Du Kí Remix / OST Black Myth Wukong trên kênh DragonAK. Dùng YouTube IFrame Player API, âm lượng 14/100, bằng một nửa 28/100 của V14; bỏ tệp cover cũ. Nhạc tự được yêu cầu phát và lặp, không có bảng chọn nguồn. YouTube giữ trình phát hiển thị trong một vùng riêng cạnh game trên desktop/ngang hoặc dưới game trên điện thoại dọc; vùng chơi và cửa sổ tự chừa chỗ, không phủ lên trình phát. Nút loa chung tắt âm thanh và thu vùng nhạc; bật lại khôi phục trình phát. Cảnh game khởi động tại DOMContentLoaded, không chờ iframe nhạc tải xong. Bị chặn autoplay thì thử lại khi có thao tác. Nếu YouTube cần nút Play trực tiếp, điều khiển chính thức vẫn dùng được.

Kiểm tra: `node --test tests/*.cjs` đạt 20/20, gồm tốc độ, trần tốc độ, sinh quái ngoài vùng thấy, thời gian phản ứng, đường cong giữ thứ tự làn trên ba tỷ lệ màn hình và chu kỳ nhảy. Đã kiểm tra trình duyệt desktop, điện thoại dọc/ngang, màu thực của hai nút thời tiết/Sửa cả khi bật và vô hiệu, mua/mặc Đầu Cá Chép và cùng ngoại hình trong câu cá–nông trại–đường chạy, đổi làn, nhảy, tạm dừng, trang phục/shop và các nút trên màn hình hẹp. Tên video và nguồn YouTube tải đúng; stream trong môi trường kiểm tra từ xa vẫn chờ dữ liệu (`readyState=0`, thời gian 0), cả tại trang YouTube trực tiếp. Chưa xác nhận được âm thanh đầu ra hoặc phát liên tục của nguồn mới; chưa chạy lại kiểm thử hai tài khoản online.


## V16 — Gọn kết quả cá & nút loa chung

Bỏ dòng phần trăm khung hình và số bóng khỏi nội dung/nhãn đọc màn hình của bảng kết quả. Giữ nguyên tỷ lệ hình theo bóng bên trong cơ chế hiển thị; kết quả chỉ có độ hiếm, tên, kích thước, giá, nút Cất/Bán và nhãn Mới/Vương Miện khi có.

Bỏ toàn bộ vùng Vân Cung Tấn Âm, tên bài, trạng thái, link và trình phát khỏi giao diện; không chừa cột hay dải màn hình cho nhạc. Phần phát nền giữ video đã chọn và mức âm lượng 14%. Việc phát vẫn phụ thuộc YouTube và chính sách autoplay của trình duyệt; chưa xác nhận được âm thanh đầu ra trong môi trường kiểm tra.

Một bộ nút Balo/Loa dùng chung được cố định góc phải, cao hơn các khu và cửa sổ. Giữ chính nút loa cũ cùng trạng thái âm thanh, không tạo nút riêng theo khu. Trong sảnh nút Balo mở balo của sảnh; trong nông trại/đường chạy mở balo chung. Đường chạy dừng cập nhật khi mở balo, tiếp tục khi đóng; bàn phím nông trại không thao tác xuyên cửa sổ.

Kiểm tra: 20/20 kiểm tra hiện có đạt; kiểm tra cú pháp và `git diff --check`. Đã kiểm tra trình duyệt khung nhạc có kích thước 0 và không xuất hiện, canvas dùng đủ vùng màn hình, kết quả bóng 3 vẫn có tỷ lệ 30vw nhưng không có chữ bóng/phần trăm, một nút loa/balo duy nhất, bật/tắt từ câu cá, đường chạy, nông trại, balo và sảnh mô phỏng cục bộ. Kiểm tra đường chạy đứng ở 24m khi balo mở rồi tiếp tục khi đóng. Sảnh mô phỏng không gửi/ghi dữ liệu ra mạng; chưa chạy lại phiên hai tài khoản thật.


## V17 — Kéo cá Vạn Cân

Cảnh kéo cá từ bóng 6 trở lên dựa trên nhịp video tham khảo: cận nhân vật gồng cần, hắc khí bốc lên, đất nứt và đá nổi, mặt nước xoáy, cá phá nước, giãy kèm sét, rồi kéo về bờ trái. Bố cục đã lật theo game: người câu bên trái, cá bên phải hướng về trái. Dùng đúng ID và hình của từng loài, nhân vật đang mặc trang phục hiện tại; không phát lại một video cá mẫu. Thời lượng bóng 6 là 8,2 giây, bóng 7 là 9,4 giây, các bóng lớn hơn 10,2 giây. Biến dạng nhiều dải ảnh tạo chuyển động thân/đuôi; đây là hoạt ảnh Canvas từ sprite sẵn có, không phải bộ khung hoạt hình vẽ từng frame.

Tên loài chỉ hiện khi cá bắt đầu trồi lên, thông báo tạm ẩn trong cảnh để không chen vào. Chạm/Enter/Space/Escape bỏ qua và mở kết quả ngay. Chế độ giảm chuyển động giữ cảnh ngắn 0,5 giây. Kích thước hiển thị vẫn theo bóng, không thêm lại chữ bóng/phần trăm; hình cá lớn trong kết quả cũng hướng trái. Nút Balo/Loa chung tiếp tục hiển thị. Không thay đổi tỷ lệ bắt, độ bền, kinh tế hay dữ liệu đã lưu.

Kiểm tra: `node --test tests/*.cjs` đạt 25/25, gồm toàn bộ danh mục 124 vật phẩm, hướng và quỹ đạo ở ba tỷ lệ màn hình, truyền đúng từng loài bóng 6–7 và trang phục, kết thúc/bỏ qua chỉ trả kết quả một lần, cá nhỏ và giảm chuyển động. Đã xem từng nhịp trên trình duyệt ở desktop, dọc 390×844 và ngang 844×390; chạy nhận Cá Voi Xanh, bỏ qua bằng Enter, chạy hết Lôi Đình Thủy Long rồi cất vào balo. Chưa chạy lại phiên hai tài khoản online hoặc xác nhận âm thanh đầu ra trong bản này.

## V18 — Đảo có bạn & Ngự Kiếm Cổ Lộ

Thêm sáu khu đi bộ có bản đồ và lối đi riêng: Thanh Hà Thôn, Đào Hoa Cốc, Cổ Kiếm Di Tích, Bạch Vân Tuyết Lĩnh, Thiên Kiếm Phù Đảo và Lưu Ly Phường. Cổng nối về sảnh, sang khu kế bên và tới hoạt động phù hợp. Bản đồ dịch chuyển có đủ 16 điểm gồm sảnh, 13 khu đi bộ, nông trại và cổ lộ. Khách chưa đăng nhập có thể khám phá và chơi NPC; chat/khoe với người thật tiếp tục cần tài khoản. Người đăng nhập vào cùng khu được đồng bộ bằng map_id như trước. `regions-v18.sql` mở rộng danh sách map hợp lệ cho bản cũ; đã áp dụng ở project hiện tại, RLS giữ bật. Cài mới chạy các SQL như trước cùng danh sách mở rộng trong regions.sql.

Có 36 NPC phân bố ở tất cả các vùng, gồm nông trại và hai người hướng dẫn trong cổ lộ. NPC có tên, nghề, sở thích, lời thoại khi quen thân và đường đi theo bốn nhịp ngày. Sổ đạo hữu ghi độ thân mật 0–1000 tương ứng 10 tim, từ Sơ giao tới Tri kỷ. Một ngày xã giao dài 24 phút thực, độc lập ngày ngủ nông trại để không lặp quà bằng cách ngủ. Trò chuyện lần đầu trong ngày +15; quà yêu thích +80, quà khác +25, một món/người/ngày. Quà lấy thật từ cá trong balo, nông sản, gỗ/đá hoặc quặng. Lời nhờ mỗi ngày cần đúng tài nguyên và trả tiền cùng 35 thân mật một lần; các mốc 2/5/8/10 tim có quà nhận một lần. Tình bạn và lời nhờ nằm trong progress đã lưu, theo tài khoản hiện tại. Giao tiếp NPC và phần thưởng vẫn do client xử lý như các hoạt động khác của game.

Thanh Vân Trang có ba hàng xóm, cổng sang Thanh Hà Thôn, sổ đạo hữu/bản đồ, bốn mùa đổi mỗi bảy ngày nông trại, màu không khí và tuyết/lá theo mùa. Cây trồng, nhà và các vật phẩm cũ được giữ lại; mùa hiện điều chỉnh cảnh, chưa có cơ chế cây chết trái mùa hoặc toàn bộ lịch lễ hội của một game nông trại lớn.

Cổ Lộ có năm vùng cảnh nối tiếp, bốn nhịp đàn yêu luân phiên, chuỗi né đẹp tăng tiền nhặt tới ×4, mục tiêu 30 đồng tiền/8 lần né đẹp/500 mét trả thêm 20/35/50 tiền, mỗi 1000m thêm 30. Nhặt tiền và né đúng tích linh khí; đủ 100% nhấn E/Shift hoặc nút Ngự kiếm để bay 5,5 giây, tránh quái và hút tiền, khi hạ kiếm có 1,2 giây an toàn. S trượt để hạ nhanh khi đang nhảy; có đệm nhảy khi sắp tiếp đất. Giữ 100 loài yêu thú, đường cong và sinh quái sau sương, tối thiểu một làn an toàn mỗi đàn, tốc độ và trần cũ. Tiền nhặt, quãng đường và thưởng thử thách chỉ cộng vào ví một lần khi kết thúc/rời khu. Có âm thanh nhặt tiền, ngự kiếm, vệt kiếm và lớp sương mờ dần không lộ đường cắt ngang.

Tăng tổng xác suất chọn nhóm bóng 5–10 thêm đúng 1 điểm phần trăm sau khi tính điều kiện bản cũ. Giữ tỷ lệ tương đối giữa các loài trong nhóm và lấy bù từ nhóm 1–4; khi không có loài bóng 5+ hợp lệ thì không tự sinh loài sai map/giờ. Trần cũ 30% cho nhóm 4–10 được tính trước bước tăng này, vì vậy tổng nhóm 4–10 sau điều chỉnh tối đa 31%. Đây là thay đổi tỉ lệ chọn cá, không thay đổi tỉ lệ đứt dây hoặc thao tác bắt thành công.

Tạo mới atlas RGBA 12 nhóm bay, 4×3: chim én, hạc, chim vàng, bói cá; kiếm tu nam/nữ, tiên ông cưỡi mây, đôi đạo hữu cưỡi hồ lô; linh hạc, thanh long, phượng hoàng và hổ có cánh. Tài nguyên đặt tại `assets/v18/sky-visitors.webp`, metadata crop tại `sky-atlas.json`, prompt và nguồn tạo tại `ART.md` trong cùng thư mục. Tạo bằng công cụ sinh ảnh tích hợp, dùng nguyên kênh alpha và mã hóa WebP lossless; chuyển động thân/cánh là biến dạng Canvas từ sprite tĩnh. Chim xuất hiện thường hơn tu sĩ, linh thú; sự kiện tự cách nhau 18–37 giây, không dồn dập, chuyển khu vẫn giữ khách đang bay. Có trong cảnh câu, sảnh/vùng đi bộ, nông trại và nền cổ lộ. Chế độ giảm chuyển động tắt khách bay.

Kiểm tra: `node --test tests/*.cjs` đạt 36/36. Thêm kiểm tra đủ 36 NPC/6 map, vị trí lịch đi không rơi vào hồ/nhà, hội thoại/quà/lời nhờ theo ngày, tiêu thụ tài nguyên, quà mốc một lần, lưu/tải lại, xác suất +1 điểm phần trăm, ngự kiếm/đệm nhảy/chuỗi né và atlas. Đã thao tác trình duyệt trên desktop/dọc/ngang: vào đủ sáu khu mới, mở bản đồ, trò chuyện, tặng Cá Chép, nhận và giao lời nhờ, thấy 130 thân mật và +100 tiền, tải lại vẫn giữ; kiểm tra NPC nông trại, chạy nhận tiền, kích hoạt ngự kiếm bằng E và gặp hướng dẫn cổ lộ. Đã thấy chim, hồ lô và linh thú bay. Chưa chạy lại phiên hai tài khoản online hoặc xác nhận âm thanh đầu ra trong bản này.


## V19 — Giao diện & môi trường dùng chung

Một thanh GUI cho sảnh, 13 vùng tiên đảo, nông trại, cổ lộ và các điểm câu: tên khu, tiền/ngọc, giờ/thời tiết, bản đồ, sổ đạo hữu, về sảnh, câu cá, tài khoản. Balo và nút loa vẫn cố định cạnh nhau. Các dụng cụ riêng từng hoạt động nằm dưới thanh chung; cửa sổ và hội thoại tự che thanh để tránh chồng nút. Bỏ thanh chuyển chế độ và các ô thông tin trùng. Bố cục thích ứng màn hình dọc/ngang.

Tách nền khỏi cây, đá, nhà và nhân vật. Vẽ nền/hồ trước, rồi bóng, rồi vật thể theo vị trí chân đế; nhà phía trước che cây phía sau và phần hồ bị mái che, nhân vật đi trước/sau nhà cũng theo cùng quy tắc. Đá và nhà giữ frame tĩnh; cây lay quanh gốc theo gió, tắt chuyển động khi hệ điều hành yêu cầu giảm chuyển động. Dời cây/đá nằm trong lòng hồ của bản lưu nông trại cũ lên ô đất trống gần nhất, giữ nguyên loại, máu và tài nguyên.

Mỗi hồ ở sảnh/vùng đi bộ và hồ nông trại có sóng, cá bơi, gợn nước, gợn mưa và phản chiếu cảnh ven bờ. Mặt nước ở các điểm câu thêm lớp gợn tương ứng. Toàn bộ cảnh lấy giờ, gió, mưa/bão và đêm/ngày từ `KaiaWorld.clock`, không có đồng hồ thời tiết riêng theo map. Nông trại giữ chu kỳ phát triển cây trồng riêng, ghi là vụ; giờ hiển thị là giờ thế giới. Ban đêm có ánh đèn, mưa không rơi trong nhà. Bóng cây/nhà/đá dùng hình alpha của sprite, bóng nhân vật dùng hình chiếu; hướng, độ dài và độ đậm thay đổi theo giờ và mây mưa. Bóng trên Cổ Lộ cũng lấy cùng nguồn giờ.

Chuyển khu bằng GUI khi đang chạy vẫn nhận phần thưởng đúng một lần. Kiểm tra tự động gồm thứ tự chân đế, nền trước bóng, chuyển động cây/đá, hướng và độ dài bóng, nguồn giờ chung, hồ dạng ellipse/chữ nhật và di chuyển tài nguyên cũ khỏi lòng hồ; cùng toàn bộ kiểm tra gameplay trước đó.

Kiểm tra V19: 45/45 bài tự động đạt, kiểm tra cú pháp toàn bộ module và script trong HTML đạt. Đã vào đủ 13 vùng đảo, sảnh, nông trại và Cổ Lộ qua trình duyệt; kiểm tra giờ 08:00/12:00/17:00/22:00, gió/mưa/bão, góc cây sau mái Thanh Vân Trang, mặt hồ, giao diện desktop/390×844/844×390, NPC, balo, nút loa và ngự kiếm. Rời Cổ Lộ bằng GUI nhận 17 tiền trong lượt thử, đổi tiếp về sảnh không cộng lại. Chưa chạy phiên hai tài khoản online hoặc xác nhận âm thanh đầu ra trong bản này.


## V20 — Hành trình Vân Tiêu, kiểm thử và vòng lặp gameplay

Bổ sung Sổ tay hành trình (nút Sổ tay/phím J), 6 chương với 20 mục tiêu nối NPC, câu cá, sửa cần, trồng trọt, xây nhà, Cổ Lộ, linh trùng, khai khoáng và tu luyện. Giữ khám phá tự do. Mục tiêu cá bóng 5+ có lối hoàn thành bằng 15 mẻ câu để không khóa tiến độ bởi RNG. Thưởng chương một lần, có lịch sử, danh hiệu và giữ tiến độ qua reload. Bảng 3 ủy thác luân phiên theo ngày game, chỉ tính hoạt động sau mốc nhận, giữ bảng chưa nhận xong khi qua ngày.

Sửa mồi đặc biệt cuối cùng, kiểm tra tọa độ xây/ô cửa/nội thất, khôi phục vị trí lưu trên nước/vật cản, thêm mua và phục hồi vật liệu theo thời gian, mưa tưới luống và giữ ẩm khi gieo. Phân biệt vụ trồng 4 phút với ngày thế giới 24 phút. Lượt câu tự hồi theo ngày; nút nghỉ không xóa lượt cùng ngày. Chăm pet có nhịp nghỉ 30 giây giữa hai lần thưởng, giữ qua reload. E cạnh NPC ở nông trại ưu tiên nói chuyện dù đang cầm dụng cụ; Space giữ thao tác dụng cụ.

Cải thiện lưu: revision, chọn cache mới hơn theo tài khoản, retry upload, chặn phản hồi đăng nhập cũ đến trễ, không lộ tiến độ tài khoản trước nếu tải tài khoản khác lỗi. Báo đúng khi quota và mạng cùng lỗi. Sổ tay dừng thử thách, đóng bằng Esc, giữ điều khiển Space kéo cá và bàn phím trên nút. Thông báo gom ×N, tối đa 2/1 trong sổ; sửa dialog tràn điện thoại và UI hidden của minigame cũ.

Tài liệu chi tiết: [Kịch bản gameplay](docs/GAMEPLAY_V20.md), [Báo cáo kiểm thử](docs/QA_V20.md), [Danh sách testcase CSV](docs/TESTCASES_V20.csv). `node --test tests/*.cjs`: 79/79 đạt. Đã thử UI chương 1/2 với bản lưu thử, nhận thưởng/reload, mưa–vụ–thu hoạch, NPC khi cầm cuốc, dọc/ngang, bảng ủy thác, ngừng Cổ Lộ dưới sổ, đường tới minigame và cooldown pet. Đồng bộ lỗi/đổi tài khoản dùng dịch vụ giả lập; chưa thay nghiệm thu hai tài khoản thật, thiết bị di động thật, tải đông người hoặc playtest cân bằng. Fixture không được triển khai.

Kiểm tra bản triển khai phát hiện focus sổ tay bị trả về canvas khi mở từ sảnh; đã giữ focus trong dialog, gia cố Tab khi focus ở ngoài và thêm QA-INPUT-04.


## V21 — 61 loài cá từ bộ ảnh mới

Thay toàn bộ cá bằng 61 loài được tách nền/cắt sát từ `as.zip`, phân bóng 1–7; 14 loài bóng 6–7 có hiệu ứng theo dáng và màu. Bộ sưu tập xếp tăng độ hiếm, bóng và kích thước; sửa chiều cao ô để tên không bị ép mất. Chuyển bản lưu balo/hồ/sổ từ ID cũ, giữ đồ, giá bán, tiền và tiến trình. `node --test tests/*.cjs`: 86/86 đạt. [Danh sách cá CSV](docs/FISH_V21.csv) · [Chi tiết thay đổi và kiểm tra](docs/FISH_V21.md).


## V22 — Tiếng Việt, thông báo và GUI trong suốt

Đóng gói Noto Sans/Noto Serif hỗ trợ đầy đủ dấu Việt, dùng chung cho giao diện và canvas, chuẩn hóa NFC cho chữ hiển thị từ dữ liệu động. Gỡ phụ thuộc font mạng và font tiêu đề trên máy; bản đồ vẽ lại chữ khi font sẵn sàng. Thông báo bỏ tiêu đề chung, dùng khung đơn tự giãn theo nội dung. Thanh GUI chung bỏ nền, viền và khối bóng; giữ bóng chữ và các nút, cho thao tác xuyên phần trống. `node --test tests/*.cjs`: 93/93 đạt; kiểm tra thực tế trên 17 khu/map, dọc/ngang, balo, sổ, cửa hàng, thông báo ngắn/dài/lặp. [Quy ước font và kiểm tra](docs/UI_V22.md).


## V23 — Tu sĩ, khám phá qua cổng và bộ sưu tập mở rộng

Nhân vật nam/nữ dùng hai bộ sprite tu tiên đồng nhất: đạo bào trắng–ngọc, tóc dài và kiếm, mỗi bộ 9 dáng trước/sau/ngang cùng hai nhịp bước. Giữ trang phục, trang bị và tiến trình đã có.

Bản đồ, nút Sảnh, mục tiêu hành trình và nút ghé NPC chỉ hướng dẫn đường đi. Đi tới cổng và bấm E để chuyển khu. Dấu chỉ đường nằm ở cổng tiếp theo. Rời hoạt động quay lại cổng vừa vào; cửa hàng và tài khoản mở tại chỗ.

Bộ sưu tập có nút Sưu tập trên GUI chung, phím B ở mọi khu và lối vào trong balo sảnh. Phím xây dựng tại trang trại chuyển sang G. Bộ sưu tập có lọc độ hiếm/bóng/đã khám phá, tìm loài đã biết và 60 ô mỗi trang; toàn bộ các trang tăng độ hiếm, rồi bóng, kích thước và tên. Loài chưa bắt vẫn hiện ???.

Thêm 481 mục cá từ nhãn ảnh Kaggle/QUT đã chọn sau khi loại một ảnh nguồn chất lượng kém và một nhãn trùng; giữ nguyên 61 cá V21, tổng 542 mục cá (không tính rác). Bốn nhãn nguồn không định danh được đặt tên linh ngư riêng, không coi là xác nhận phân loại sinh học. Phân bóng và kích thước là cân bằng gameplay. 23 cá mới bóng 6–7 dùng hoạt ảnh kéo theo nhóm cá mập/cá buồm/cá mú/cá săn mồi, đúng sprite từng loài. Các loài cùng độ hiếm/bóng chia tỷ trọng để số lượng ảnh không chi phối xác suất; vẫn giữ cộng 1 điểm phần trăm cho bóng 5+. Ảnh tải khi cần, bộ sưu tập tải lười.

Nguồn, giấy phép, thay đổi ảnh và prompt tái tạo: [ASSETS-V23.md](ASSETS-V23.md). Kiểm thử: `node --test tests/*.cjs`. Kiểm tra hoàn tất ảnh trước phát hành: `python scripts/build-v23-fish.py --research <thu-muc-anh-nguon> --require-complete`.
