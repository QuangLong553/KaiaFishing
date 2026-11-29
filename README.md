# Kaia Fishing — Thiên Hồ

Chạy `index.html` qua một HTTP server để chơi khách. Deploy toàn bộ repository lên Vercel (Framework Preset: Other, không cần build). Đăng nhập và sảnh chat yêu cầu cấu hình riêng:

1. Tạo project Supabase, chạy `supabase.sql` một lần trong SQL Editor.
2. Bật Email authentication; đặt Site URL và Redirect URLs là URL deploy Vercel. Xác nhận email đăng ký nếu được yêu cầu.
3. Vercel → Settings → Environment Variables: `SUPABASE_URL` là Project URL, `SUPABASE_PUBLISHABLE_KEY` là publishable key hoặc anon key (không dùng service_role). Redeploy.
4. Đăng ký hai tài khoản bằng hai trình duyệt để thử chat và đăng nhập lại để thử lưu tiến trình. Chat tự tải lại mỗi 2,5 giây. Chế độ khách dùng localStorage; tài khoản mới bắt đầu từ đầu. Không lưu mật khẩu trong mã game.

Bóng 4+ giảm trọng số còn 30% cũ, tổng tỷ lệ tối đa 30%. Bóng 6 và 7 có thêm hệ số 0,55 và 0,12. Xác suất đứt dây tăng theo bóng, cần tốt giảm nguy cơ. Bóng 6/7 có rung, sóng và linh khí riêng.

Lưu ý: lưu tiến trình client-side có RLS nhưng chưa chống gian lận điểm số; không dùng hệ thống kinh tế này cho giao dịch thật. Sảnh chat có giới hạn độ dài và tốc độ gửi, chưa có bộ lọc nội dung/quản trị viên. Không có dịch vụ Supabase mặc định vì mỗi triển khai cần project riêng.
