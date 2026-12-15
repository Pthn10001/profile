# Log Debug Chức Năng: Bộ Lọc Dự Án Đa Tag & Modal Chi Tiết

- **Ngày kiểm thử:** 15/12/2026
- **Môi trường:** `http://localhost:3000` (Next.js 15.5.29, Chrome DevTools Automation, viewport `1280×800`)
- **Dữ liệu nguồn:** GitHub thật `https://github.com/Pthn10001` (**Phan Thị Hồng Nhiên**, 6 dự án tiêu biểu)
- **Lỗi Console ghi nhận:** `0` lỗi JavaScript/React/Network (đã khắc phục lỗi `404 /favicon.ico` từ lượt chạy đầu bằng việc bổ sung `src/app/icon.svg`).

---

## 1. Kịch bản kiểm thử & Log thực thi thực tế

| STT | Kịch bản kiểm tra | Input / Thao tác | Output mong đợi | Kết quả thực tế | Trạng thái |
| :-: | :--- | :--- | :--- | :--- | :-: |
| 1 | Trạng thái mặc định Bộ lọc | Cuộn tới `#du-an` | Hiển thị `6 / 6 dự án`, nút `Tất cả (6)` active | `Hiển thị 6 / 6 dự án`, 3 dự án `featured` nằm hàng đầu | ✅ PASS |
| 2 | Lọc đa Tag phép giao (`AND`) | Chọn `C++` → chọn tiếp `Testing` | Chỉ giữ các dự án có **cả 2 tag** `C++` và `Testing` | `Hiển thị 2 / 6 dự án`: `KTPM1` và `Lab1_VV_TestCases` | ✅ PASS |
| 3 | Trạng thái rỗng (Empty State) & Đặt lại | Đang chọn `C++` + `Testing`, chọn thêm `Docker` → bấm `Xem tất cả dự án` | Hiển thị `0 / 6 dự án`, thông báo Empty State + nút đặt lại; bấm nút quay về `6 / 6` | Khớp 100%, bấm `Xem tất cả dự án` khôi phục `6 / 6` | ✅ PASS |
| 4 | Modal Chi tiết Dự án & Đóng bằng `Esc` | Bấm `Xem chi tiết` trên thẻ `deloywweb` → nhấn phím `Escape` | Mở `[role="dialog"]` đầy đủ mô tả, 3 điểm nổi bật, 5 tag, link GitHub; `Esc` đóng modal | Modal mở đúng dữ liệu (`PHP`, `Blade`, `HTML`, `Docker`, `Nginx`, link `github.com/Pthn10001/deloywweb`); `Esc` đóng sạch khỏi DOM | ✅ PASS |

---

## 2. Lỗi phát hiện & Cách đã xử lý trong quá trình Debug

- **Lỗi lượt chạy 1:** Trình duyệt ghi nhận 1 lỗi mạng `GET /favicon.ico 404 (Not Found)`.
- **Nguyên nhân:** Dự án khởi tạo chưa có file biểu tượng `icon.svg` hoặc `favicon.ico` trong `src/app/`.
- **Khắc phục:** Tạo [icon.svg](file:///c:/Users/phant/OneDrive/Desktop/Proflie/src/app/icon.svg) theo cơ chế metadata icon chuẩn của Next.js App Router và hard-reload kiểm chứng lại → **0 lỗi Console**.

---

## 3. Ảnh chụp minh chứng tự động

### 3.1. Bộ lọc đa Tag (`C++` + `Testing` → 2 / 6 dự án)
![Bộ lọc đa Tag C++ và Testing](./screenshots/02-projects-multi-tag-filter.png)

### 3.2. Trạng thái rỗng khi không có dự án khớp (`C++` + `Testing` + `Docker` → 0 / 6)
![Trạng thái rỗng Empty State](./screenshots/03-projects-empty-state.png)

### 3.3. Hộp thoại xem chi tiết dự án (`deloywweb`)
![Modal chi tiết dự án deloywweb](./screenshots/04-project-detail-modal.png)
