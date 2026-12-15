# Log Debug — Trang Tool Hỗ Trợ (`/cong-cu`) & Trang Dự Án (`/du-an`) (v2.0)

- **Ngày kiểm thử:** 2026-12-15
- **Môi trường:** Next.js `15.5.29` (`http://localhost:3005`), Chrome DevTools Automation
- **Lỗi Console / Runtime:** `0` lỗi, `0` cảnh báo, `0` page error

---

## Kịch bản kiểm tra & Kết quả thực tế

| STT | Kịch bản kiểm tra | Input / Thao tác | Kết quả thực tế (Output) | Trạng thái |
| :---: | :--- | :--- | :--- | :---: |
| 1 | Trang Tool hỗ trợ (`/cong-cu`) & Bộ lọc Tag | Truy cập `/cong-cu` → Bấm chọn tag `Python` trên `TagFilterBar` | Banner minh bạch hiển thị rõ (mẫu minh họa & nhận làm theo yêu cầu). Khi chọn `Python`, bộ đếm cập nhật tức thì thành **"Hiển thị 3 / 4 tool"** và lưới thẻ lọc đúng 3 tool dùng `Python`. | ✅ Đạt |
| 2 | Trang Dự án (`/du-an`) | Truy cập `/du-an` | Tải đầy đủ thanh lọc đa tag (`Tất cả 6` + 20 tag kỹ năng) và toàn bộ 6 thẻ dự án từ v1.0, không lỗi hydration. | ✅ Đạt |

---

## Ảnh chụp minh chứng tự động

### 1. Trang Tool hỗ trợ đang lọc theo tag `Python` (`/cong-cu`)
![Trang Tool hỗ trợ lọc theo Python](./screenshots/v2-03-cong-cu-filter.png)

### 2. Trang Dự án đầy đủ với Bộ lọc đa tag (`/du-an`)
![Trang Dự án đầy đủ](./screenshots/v2-04-du-an.png)
