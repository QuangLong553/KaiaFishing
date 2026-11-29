# Kaia Fishing — Thiên Hồ V3

Chạy `index.html` qua một HTTP server để chơi khách. Deploy toàn bộ repository lên Vercel (Framework Preset: Other, không cần build). Đăng nhập và sảnh chat yêu cầu cấu hình riêng:

1. Tạo project Supabase, chạy lại `supabase.sql` (có thể chạy trên DB V2, giữ dữ liệu cũ) trong SQL Editor.
2. Bật Email authentication và **tắt Confirm email**; đặt Site URL là URL Vercel. V3 dùng tên đăng nhập (a–z, 0–9, _) ánh xạ nội bộ sang email kỹ thuật thuộc miền .example, không gửi email thật. Mật khẩu tối thiểu 8 ký tự, xác nhận hai lần khi đăng ký. Tài khoản email cũ có thể nhập email cũ vào ô tên đăng nhập để tiếp tục dùng; tài khoản mới không cần email.
3. Vercel → Settings → Environment Variables: `SUPABASE_URL` là Project URL, `SUPABASE_PUBLISHABLE_KEY` là publishable key hoặc anon key (không dùng service_role). Redeploy.
4. Đăng ký hai tài khoản bằng hai trình duyệt để thử chat và đăng nhập lại để thử lưu tiến trình. Chat tự tải lại mỗi 2,5 giây. Chế độ khách dùng localStorage; tài khoản mới bắt đầu từ đầu. Không lưu mật khẩu trong mã game.

Bóng 4+ giảm trọng số còn 30% cũ, tổng tỷ lệ tối đa 30%. Bóng 6 và 7 có thêm hệ số 0,55 và 0,12. Xác suất đứt dây tăng theo bóng, cần tốt giảm nguy cơ. Bóng 6/7 có rung, sóng và linh khí riêng.

Lưu ý: lưu tiến trình client-side có RLS nhưng chưa chống gian lận điểm số; không dùng hệ thống kinh tế này cho giao dịch thật. Sảnh chat có giới hạn độ dài và tốc độ gửi, chưa có bộ lọc nội dung/quản trị viên. Không có dịch vụ Supabase mặc định vì mỗi triển khai cần project riêng.

V3: 71 vật phẩm câu (20 rác, 16 thường, 12 khá hiếm, 11 hiếm, 12 VIP); bộ sưu tập gồm cả rác và côn trùng, bộ lọc và kỷ lục. Tài khoản mới/khách mới có 10 đá quý; không sửa số dư của người chơi cũ. Không có khôi phục mật khẩu qua email đối với tài khoản tên người dùng; cần quy trình quản trị riêng. Hiệu ứng linh thú bóng 6 và 7 khác nhau; rừng và mỏ quặng dùng canvas, nút quay về câu cá. Các hiệu ứng là đồ họa tự dựng.
