# Kaia Fishing V20 — Kịch bản và luật gameplay

Bản thiết kế và triển khai ngày 01/12/2026. Phạm vi là game web Kaia Fishing hiện có: giữ thế giới tu tiên, câu cá, sảnh đạo hữu, 13 vùng đi bộ, nông trại, Cổ Lộ, linh trùng, khai khoáng và tu luyện. Các góc nhìn QA, BA và Dev được dùng để rà soát và hoàn thiện cùng một sản phẩm; đây không phải tài liệu nội bộ của Gameloft.

## 1. Vấn đề và mục tiêu

Trước V20, nhiều hoạt động có phần thưởng riêng nhưng thiếu lý do để người chơi chuyển từ câu cá sang nông trại, gặp NPC hoặc chạy Cổ Lộ. Người mới phải tự đoán bước tiếp theo. Người chơi cũ có thể dọn hết tài nguyên nông trại; thông báo bị lặp; một số luồng nhập liệu, lưu và khôi phục cần được kiểm tra chặt hơn.

V20 bổ sung một tuyến hành trình có đầu và kết thúc, giữ tự do khám phá từ đầu. Mỗi hoạt động tạo ra một kết quả dùng được ở nơi khác: tiền để mua hạt và sửa cần, nông sản để bán hoặc tặng, tài nguyên để xây, quan hệ NPC để nhận lời nhờ, Cổ Lộ để kiếm tiền và luyện nhịp điều khiển. Không bắt người chơi hoàn thành tuyến truyện mới được vào map.

```mermaid
flowchart TD
 A["Mục tiêu trong sổ tay"] --> B["Khám phá và chọn hoạt động"]
 B --> C["Câu cá · trồng trọt · Cổ Lộ"]
 C --> D["Vật phẩm · tiền · quan hệ NPC"]
 D --> E["Xây nhà · tu luyện · nhận thưởng"]
 E --> A
```

## 2. Luật chung

Sổ tay mở bằng nút Sổ tay cạnh Bản đồ hoặc phím J. Hành trình có 6 chương, 20 mục tiêu. Chỉ nhận thưởng chương đang mở và phải đủ toàn bộ mục tiêu; nhận một lần, lưu ngay, rồi chuyển chương kế tiếp. Việc đã làm sớm vẫn được tính khi tới chương liên quan. Lịch sử chương và danh hiệu được giữ trong bản lưu.

Nút Đi làm mục tiêu dẫn tới hoạt động hoặc khu vực phù hợp. Sổ tay có các trang Hành trình, Ủy thác, Cẩm nang và lối mở Sổ đạo hữu. Khi mở sổ, câu cá, linh trùng và Cổ Lộ dừng tiến trình thử thách; giờ thế giới và thời tiết vẫn chạy. Nông trại tiếp tục sinh trưởng theo thời gian. Đóng sổ trả điều khiển về canvas.

Một ngày thế giới dài 24 phút thực, dùng chung cho mọi map. Thời tiết đổi lúc 06:00 và 18:00. Một vụ trồng dài 4 phút thực; Dưỡng sức qua vụ mới hồi thể lực và tăng sinh trưởng của cây đã tưới. Dưỡng sức giữ nguyên giờ thế giới vì các đạo hữu vẫn dùng chung đồng hồ. Giao diện đã đổi cách gọi ngày trồng thành vụ để phân biệt hai nhịp này.

## 3. Kịch bản từng chương

### Chương 1 — Lời mời Vân Tiêu

Vân Khải nói: “Linh mạch đang yếu dần. Ta cần một đạo hữu biết lắng nghe, chăm lo thôn xóm và tìm hiểu dòng nước trước khi đối mặt yêu triều.” Người chơi học ba việc ngắn: tương tác với người, hoàn tất một mẻ câu, chăm sóc cần câu.

| Mục tiêu | Điều kiện thực tế | Cách thực hiện và ngoại lệ |
|---|---|---|
| Gặp Vân Khải | Có ghi nhận đã gặp NPC Vân Khải | Đến sảnh, tới gần, E để trò chuyện hoặc nhận lời nhờ |
| Mẻ câu đầu tiên | Hoàn tất ít nhất 1 mẻ | Kết quả đã vào balo; rác câu được cũng tính một mẻ hoàn tất |
| Sửa cần | Sửa thành công ít nhất 1 lần | Cần đầy, thiếu tiền hoặc đang kéo cá không tính; nút Sửa hiện đúng phí |

