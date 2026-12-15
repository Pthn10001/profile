# 03. Yêu Cầu Hệ Thống (Requirements — Phiên bản v2.0)

## 1. Yêu cầu chức năng (Functional Requirements — FR)

| Mã | Nhóm | Mô tả yêu cầu | Mức ưu tiên |
| :--- | :--- | :--- | :---: |
| **FR-01** | Điều hướng đa trang | Thanh `Navbar` cố định (sticky) hiển thị 5 liên kết trang: *Trang chủ* (`/`), *Dịch vụ* (`/dich-vu`), *Tool hỗ trợ* (`/cong-cu`), *Dự án* (`/du-an`), *Liên hệ* (`/lien-he`); đánh dấu rõ trang đang mở (active state) và thu gọn thành menu mobile trên màn hình nhỏ. | Bắt buộc |
| **FR-02** | Trang chủ cân bằng | Hiển thị Hero giới thiệu cân bằng giữa hồ sơ Lập trình viên và dịch vụ thiết kế web/tool/code thuê; hiển thị khối *Dịch vụ nổi bật*, *Dự án tiêu biểu*, *Giới thiệu & Kỹ năng* và *Kinh nghiệm*. | Bắt buộc |
| **FR-03** | Trang Dịch vụ | Hiển thị đầy đủ các nhóm dịch vụ (Thiết kế web cá nhân, Tool hỗ trợ, Code thuê theo yêu cầu), mô tả đầu ra, công nghệ, nhãn **Liên hệ báo giá**, quy trình làm việc 4 bước và mục FAQ. | Bắt buộc |
| **FR-04** | Hành động Liên hệ báo giá | Tại mỗi dịch vụ hoặc tool, người dùng bấm **Liên hệ báo giá** sẽ mở hộp thoại/khối chọn nhanh 4 kênh (Zalo, Facebook, Gọi điện / Copy SĐT, Email) có sẵn tiêu đề gợi ý ngữ cảnh dịch vụ. | Bắt buộc |
| **FR-05** | Trang Tool hỗ trợ | Hiển thị danh mục tool mẫu (có ghi chú minh họa & nhận phát triển theo yêu cầu) kèm bộ lọc theo tag/danh mục và nút **Đặt làm / Liên hệ báo giá**. | Bắt buộc |
| **FR-06** | Trang Dự án | Hiển thị toàn bộ dự án kèm bộ lọc đa tag (phép `AND`), đếm kết quả, trạng thái rỗng và Modal xem chi tiết dự án (tái sử dụng và nâng cấp từ v1.0). | Bắt buộc |
| **FR-07** | Trang Liên hệ & Footer | Cung cấp đầy đủ 4 kênh chính thức: **Zalo (`0783872425`)**, **Facebook (`nhienphongphan204`)**, **SĐT (`0783872425` — hỗ trợ `tel:` và sao chép)** và **Email (`Phanthnhien27@gmail.com` — hỗ trợ `mailto:` và sao chép)** với phản hồi trạng thái *"Đã sao chép!"*. | Bắt buộc |
| **FR-08** | Quản lý dữ liệu tĩnh | Toàn bộ nội dung Profile, Dịch vụ, Quy trình, FAQ, Tool, Dự án, Kinh nghiệm lưu tập trung trong `src/data/*.ts` với TypeScript strict schema. | Bắt buộc |
| **FR-09** | An toàn liên kết | Kiểm tra hợp lệ giao thức (`https:`, `http:`, `mailto:`, `tel:`) cho mọi liên kết ngoài/liên hệ; mở tab mới kèm `rel="noopener noreferrer"` cho link web. | Bắt buộc |

---

## 2. Yêu cầu phi chức năng (Non-Functional Requirements — NFR)

