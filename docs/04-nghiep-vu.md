# 04. Quy Trình Nghiệp Vụ (Business Logic & User Flows — v2.0)

> **Ghi chú:** Bộ quy trình nghiệp vụ dưới đây kết hợp giữa hành vi của **Nhà tuyển dụng IT (HR/Tech Lead)** và hành vi của **Khách hàng thuê dịch vụ lập trình / thiết kế web tại Việt Nam** làm căn cứ thực tế.

---

## 1. Căn cứ thực tế xây dựng nghiệp vụ

1. **Hành vi chuyển đổi của Khách hàng thuê dịch vụ lập trình tại Việt Nam:**
   - Khách hàng cá nhân hoặc chủ shop/sinh viên khi tìm dịch vụ *thiết kế web cá nhân, làm tool hỗ trợ, code thuê* thường muốn xem nhanh 3 yếu tố: **(1) Bạn nhận làm những gì**, **(2) Sản phẩm đã làm có uy tín không (Portfolio)**, và **(3) Nhắn trực tiếp qua Zalo / Facebook / Gọi điện để hỏi báo giá nhanh**.
   - **Hệ quả nghiệp vụ:** Không ép khách điền biểu mẫu dài dòng hay đặt giá cứng dễ gây lệch kỳ vọng theo độ phức tạp bài toán; thay vào đó gắn nút **Liên hệ báo giá** ngay trên từng dịch vụ/tool, dẫn trực tiếp sang 4 kênh quen thuộc (Zalo, Facebook, SĐT, Email).
2. **Quy tắc "6–30 giây quét thông tin" của Nhà tuyển dụng:**
   - Nhà tuyển dụng vẫn cần truy cập vào Trang chủ (`/`) và Dự án (`/du-an`) để xem nhanh kỹ năng, kinh nghiệm và sản phẩm kỹ thuật mà không bị cảm giác trang web chỉ là trang bán hàng thuần túy.
   - **Hệ quả nghiệp vụ:** Trang chủ giữ cân bằng hồ sơ kỹ sư + tóm tắt dịch vụ; tách chi tiết dịch vụ sang `/dich-vu` và chi tiết tool sang `/cong-cu`.
3. **Tính chủ động cập nhật khi có Tool hoặc Dịch vụ mới (Config-as-Code):**
   - Hiện tại mục Tool hỗ trợ chưa có sản phẩm chính thức để phát hành, nhưng sẽ bổ sung dần trong tương lai.
   - **Hệ quả nghiệp vụ:** Mục `/cong-cu` hiển thị trạng thái rõ ràng (*Mẫu minh họa / Nhận phát triển theo yêu cầu*) đọc từ `src/data/tools.ts`, giúp chủ sở hữu chỉ cần thay thế mảng dữ liệu là xuất bản ngay tool thật mà không cần sửa code giao diện.

---

## 2. Các luồng nghiệp vụ chính

### Luồng 1: Khách hàng tìm hiểu & Yêu cầu báo giá Dịch vụ (Service Inquiry Flow)
1. Khách hàng truy cập Trang chủ (`/`) hoặc đi thẳng tới `/dich-vu`.
2. Khách xem danh sách 3 nhóm dịch vụ chính (*Thiết kế Web cá nhân / Landing Page*, *Tool hỗ trợ / Automation*, *Code thuê theo yêu cầu*), quy trình làm việc 4 bước và FAQ.
3. Khách nhấn **"Liên hệ báo giá"** ở gói dịch vụ quan tâm:
   - Hệ thống mở hộp thoại chọn kênh liên hệ nhanh (hiển thị rõ tên dịch vụ đang quan tâm).
   - Khách chọn 1 trong 4 kênh:
     - **Nhắn Zalo (`0783872425`)** → mở `https://zalo.me/0783872425` ở tab mới.
     - **Nhắn Facebook** → mở `https://www.facebook.com/nhienphongphan204/` ở tab mới.
     - **Gọi điện / Sao chép SĐT (`0783872425`)** → kích hoạt `tel:0783872425` hoặc copy SĐT vào clipboard.
     - **Gửi Email** → mở `mailto:Phanthnhien27@gmail.com?subject=[Báo giá] <Tên dịch vụ>`.