Thưởng: 80 tiền, 2 ngọc và 5 Mồi Tôm. Thông điệp kết: “Mẻ câu đầu tiên và một chiếc cần được chăm sóc: đó là khởi đầu của một đạo hữu đáng tin.” Phát hiện loài cá mới vẫn trả phần thưởng 2 ngọc hiện có, độc lập với thưởng chương.

### Chương 2 — Ba luống hẹn ngày xanh

Linh Miêu muốn khôi phục vườn rau tiếp tế cho thôn. Người mới đã có 5 hạt Cà Rốt và chòi nghỉ; không cần xây nhà mới trồng được. Chương tạo nhịp gieo — tưới — chăm sóc — thu hoạch, rồi khuyến khích gặp người ở vùng khác.

| Mục tiêu | Điều kiện | Luồng gợi ý |
|---|---|---|
| Gieo hạt | Tổng 3 lần gieo thành công | Cuốc 3 ô đất trống rồi gieo; thao tác sai không mất hạt hoặc tiến độ |
| Thu hoạch | Tổng 3 nông sản đã thu | Tưới tay hoặc mưa tưới; đợi một vụ hoặc dưỡng sức rồi chọn Thu hoạch |
| Kết giao | Gặp ít nhất 3 NPC khác nhau | Vân Khải, Linh Miêu và Đào Nương là một đường gợi ý, không bắt buộc đúng bộ này |

Thưởng: 150 tiền, 12 gỗ, 6 đá, 3 hạt Linh Mạch và 2 hạt Linh Thảo. Nếu chưa tạo nông trại, gói vật liệu/hạt được giữ để chuyển vào khi mở trang lần đầu. Nếu đang có nông trại, nhận ngay vào kho hiện tại.

### Chương 3 — Một mái nhà, một lời hứa

Lý Phúc nói: “Người đi xa cần một nơi trở về.” Người chơi có lý do kiếm vật liệu, xây nhà và giúp một hàng xóm. Luồng không yêu cầu dùng cá hiếm hoặc quà đắt.

| Mục tiêu | Điều kiện | Luật |
|---|---|---|
| Chặt gỗ | Tự thu 24 gỗ | Mỗi cây 3 nhát Rìu, cho 12 gỗ; mua gỗ hỗ trợ xây nhưng không thay cho mục tiêu tự chặt |
| Đập đá | Tự thu 18 đá | Mỗi khối 3 nhát Cuốc chim, cho 9 đá |
| Dựng nhà | Có nhà cấp 1 trở lên | Nhà Gỗ giá 250 tiền, 60 gỗ, 25 đá; chừa ô trước cửa và đứng ngoài vị trí xây |
| Giúp NPC | Giao xong 1 lời nhờ | Nhận lời nhờ trước, đủ vật phẩm mới giao; vật phẩm bị trừ đúng số lượng |

Thưởng: 250 tiền, 4 ngọc và danh hiệu Người bạn Thanh Hà. Nhà không hợp lệ không trừ tài nguyên. Nội thất chỉ được đặt khi có nhà. Chòi nghỉ vẫn phục vụ người chưa có nhà.

### Chương 4 — Chuyến thư xuyên Cổ Lộ

Lâm Phong dạy giữ nhịp trên con đường bị yêu thú chặn: đổi làn trước cự thú, nhảy quái thấp, trượt dưới quái bay, ngự kiếm khi đầy linh khí. Đường cong và lớp sương tiếp tục che nơi sinh map/quái; giữ tốc độ V19 theo yêu cầu trước đó.

| Mục tiêu | Điều kiện | Luật |
|---|---|---|
| Chuyến chạy | Kỷ lục một lượt đạt 600 m | Chỉ ghi khi kết thúc hoặc rời khu; không cần chạy 600 m liên tục giữa các phiên |
| Né đẹp | Tổng 8 lần né thành công qua các lượt | Nhảy/trượt đúng loại hoặc lướt sát sang làn bên; đi xa một quái không tự tính thành né đẹp |
| Có người quen | Ít nhất một NPC đạt 100 thân mật | Trò chuyện, quà hợp sở thích và lời nhờ đều góp điểm |