| Mã | Hạng mục | Tiêu chí cụ thể |
| :--- | :--- | :--- |
| **NFR-01** | Hiệu năng (Performance) | Các trang đều render tĩnh (SSG) qua Next.js App Router; LCP < 2.0 giây; chuyển trang client-side qua `next/link` mượt mà (< 150ms); lọc dự án/tool phản hồi < 50ms. |
| **NFR-02** | Tương thích thiết bị (Responsive) | Không vỡ layout, không cuộn ngang thừa trên các độ rộng 375px (Mobile), 768px (Tablet), 1280px & 1440px (Desktop) cho tất cả 5 trang. |
| **NFR-03** | Khả năng tiếp cận (Accessibility) | Hỗ trợ điều hướng bàn phím (`Tab`, `Enter`, `Esc`), `aria-current="page"` trên Navbar, độ tương phản chữ ≥ 4.5:1 (WCAG AA), cấu trúc heading chuẩn (`h1` duy nhất mỗi trang). |
| **NFR-04** | SEO Đa trang | Mỗi route (`/`, `/dich-vu`, `/cong-cu`, `/du-an`, `/lien-he`) có `title` và `description` riêng biệt tối ưu cho tìm kiếm Tiếng Việt. |
| **NFR-05** | Bảo mật (Security) | Chống XSS qua React JSX; xác thực protocol URL (`http/https/mailto/tel`) qua module `safe-link`; không lộ thông tin nhạy cảm hay khóa bí mật. |
| **NFR-06** | Khả năng bảo trì (Maintainability) | Tuân thủ Clean Code, tách riêng phần dùng chung (`ContactChannels`, `QuoteContactModal`, `tag-filter`, `safe-link`); `tsc --noEmit`, `npm run lint` và `npm run build` đạt 0 lỗi. |


---

## 3. Bổ sung Yêu Cầu Phiên bản v2.1 — Giao Diện 3D (`HeroSection`)

### 3.1. Yêu cầu chức năng (FR-3D)
| Mã | Nhóm | Mô tả yêu cầu | Mức ưu tiên |
| :--- | :--- | :--- | :---: |
| **FR-10** | Khung 3D Hero | Hiển thị 01 WebGL `<Canvas>` 3D trong `src/components/HeroSection.tsx`, nạp động qua `next/dynamic(..., { ssr: false })` để đảm bảo Static Export thành công. | Bắt buộc |
| **FR-11** | Tương tác chuột | Khi người dùng di chuyển chuột trên vùng Hero (Desktop), đối tượng/cảnh 3D xoay hoặc nghiêng mượt theo vị trí con trỏ mà không chặn thao tác bấm nút CTA hay chọn văn bản (`pointer-events` hợp lý). | Bắt buộc |
| **FR-12** | Trạng thái Loading & Fallback | Hiển thị nền/placeholder nhẹ trong lúc chunk 3D đang tải; tự động chuyển về giao diện nền tĩnh dự phòng (Static Fallback) nếu WebGL không khả dụng, xảy ra lỗi `webglcontextlost`, hoặc người dùng bật `prefers-reduced-motion`. | Bắt buộc |
| **FR-13** | Tách module 3D | Tách logic kiểm tra WebGL, phát hiện cấu hình hiển thị và hàm nội suy chuyển động vào `src/extensions/three-scene/` theo chuẩn module mở rộng. | Bắt buộc |

### 3.2. Yêu cầu phi chức năng (NFR-3D)
| Mã | Hạng mục | Tiêu chí cụ thể |
| :--- | :--- | :--- |
| **NFR-07** | Hiệu năng & FPS | Giới hạn `dpr` tối đa `2`; giữ tốc độ khung hình ổn định (mục tiêu ≥ 50–60 FPS trên Desktop); tự động dừng hoặc giảm hoạt động khi tab trình duyệt ẩn (`document.visibilityState`). |
| **NFR-08** | Ngân sách Bundle | Toàn bộ code Three.js/R3F chỉ được tải ở trang chủ (`/`) thông qua code-splitting (`next/dynamic`), **0 KB Three.js** tải thừa sang các trang `/dich-vu`, `/du-an`, `/lien-he`. |
| **NFR-09** | Tương thích React 19 & Export | Cài đúng bộ phiên bản tương thích React 19 (`@react-three/fiber@^9`, `@react-three/drei@^10`) và `transpilePackages: ['three']` trong `next.config.ts`; `npm run typecheck` và `npm run build` đạt 0 lỗi. |
| **NFR-10** | Khả năng đọc chữ & Tiếp cận | Hiệu ứng 3D không làm giảm độ tương phản chữ (WCAG AA ≥ 4.5:1) trên Hero; gắn `aria-hidden="true"` cho lớp trang trí WebGL để không gây nhiễu trình đọc màn hình. |
