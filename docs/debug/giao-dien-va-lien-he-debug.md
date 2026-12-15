# Log Debug Chức Năng: Hero, Điều Hướng Responsive & Liên Hệ Nhanh

- **Ngày kiểm thử:** 15/12/2026
- **Môi trường:** `http://localhost:3000` (Desktop `1280×800` & Mobile `375×812`, Chrome DevTools Automation)
- **Lỗi Console ghi nhận:** `0` lỗi.

---

## 1. Kịch bản kiểm thử & Log thực thi thực tế

| STT | Kịch bản kiểm tra | Input / Thao tác | Output mong đợi | Kết quả thực tế | Trạng thái |
| :-: | :--- | :--- | :--- | :--- | :-: |
| 1 | Hiển thị Hero & Avatar GitHub (Desktop `1280×800`) | Truy cập `http://localhost:3000` | H1 `Phan Thị Hồng Nhiên`, brand `Pthn10001`, avatar GitHub tải thành công, 0 lỗi console | H1 đúng, ảnh avatar `naturalWidth: 460` (`complete: true`), 0 lỗi console | ✅ PASS |
| 2 | Sao chép Email & Liên kết xã hội | Cuộn tới `#lien-he`, bấm `Sao chép Email` | Nhãn nút đổi sang `Đã sao chép!`; link GitHub/Pages đúng URL an toàn | Nút đổi ngay thành `Đã sao chép!`; link trỏ đúng `github.com/Pthn10001` & `pthn10001.github.io` | ✅ PASS |
| 3 | Responsive Mobile (`375×812`) & Menu di động | Thu gọn viewport `375×812`, kiểm tra cuộn ngang, bấm nút Hamburger | `scrollWidth <= innerWidth`, mở ngăn điều hướng 5 mục | `scrollWidth (375) <= innerWidth (375)` (không tràn ngang), ngăn menu mở đủ 5 liên kết | ✅ PASS |

---

## 2. Ảnh chụp minh chứng tự động

### 2.1. Giao diện Desktop — Hero & Thanh điều hướng (`1280×800`)
![Desktop Hero và Navbar](./screenshots/01-desktop-hero-navbar.png)

### 2.2. Khu vực Liên hệ & Phản hồi Sao chép Email
![Khu vực Liên hệ và Sao chép Email](./screenshots/05-contact-copy-email.png)

### 2.3. Giao diện Mobile Responsive (`375×812`) & Menu di động mở
![Mobile Responsive và Menu di động](./screenshots/06-mobile-responsive-nav.png)