Thưởng: 350 tiền, 5 ngọc và 2 Upgradite. Mở sổ/balo không làm người chơi tiếp tục chạy ngầm. Chuyển khu vẫn kết toán tiền và tiến độ đúng một lần.

### Chương 5 — Dấu vết dưới ba dòng nước

Tử Ninh cần đối chiếu linh ngư từ nhiều vùng. Thông điệp là sự kiên nhẫn và quan sát. Không ép người chơi lặp một hành động cho tới khi trúng cá hiếm.

| Mục tiêu | Điều kiện | Luật |
|---|---|---|
| Khảo sát dòng nước | Thăm 3 vùng khác nhau trong Vân Hải Cảng, Thiên Đăng, Long Uyên, Huyền Vân Hồ, Ngọc Tuyền | Bản đi bộ và bản câu của cùng vùng chỉ tính một vùng |
| Ghi chép | Đã câu 5 loài cá khác nhau | Không tính rác hoặc côn trùng; cá đã bán/tặng vẫn còn trong sổ ghi chép |
| Nghiên cứu linh ngư | Có ít nhất 1 cá bóng 5+ hoặc hoàn tất 15 mẻ câu | Hai đường hoàn thành ngang nhau; không thay đổi xác suất câu của V19 |

Thưởng: 450 tiền, 8 ngọc và danh hiệu Người nghe tiếng nước.

### Chương 6 — Kết ấn hộ trì tiên môn

Bạch Ông cần ghi chép từ rừng và khoáng động, cùng một người tự bước vào tu luyện, để kết ấn ổn định linh mạch. Người chơi quay lại các hoạt động còn lại và cộng đồng.

| Mục tiêu | Điều kiện | Cách thực hiện |
|---|---|---|
| Linh trùng | Đã bắt 2 con | Tiếp cận khi côn trùng quay đi và vung vợt đúng nhịp; loài hiếm có thể phá vây |
| Huyền khoáng | Khai thác 3 đơn vị quặng | Chọn mạch sáng, đập khi con trỏ vào vùng vàng |
| Tu luyện | Đạt tiểu cấp 1 trở lên | E tại Vân Tiêu Điện; giữ linh lực trong vùng xanh |
| Cộng đồng | Tổng 3 lời nhờ đã giao | Có thể giúp nhiều NPC trong cùng ngày game; mỗi lời nhờ trả thưởng một lần |

Thưởng: 800 tiền, 12 ngọc và danh hiệu Hộ trì Vân Tiêu. Tuyến truyện kết thúc, các hoạt động tự do và bảng ủy thác vẫn tiếp tục. Danh hiệu hiển thị cho nhân vật của người chơi trong sảnh và có thể đổi trong Cẩm nang; không tạo lợi thế xác suất hoặc thu nhập.

## 4. Bảng ủy thác tiếp tục sau cốt truyện

Mỗi bảng gồm 3 việc khác nhau, được luân phiên theo ngày game. Ghi mốc chỉ số tại thời điểm bảng xuất hiện; hoạt động trước mốc không được nhận lại thành thưởng mới. Bảng không mất khi qua ngày, kể cả đã xong mà chưa nhận. Chỉ đổi bộ khi đã nhận cả 3 thưởng và đã sang ngày game mới. Bảng chỉ ghi hoạt động, không trừ vật phẩm; khác với lời nhờ giao hàng của NPC.

| Ủy thác | Mục tiêu từ mốc nhận | Thưởng |
|---|---|---|
| Thêm ghi chép cho lão ngư | 4 mẻ câu | 60 tiền |
| Rau xanh cho quán trà | 3 nông sản thu hoạch | 80 tiền, 2 hạt Cà Rốt |
| Tuần tra đường thư | Tổng 600 m chạy đã kết toán | 80 tiền |
| Gỗ sửa bến thuyền | Tự thu 24 gỗ | 70 tiền |
| Đá gia cố lối đi | Tự thu 18 đá | 70 tiền |
| Thăm hỏi người trong thôn | 2 lượt trò chuyện có điểm | 50 tiền |

