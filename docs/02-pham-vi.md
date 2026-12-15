# 02. Phạm Vi Dự Án (Scope — Phiên bản v2.0)

Tài liệu này **chốt cứng phạm vi** nâng cấp từ v1.0 (One-page Profile) lên **v2.0 (Đa trang: Profile Cá Nhân & Dịch Vụ Lập Trình / Tool Hỗ Trợ)** nhằm đảm bảo triển khai đúng trọng tâm, không phát sinh ngoài kế hoạch.

---

## 1. Hạng mục CÓ LÀM (In-Scope — v2.0)

### 1.1. Kiến trúc Đa trang (Next.js App Router)
Nâng cấp hệ thống điều hướng và chia thành **5 trang chính** dùng chung `Navbar` và `ContactFooter` trong `src/app/layout.tsx`:
1. **`/` — Trang chủ (Home):**
   - **Hero Section:** Thông tin định vị cân bằng (Hồ sơ Kỹ sư phần mềm & Nhận phát triển Web / Tool / Code thuê), 2 nút CTA chính (*Xem dịch vụ* → `/dich-vu` và *Xem dự án* → `/du-an`) cùng liên kết nhanh.
   - **Dịch vụ nổi bật (Services Preview):** Tóm tắt 3 mảng dịch vụ chính kèm nút chuyển sang `/dich-vu`.
   - **Dự án tiêu biểu (Featured Projects Preview):** Hiển thị các dự án `featured` kèm nút *"Xem tất cả dự án"* → `/du-an`.
   - **Giới thiệu & Kỹ năng (`AboutSkillsSection`)** và **Kinh nghiệm & Học vấn (`ExperienceSection`)** giữ nguyên làm nền tảng hồ sơ.
2. **`/dich-vu` — Trang Dịch vụ & Quy trình:**
   - Danh sách các nhóm dịch vụ cốt lõi:
     - *Thiết kế Web cá nhân / Portfolio / Landing Page*
     - *Phát triển Tool hỗ trợ / Automation / Tiện ích*
     - *Code thuê theo yêu cầu (Web App, API, Mobile, Bài tập lớn/Đồ án)*
   - Mỗi thẻ dịch vụ gồm: mô tả, đối tượng phù hợp, đầu ra bàn giao, công nghệ áp dụng, nhãn giá **"Liên hệ báo giá"** và nút mở lựa chọn liên hệ nhanh (Zalo / Facebook / Gọi điện / Email).
   - **Quy trình làm việc 4 bước:** *Tiếp nhận yêu cầu → Tư vấn & Báo giá → Thiết kế & Lập trình (Demo) → Bàn giao & Hỗ trợ*.
   - **Câu hỏi thường gặp (FAQ)** ngắn gọn về báo giá, thời gian và bảo hành.
3. **`/cong-cu` — Trang Tool Hỗ trợ:**
   - Giới thiệu khu vực tool hỗ trợ (ghi chú rõ hiện hiển thị **mẫu minh họa & nhận phát triển theo yêu cầu**, dữ liệu đặt trong `src/data/tools.ts` để chủ sở hữu dễ cập nhật tool thật sau này).
   - Tích hợp bộ lọc theo danh mục/tag (tái sử dụng module `src/extensions/tag-filter`).
   - Thẻ Tool hiển thị: tên tool, nhóm danh mục, trạng thái (*Mẫu minh họa* / *Nhận làm theo yêu cầu*), mô tả tính năng, công nghệ và nút **Liên hệ báo giá / Đặt làm tương tự**.
4. **`/du-an` — Trang Dự án:**
   - Chuyển toàn bộ khu vực `ProjectsSection` (bộ lọc đa tag, lưới dự án đầy đủ, modal chi tiết) thành một trang chuyên biệt có metadata SEO riêng.
5. **`/lien-he` — Trang Liên hệ:**
   - Tổng hợp đầy đủ **4 kênh liên hệ chính thức**:
     - **Zalo:** `0783872425` (`https://zalo.me/0783872425`)
     - **Facebook:** `https://www.facebook.com/nhienphongphan204/`
     - **Số điện thoại:** `0783872425` (`tel:0783872425` + nút sao chép SĐT)
     - **Email:** `Phanthnhien27@gmail.com` (`mailto:Phanthnhien27@gmail.com` + nút sao chép Email)
   - Hiển thị vị trí, thời gian phản hồi dự kiến và gợi ý thông tin nên chuẩn bị khi nhắn báo giá.

### 1.2. Nâng cấp Tầng Dữ Liệu & Giao diện dùng chung
- Cập nhật `src/data/profile.ts` bổ sung SĐT, Zalo, Facebook và thông điệp định vị cân bằng Profile + Dịch vụ.
- Tạo mới `src/data/services.ts` (dịch vụ, quy trình 4 bước, FAQ) và `src/data/tools.ts` (danh sách tool mẫu chuẩn hóa).
- Cập nhật `Navbar` hỗ trợ điều hướng đa trang (`next/link`) kèm trạng thái **active route** (`usePathname`) rõ ràng trên cả Desktop và Mobile.
- Cập nhật `ContactFooter` tích hợp đầy đủ 4 kênh liên hệ (Zalo, Facebook, SĐT, Email) và điều hướng nhanh tới các trang.
- Mở rộng `src/extensions/safe-link` hỗ trợ an toàn cho giao thức `tel:` bên cạnh `http:`, `https:`, `mailto:`.

