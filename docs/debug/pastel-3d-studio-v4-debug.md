# Log Debug — Pastel 3D Isometric Room Studio (v4.0)

- **Ngày kiểm thử:** 2026-12-16
- **Môi trường:** Next.js `15.5.29` (`http://localhost:3006`), `three`, `@react-three/fiber@^9`, `@react-three/drei@^10`, Chrome DevTools Automation
- **Lỗi Console / Runtime:** `0` lỗi Console, `0` lỗi Page/Runtime

---

## Kịch bản kiểm tra & Kết quả thực tế

| STT | Kịch bản kiểm tra | Input / Thao tác | Kết quả thực tế (Output) | Trạng thái |
| :---: | :--- | :--- | :--- | :---: |
| 1 | Desktop Hero `1440x900` (`/`) | Mở `/` → chờ nạp 3D → bấm nút `🍓 Cho ăn` | Header có đủ 3 mục (`Trang chủ`, `Dự án`, `Liên hệ`) + nút `Cùng làm việc ♡`, đã bỏ sạch `Dịch vụ`. Đúng `1` `<canvas>` (`data-quality-tier="high"`) hiển thị phòng 3D Orthographic Isometric. Bấm `🍓 Cho ăn` cập nhật ngay bong bóng thoại thành `Mochi thích dâu tây!`. | ✅ Đạt |
| 2 | Giới thiệu & Kỹ năng (`/#gioi-thieu`) | Cuộn xuống khu vực Giới thiệu | Ảnh chân dung thật tải hoàn tất (`naturalWidth: 460`) cạnh thẻ kỹ năng tông Pastel sạch sẽ, dễ đọc. | ✅ Đạt |
| 3 | Mobile `375x812` (`/`) | Reload `/` ở `375x812` | Tự hạ chất lượng sang `data-quality-tier="low"`, `scrollWidth === 375px` (0 tràn ngang). | ✅ Đạt |
| 4 | Trang Dự án (`/du-an`) | Điều hướng tới `/du-an` | `document.querySelectorAll('canvas').length === 0` (cô lập phạm vi tuyệt đối), thanh lọc đa tag & 6 thẻ dự án hiển thị đồng bộ Pastel. | ✅ Đạt |

---

## Ảnh chụp minh chứng tự động

### 1. Hero Desktop — Little Coding Studio 3D (`/`)
![Pastel 3D Hero Desktop](./screenshots/v4-01-pastel-hero-desktop.png)

### 2. Giới thiệu (Ảnh chân dung thật) & Kỹ năng (`/#gioi-thieu`)
![Pastel About & Skills](./screenshots/v4-02-pastel-about.png)

### 3. Giao diện Mobile (`375x812`, `tier="low"`)
![Pastel Mobile](./screenshots/v4-03-pastel-mobile.png)

### 4. Trang Dự án (`/du-an`, `0` WebGL Canvas)
![Pastel Projects Page](./screenshots/v4-04-pastel-du-an.png)