## 5. Kinh tế, tài nguyên và chống kẹt

Tổng thưởng của sáu chương là 2.080 tiền và 31 ngọc, ngoài phần thưởng hoạt động sẵn có. Thưởng không nhận lại sau tải lại hoặc bấm nhanh. Thao tác không hợp lệ không làm tăng tiến độ. Ghi nhận sự kiện cá theo UID để tránh cộng cùng kết quả hai lần. Sổ loài cá tách khỏi côn trùng và rác cho mục tiêu ghi chép.

Chợ bán 10 gỗ với 40 tiền và 10 đá với 45 tiền. Tài nguyên ven trang phục hồi tối đa 2 cây và 1 đá mỗi 4 phút thực, theo giới hạn số vật thể hiện có; khi vắng lâu chỉ bù tối đa 3 nhịp. Không mọc trên hồ, ruộng, công trình, lối ra, khu chòi hoặc sát người chơi. Dưỡng sức liên tục không làm thời gian thực tăng nên không nhân tài nguyên.

Mưa tưới đất đã cuốc khi đang chơi ở nông trại, kể cả đất chưa gieo. Gieo sau khi tưới giữ ẩm cho vụ hiện tại. Mưa không trừ thể lực và không làm cây chín ngay. Mô phỏng lịch mưa suốt thời gian offline chưa nằm trong V20; cây đã được tưới và vòi tưới vẫn theo luật tăng trưởng trước đó.

Giới hạn 500 lượt câu tự hồi theo ngày thế giới, không cần tìm một nút nghỉ trong nhà. Nút dưỡng sức ở bể cá chỉ hồi thể lực nông trại và thông báo lượt còn lại, không xóa lượt đã dùng trong cùng ngày. Chăm pet có khoảng nghỉ 30 giây giữa hai lần nhận tiền/EXP, giữ qua tải lại. Một lượt đã bắt đầu có thể dùng mồi và hao cần dù cá thoát, đúng luật độ bền đã chốt. Mồi đặc biệt cuối cùng được dùng cho lượt hiện tại rồi mới đổi mồi cho lượt sau.

## 6. Bản lưu và trạng thái giao diện

Tiến trình hành trình, ủy thác, danh hiệu và các chỉ số đều nằm trong cùng bản lưu hiện có. Không yêu cầu tạo bảng Supabase mới. Tài khoản có cache riêng theo ID. Bản có revision mới hơn được ưu tiên; khi upload lỗi sẽ thử lại sau 2/5/10/30 giây, tối đa nhịp 30 giây. Phản hồi đăng nhập cũ không được đổi ngược tài khoản mới. Nếu tải tài khoản khác thất bại mà không có cache của đúng tài khoản đó, không hiển thị tiến trình của tài khoản trước.

Đây là bảo vệ lưu thông thường cho game cá nhân, không phải hệ thống chống gian lận máy chủ. Chơi đồng thời cùng tài khoản trên nhiều thiết bị chưa có cơ chế hợp nhất các nhánh tiến độ. Cần chờ đồng bộ trước khi chuyển thiết bị.

Thông báo giống nhau liên tiếp được gom ×N, giữ tối đa 2 thông báo, hoặc 1 khi sổ tay đang mở. Khung và nút dùng bộ tài nguyên tím/vàng đang có. Sổ tay có bẫy focus, đóng bằng Esc và hoạt động trên desktop, màn hình dọc/ngang; nút balo/loa vẫn truy cập được.

## 7. Đánh giá sau phát hành

Các mốc nên đo khi có playtest người thật là thời gian hiểu cách thả cần, tỷ lệ hoàn thành chương 1/2, số lần bỏ một mục tiêu, số lượt chạy trước 600 m, nguyên nhân thất bại và số lần phải mở Cẩm nang. V20 chưa gửi telemetry hoặc tự thu dữ liệu người chơi. Mục tiêu phiên mở đầu khoảng 5–15 phút là giả thuyết thiết kế; chưa được xác nhận bằng playtest nhóm.