### 1.3. Chất lượng & Tương thích
- Responsive chuẩn trên Mobile (375px), Tablet (768px), Desktop (1280px+).
- Giữ nguyên tông màu **Dark Tech** (`#0B1120`, Slate, Sky `#38BDF8`) nhất quán với v1.0.
- Toàn bộ nội dung và tài liệu 100% Tiếng Việt.

---

## 2. Hạng mục KHÔNG LÀM (Out-of-Scope trong v2.0)

- ❌ Backend API, Database, trang Admin/CMS, đăng nhập/đăng ký người dùng.
- ❌ Cổng thanh toán trực tuyến, giỏ hàng hoặc bảng giá cố định theo từng gói (tất cả dịch vụ/tool đều dùng **Liên hệ báo giá**).
- ❌ Form gửi tin nhắn lưu DB hoặc gửi webhook Telegram/Email qua server (chỉ dùng liên hệ trực tiếp 4 kênh: Zalo, Facebook, SĐT, Email).
- ❌ Chạy trực tiếp các mini-tool phức tạp phía server trên `/cong-cu` (v2.0 tập trung trưng bày danh mục tool & nhận đặt làm theo yêu cầu).
- ❌ Chuyển đổi Dark/Light mode hoặc đa ngôn ngữ (i18n).

---

## 3. Đề xuất mở rộng tương lai (Backlog v3.0 — tham khảo)
- Tích hợp Form nhận yêu cầu báo giá gửi trực tiếp về Telegram Bot / Email (Resend).
- Tích hợp các mini-tool chạy trực tiếp phía client ngay trong `/cong-cu/[slug]`.
- Bổ sung trang Blog chia sẻ kiến thức kỹ thuật (MDX) để tăng traffic SEO tự nhiên.


---

## 4. Bổ sung Phạm Vi Phiên bản v2.1 — Giao Diện 3D Tương Tác (Strict Scope)

### 4.1. Hạng mục CÓ LÀM (In-Scope — v2.1)
1. **Tích hợp 01 WebGL `<Canvas>` 3D duy nhất trong `src/components/HeroSection.tsx`:**
   - Tách riêng Client Component có `'use client'` và nạp động qua `next/dynamic` với `{ ssr: false, loading: ... }` để không ảnh hưởng SSR/Static Export.
   - Hỗ trợ tương tác mượt theo con trỏ chuột (xoay/nghiêng nội suy êm — damped interpolation).
   - Phong cách 3D chính thức sẽ chốt theo lựa chọn của người dùng tại **CHECKPOINT 1** (khối hình học công nghệ phát sáng / nền hạt 3D / model `.glb` nhẹ).
2. **Tối ưu hiệu năng & Cơ chế Fallback an toàn:**
   - Giới hạn mật độ điểm ảnh `dpr={[1, 2]}` (hoặc `[1, 1.5]` trên thiết bị cấu hình trung bình).
   - Có trạng thái `loading` mượt (không gây nhảy bố cục — CLS = 0).
   - Có cơ chế fallback / giảm hiệu ứng trên thiết bị di động, trình duyệt không hỗ trợ WebGL hoặc người dùng bật `prefers-reduced-motion: reduce`.
3. **Tách module mở rộng 3D dùng chung (`src/extensions/three-scene/`):**
   - Tách các hàm kiểm tra hỗ trợ WebGL, phát hiện thiết bị di động / `prefers-reduced-motion`, nội suy chuyển động chuột (`lerp/damp`) và cấu hình cảnh 3D.
   - Ghi chú rõ phạm vi hiện chỉ áp dụng cho dự án này và liệt kê các phần cần bổ sung nếu mở rộng đa dự án.
4. **Cấu hình tương thích Build & CI/CD:**
   - Bổ sung `transpilePackages: ['three']` trong `next.config.ts` và cài phiên bản tương thích React 19 (`@react-three/fiber` v9, `@react-three/drei` v10, `three`, `@types/three`).
   - Đảm bảo `npm run typecheck`, `npm run build` (`output: 'export'`) và workflow `.github/workflows/deploy-vps.yml` chạy thông suốt không lỗi.

### 4.2. Hạng mục KHÔNG LÀM (Out-of-Scope — v2.1)
- ❌ Không chỉnh sửa logic nghiệp vụ, dữ liệu `src/data/*`, bộ lọc `TagFilterBar`, hộp thoại báo giá `QuoteContactModal` hay refactor các component không liên quan.
- ❌ Không nhúng WebGL `<Canvas>` vào từng thẻ `ProjectCard` hay các trang `/dich-vu`, `/du-an`, `/lien-he`.
- ❌ Không dùng physics engine nặng, post-processing bloom đa tầng gây tụt FPS hoặc tải model 3D dung lượng lớn (> 500KB).
