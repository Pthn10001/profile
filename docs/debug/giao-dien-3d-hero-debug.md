# Log Debug — Giao Diện 3D Tương Tác (`HeroSection` — v2.1)

- **Ngày kiểm thử:** 2026-12-15
- **Môi trường:** Next.js `15.5.29` (`http://localhost:3006`), `three`, `@react-three/fiber@^9`, `@react-three/drei@^10`, Chrome DevTools Automation
- **Lỗi Console / Runtime:** `0` lỗi Console, `0` lỗi Page/Runtime

---

## Kịch bản kiểm tra & Kết quả thực tế

| STT | Kịch bản kiểm tra | Input / Thao tác | Kết quả thực tế (Output) | Trạng thái |
| :---: | :--- | :--- | :--- | :---: |
| 1 | Desktop `1440x900` — WebGL 3D & Parallax | Truy cập `/` → chờ nạp động chunk 3D → di chuột tới `(300,300)` và `(1100,260)` → kiểm tra nút CTA | `[data-testid="hero-3d-canvas-layer"]` hiện diện với `data-quality-tier="high"`; đúng `1` `<canvas>` (`1425x639`) hiển thị rõ khối Wireframe Icosahedron, vòng quỹ đạo và trường hạt. `elementFromPoint` chạm trực tiếp nút **"Xem dịch vụ & Báo giá"** (`pointer-events-none` hoạt động đúng, không chặn CTA). | ✅ Đạt |
| 2 | Mobile `375x812` — Chế độ 3D nhẹ & Responsive | Resize `375x812` → reload `/` | `readEnvironmentCapabilities()` tự chuyển sang `data-quality-tier="low"` (110 hạt, `dpr [1, 1.5]`), đúng `1` `<canvas>`, `scrollWidth === 375px` (0 tràn ngang), chữ và CTA đọc rõ nét. | ✅ Đạt |
| 3 | Cô lập phạm vi tại `/dich-vu` (`1440x900`) | Điều hướng tới `/dich-vu` | `document.querySelectorAll('canvas').length === 0`, không mount `Hero3DWrapper` hay tải Three.js ở trang khác. | ✅ Đạt |

> **Ghi chú kỹ thuật:** Ghi nhận 1 cảnh báo không ảnh hưởng hoạt động từ nội bộ `@react-three/fiber` (`THREE.Clock deprecated` trong bản Three.js mới nhất) chỉ xuất hiện trên `/` — không phát sinh lỗi runtime hay rò rỉ sang trang khác.

---

## Ảnh chụp minh chứng tự động

### 1. Giao diện 3D HeroSection trên Desktop (`1440x900`, `tier="high"`)
![Hero 3D Desktop](./screenshots/v21-01-hero-3d-desktop.png)

### 2. Giao diện 3D HeroSection trên Mobile (`375x812`, `tier="low"`)
![Hero 3D Mobile](./screenshots/v21-02-hero-3d-mobile.png)

### 3. Kiểm chứng cô lập phạm vi tại `/dich-vu` (`0` WebGL Canvas)
![Dich vu No Canvas](./screenshots/v21-03-dich-vu-no-canvas.png)
