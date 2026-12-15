# Log Debug — Điều Hướng Đa Trang, Dịch Vụ & Liên Hệ 4 Kênh (v2.0)

- **Ngày kiểm thử:** 2026-12-15
- **Môi trường:** Next.js `15.5.29` (Local Dev Server `http://localhost:3005`), Chrome DevTools Automation
- **Lỗi Console / Runtime:** `0` lỗi, `0` cảnh báo, `0` page error

---

## Kịch bản kiểm tra & Kết quả thực tế

| STT | Kịch bản kiểm tra | Input / Thao tác | Kết quả thực tế (Output) | Trạng thái |
| :---: | :--- | :--- | :--- | :---: |
| 1 | Trang chủ (`/`) Desktop `1440x900` | Truy cập `/` | Navbar hiển thị đủ 5 mục (`Trang chủ` active với `aria-current="page"`), Hero hiển thị định vị cân bằng Profile + Dịch vụ, khối `Dịch vụ nhận làm` hiển thị 3 gói dịch vụ chuẩn. | ✅ Đạt |
| 2 | Trang Dịch vụ (`/dich-vu`) & Modal Báo giá | Truy cập `/dich-vu` → Bấm **"Liên hệ báo giá"** ở gói 1 → Nhấn phím `Esc` | Hiển thị đủ 3 gói dịch vụ, Quy trình 4 bước, 4 FAQ. Modal mở ra hiển thị đủ 4 kênh: Zalo (`0783 872 425`), Facebook (`nhienphongphan204`), Gọi điện (`tel:0783872425`), Email (`Phanthnhien27@gmail.com`). Nhấn `Esc` đóng modal sạch (`modalOpen: false`). | ✅ Đạt |
| 3 | Trang Liên hệ (`/lien-he`) & Sao chép SĐT | Truy cập `/lien-he` → Bấm **"Sao chép SĐT"** | Hiển thị đầy đủ 4 thẻ kênh liên hệ. Nút đổi ngay sang **"Đã sao chép!"**, không phát sinh lỗi clipboard. | ✅ Đạt |
| 4 | Responsive Mobile (`375x812`) & Menu di động | Mở `/dich-vu` ở `375x812` → Bấm nút Hamburger | Menu di động mở đủ 5 liên kết, mục `Dịch vụ` tô sáng active. `scrollWidth === clientWidth === 375px` (không tràn ngang). | ✅ Đạt |

---

## Ảnh chụp minh chứng tự động

### 1. Trang chủ Desktop (`/`)
![Trang chủ Desktop v2.0](./screenshots/v2-01-home-desktop.png)

### 2. Trang Dịch vụ & Hộp thoại Liên hệ Báo giá 4 kênh (`/dich-vu`)
![Trang Dịch vụ và Modal Báo giá](./screenshots/v2-02-dich-vu-quote-modal.png)

### 3. Trang Liên hệ 4 kênh & Trạng thái Đã sao chép SĐT (`/lien-he`)
![Trang Liên hệ 4 kênh](./screenshots/v2-05-lien-he-copy.png)

### 4. Giao diện Mobile & Menu điều hướng tại `/dich-vu` (`375x812`)
![Mobile Responsive Navigation](./screenshots/v2-06-mobile-nav-dich-vu.png)