### Luồng 2: Khám phá & Lọc danh mục Tool hỗ trợ (Tools Discovery Flow)
1. Người dùng vào `/cong-cu`.
2. Hệ thống hiển thị thông báo minh bạch rằng các mục hiện tại là **mẫu minh họa định hướng & nhận phát triển theo yêu cầu**, kèm danh sách tool từ `src/data/tools.ts`.
3. Người dùng lọc tool theo danh mục/tag (dùng chung logic `tag-filter`).
4. Khi chọn 1 tool quan tâm, người dùng nhấn **"Đặt làm / Báo giá"** để mở hộp thoại 4 kênh liên hệ kèm tên tool tương ứng.

### Luồng 3: Thẩm định Hồ sơ & Dự án (Portfolio Verification Flow)
1. Nhà tuyển dụng hoặc khách hàng xem Trang chủ (`/`) để nắm tổng quan kỹ năng (`AboutSkillsSection`), kinh nghiệm (`ExperienceSection`) và các dự án tiêu biểu.
2. Chuyển sang `/du-an` để dùng bộ lọc đa tag (phép `AND`) kiểm tra dự án theo công nghệ cụ thể và mở Modal xem chi tiết dự án (bài toán, vai trò, điểm nổi bật, link GitHub/Demo).

### Luồng 4: Liên hệ trực tiếp tập trung (Direct Contact Flow)
1. Người dùng truy cập `/lien-he` hoặc cuộn xuống Footer ở bất kỳ trang nào.
2. Thực hiện thao tác nhanh trên 4 kênh: mở Zalo, mở Facebook, gọi điện / sao chép SĐT (`0783872425`), gửi email / sao chép Email (`Phanthnhien27@gmail.com`).
3. Khi bấm nút sao chép (SĐT hoặc Email), hệ thống sao chép vào Clipboard và hiển thị trạng thái *"Đã sao chép!"* trong 2 giây (có fallback an toàn nếu trình duyệt chặn quyền Clipboard).


---

## 3. Bổ sung Luồng Nghiệp Vụ Phiên bản v2.1 — Khởi Tạo & Tương Tác Cảnh 3D

### Căn cứ thực tế kỹ thuật
- Các trang Portfolio công nghệ ứng dụng WebGL chỉ phát huy hiệu quả khi **nội dung chính (Họ tên, Vai trò, Nút CTA) hiển thị tức thì trước**, còn lớp 3D được nâng cấp tăng dần (Progressive Enhancement) ở phía client. Nếu WebGL lỗi hoặc máy yếu, người dùng vẫn xem trọn vẹn nội dung và bấm nút liên hệ/dịch vụ bình thường.

### Luồng 5: Khởi tạo & Điều phối Cảnh 3D tại `HeroSection`
1. Trình duyệt tải trang chủ `/` đã render tĩnh (HTML/CSS hiển thị ngay phần chữ, Avatar và các nút CTA).
2. Component bao bọc `Hero3DWrapper` (`'use client'`) nạp bất đồng bộ `Hero3DCanvas` thông qua `next/dynamic({ ssr: false })`, hiển thị nền phát sáng nhẹ (loading fallback) trong lúc tải chunk.
3. Trước khi mount `<Canvas>`, module `src/extensions/three-scene` kiểm tra 3 điều kiện môi trường:
   - Trình duyệt có hỗ trợ ngữ cảnh WebGL (`webgl2` hoặc `webgl`) hay không?
   - Người dùng có bật `prefers-reduced-motion: reduce` hay không?
   - Thiết bị hiện tại là Desktop hay Mobile (áp dụng chế độ Mobile theo phương án người dùng chốt tại Checkpoint 1: tắt hẳn WebGL về nền tĩnh hoặc chạy bản nhẹ giảm mật độ).
4. Nếu đạt điều kiện: mount `<Canvas dpr={[1, 2]}>`, lắng nghe tọa độ chuột (đã chuẩn hóa `[-1, 1]`) để xoay/nghiêng vật thể mượt bằng nội suy `damp` trong `useFrame`.
5. Nếu mất ngữ cảnh WebGL (`webglcontextlost`) hoặc gặp lỗi runtime (Error Boundary): tự động hạ cấp an toàn về nền tĩnh mà không làm sập `HeroSection`.
