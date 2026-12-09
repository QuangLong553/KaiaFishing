# V24 — Đạo đội 5 người

## Cách chơi

Mở **Chơi cùng**, tạo phòng hoặc nhập mã 6 ký tự. Một phòng có tối đa 5 tài khoản, mỗi tài khoản chiếm một vị trí. Tất cả thành viên bấm **Sẵn sàng**, chủ phòng bấm **Bắt đầu lượt**. Đếm ngược 5 giây dùng giờ máy chủ. Chủ phòng có thể chọn minigame tiếp theo sau khi lượt kết thúc. Thành viên mất kết nối quá 45 giây được thu hồi vị trí; quyền chủ phòng chuyển cho thành viên còn lại.

| Minigame | Thời gian | Cách xếp hạng |
| --- | ---: | --- |
| Câu cá | 120 giây | Điểm loài cá và bóng, tính khi bắt thành công |
| Bắt linh trùng | 90 giây | Điểm loài bắt thành công |
| Đập đá | 90 giây | Số quặng và cấp mạch khai được |
| Bách Yêu Cổ Lộ | 120 giây | Quãng đường; cùng seed đường chạy |
| Luận đạo tụ linh | 90 giây | Linh lực cao nhất; cùng độ khó nhập môn |
| Trồng trọt và xây dựng | 180 giây | Đóng góp cuốc, gieo, tưới, thu hoạch, lấy vật liệu và xây |

Luận đạo trong phòng là thử thách, không thay đổi cảnh giới cá nhân. Nông trại phòng bắt đầu bằng quỹ và tài nguyên chung; hành động được xử lý nối tiếp trên máy chủ để tránh hai người cùng thu một luống. Nông trại cá nhân được giữ riêng. Cá, côn trùng và quặng bắt được vẫn dùng hệ thống hành trang hiện có.

Kết quả hiện sau mỗi lượt, đồng điểm cùng hạng. **BXH** có bảng tổng, bảng từng minigame, hôm nay theo múi giờ Việt Nam và mọi thời gian. Bảng tổng giới hạn mỗi lượt 10.000 điểm để đường chạy không lấn hoàn toàn các minigame khác.

## Hiển thị và chat

Câu cá có năm vị trí trên cùng bến, dây, phao, cá đang kéo, tiến độ kéo và ảnh cá từng người. Loài cá chỉ được gửi khi đã mắc câu, giữ bí mật cá ở giai đoạn chờ. Các hoạt động khác hiển thị nhân vật/động tác của bạn cùng phòng; bảng phòng có điểm trực tiếp. Trên điện thoại, bảng theo dõi nổi được ẩn để không che nhân vật; vẫn xem chi tiết qua nút mã phòng.

Chat dùng chung ở tất cả khu. Tin nhắn trong phòng được giới hạn theo phòng; ngoài phòng dùng chat server hiện có. Bong bóng trên đầu tự hết sau 8 giây. Khách có thể xem thử bong bóng trên máy mình; online cần tài khoản. Enter mở chat, nút biểu tượng thu gọn khung chat.

Minimap giữ đúng mức tăng 75% chiều rộng và chiều cao so với GUI V23: desktop 253,75 × 164,5 px; điện thoại 192,5 × 124,25 px. Canvas có mật độ điểm ảnh tương ứng. Trang phục dùng sprite pháp y có hoa văn và lớp trang bị; giữ nguyên 111 ID, giá, sở hữu và save cũ. Nguồn ảnh ở `ASSETS-V24-FASHION.md`.

## Xác minh

- 117 kiểm thử Node: lưu và khôi phục tài khoản, di chuyển/cổng, cá/bộ sưu tập, đồ họa, font tiếng Việt, trang phục và quy tắc phòng.
- 20 kiểm tra SQL trong transaction rollback: tạo/tham gia, người thứ 6 bị từ chối, chủ phòng, countdown, chặn điểm sớm/trùng, quyền kênh, chat, kết quả, BXH, canh tác chung, chuyển chủ và chặn khách chưa đăng nhập. Bổ sung ca nhận lại biên nhận sau khi lượt kết thúc.
- 24 kiểm tra với 6 tài khoản thử và 5 phiên online thật đồng thời: tranh slot, Realtime giữa thành viên, chặn người ngoài, chặn giả người gửi, chat, tính điểm/kết quả cho cả 6 minigame, cập nhật nông trại và chuyển chủ.
- Browser QA: phòng, đếm ngược, kết quả, giao diện từng minigame, nhân vật cùng phòng, chat trên đầu, thử đồ và bố cục desktop/390 × 844/320 × 640/844 × 390. Fixture và tài khoản kiểm thử không được đóng gói vào game.

Điểm có kiểm tra thành viên, lượt, loại vật phẩm, giới hạn tốc độ, biên thời gian và biên nhận duy nhất ở máy chủ. Chuyển động và kết quả thao tác vẫn được mô phỏng trên client; đây không phải hệ thống chống gian lận tuyệt đối.

## Triển khai

Chạy `party.sql`, rồi `party-seed.sql` trên project Supabase hiện có. Schema `kaia_multi` chứa dữ liệu phòng và bảng điểm; frontend chỉ gọi RPC `public.kaia_party`. Các bảng không được cấp quyền trực tiếp cho client. Kênh Realtime private chỉ cho thành viên cùng phòng đọc, chỉ chủ kênh được gửi. Không dùng service role trong trình duyệt. Thư viện client được ghim ở Supabase JS 2.120.0.
