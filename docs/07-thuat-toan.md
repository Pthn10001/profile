# 07. Đề Xuất Thuật Toán & Tối Ưu Hiệu Năng (v2.0)

Phiên bản v2.0 kế thừa các thuật toán cốt lõi của v1.0 và tổng quát hóa chúng để dùng chung cho cả **Dự án (`/du-an`)** và **Tool hỗ trợ (`/cong-cu`)**, đồng thời tối ưu hiệu năng điều hướng đa trang trên Next.js App Router.

---

## 1. Tổng quát hóa Thuật toán Trích xuất & Lọc Đa Tag (Generic Tag Engine)

- **Bài toán:** Cả `/du-an` (`ProjectItem[]`) và `/cong-cu` (`ToolItem[]`) đều cần trích xuất tag duy nhất kèm tần suất, chuẩn hóa không phân biệt hoa/thường và lọc theo tập tag đã chọn.
- **Giải pháp đề xuất:** Nâng cấp `src/extensions/tag-filter/index.ts` bằng **TypeScript Generics (`T extends { tags: readonly string[] }`)**:
  - `extractTagStats<T>(items: readonly T[])`: Duyệt 1 lần dùng **Hash Map (`Map<string, { label: string; count: number }>`)** + `Set` cục bộ tránh đếm trùng trong cùng 1 phần tử. Độ phức tạp: `O(N * K + T log T)`.
  - `filterItemsByTags<T>(items: readonly T[], selectedTags: readonly string[])`: Dùng **Set-based Membership Lookup** (phép giao `AND`) kết hợp `useMemo` ở component. Độ phức tạp: `O(N * (K + M))`, thời gian thực thi `< 1ms`.
- **Lý do chọn:** Tránh lặp lại code giữa 2 trang `/du-an` và `/cong-cu` (đúng nguyên tắc Clean Code & tách module phần phát triển thêm), đảm bảo hành vi nhất quán và dễ kiểm thử.

---

## 2. Thuật toán Sắp xếp Ưu tiên Dự án (`sortProjects`)
Giữ nguyên từ v1.0: **Multi-key Deterministic Sort** (`featured` trước → `year` giảm dần → `title.localeCompare` tăng dần) với độ phức tạp `O(N log N)`, đảm bảo tính bất biến (immutability) và khớp 100% giữa SSG và Client Hydration.

---

## 3. Thuật toán Xác thực Liên kết Đa giao thức (`sanitizeUrl` — Mở rộng v2.0)

- **Bài toán:** Web v2.0 sử dụng 4 loại liên kết: `https://` (Zalo, Facebook, GitHub, Demo), `http://`, `mailto:` (Email kèm tiêu đề), và `tel:` (Số điện thoại gọi trực tiếp). Cần ngăn chặn triệt để các URL độc hại (`javascript:`, `data:`) hoặc chuỗi số điện thoại sai định dạng.
- **Thuật toán đề xuất:**
  1. Kiểm tra rỗng / `trim()`.
  2. Parse bằng `new URL(trimmed)` trong khối `try/catch`.
  3. Kiểm tra giao thức nằm trong danh sách cho phép (`ALLOWED_PROTOCOLS = new Set(['http:', 'https:', 'mailto:', 'tel:'])`).
  4. Riêng với `tel:`, kiểm tra phần thân chỉ chứa ký tự hợp lệ `/^[+\d\s()-]{8,20}$/`.
  5. Với `mailto:` kèm tiêu đề báo giá, dùng `encodeURIComponent(subject)` để tránh vỡ ký tự Tiếng Việt có dấu.
- **Độ phức tạp:** `O(L)` với `L` là độ dài chuỗi URL (~micro-giây).

---

## 4. Module Sao chép Clipboard An toàn có Fallback (`copyTextWithFallback`)

- **Bài toán:** Cả Footer, trang `/lien-he` và `QuoteContactModal` đều cần sao chép **Số điện thoại** và **Email**.
- **Thuật toán đề xuất:** Tách thành module dùng chung `src/extensions/clipboard/index.ts`:
  1. Ưu tiên gọi `navigator.clipboard.writeText(value)` khi chạy trên Secure Context (`https://` hoặc `localhost`).
  2. Nếu bị chặn quyền hoặc không hỗ trợ → trả về trạng thái `fallback` để UI hiển thị thông báo hướng dẫn copy thủ công, không gây crash uncaught error.
  3. Dùng timer `2000ms` kèm cleanup khi unmount để tránh memory leak.

---

## 5. Chiến lược Tối ưu Hiệu năng Đa trang (Next.js App Router)

| Hạng mục | Giải pháp kỹ thuật | Mục tiêu đạt được |
| :--- | :--- | :--- |
| **Static Site Generation (SSG)** | Toàn bộ 5 route (`/`, `/dich-vu`, `/cong-cu`, `/du-an`, `/lien-he`) là Server Component mặc định, chỉ tải JS cho các đảo tương tác (`Navbar`, `ProjectsSection`, `ToolsSection`, `QuoteContactModal`, nút copy). | First Load JS nhỏ, LCP < 2.0s trên mọi trang. |
| **Prefetching với `next/link`** | Dùng `<Link>` cho toàn bộ liên kết nội bộ trên Navbar, Hero và thẻ tóm tắt. | Chuyển đổi giữa 5 trang gần như tức thì. |
| **Shared Root Layout** | Đặt `Navbar` và `ContactFooter` trong `src/app/layout.tsx` để không mount lại khi chuyển trang. | Giảm re-render và giữ mượt giao diện. |
