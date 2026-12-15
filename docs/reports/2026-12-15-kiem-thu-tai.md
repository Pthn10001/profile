# Báo Cáo Kiểm Thử Tải (Load Testing) — Web Profile Tĩnh

- **Ngày thực hiện:** 15/12/2026
- **Đối tượng kiểm thử:** Bản xuất tĩnh production (`out/`) phục vụ trên cổng cục bộ `127.0.0.1:4173`
- **Kịch bản:** 50 người dùng đồng thời (50 CCU) gửi tải liên tục trong `15,02 giây` vào 3 đường dẫn đại diện (`GET /`, `GET /icon.svg`, `GET /images/project-commerce.svg`).
- **Tổng số yêu cầu đã xử lý:** `73.783 requests` (`4.912,9 req/s`).

---

## 1. Bảng Đánh Giá Kiểm Thử Tải

| Chỉ số kiểm thử | Mục tiêu đề xuất | Kết quả thực tế | Trạng thái | Ghi chú |
| :--- | :--- | :--- | :---: | :--- |
| Số lượng người dùng (CCU) | 50 CCU trong 15 giây | 50 CCU trong 15,02 giây (73.783 requests; 4.912,9 req/s) | ✅ | Duy trì kết nối ổn định toàn phiên |
| Thời gian phản hồi TB (ms) | < 100 ms | 10,15 ms (p95: 16,10 ms; p99: 21,65 ms) | ✅ | Nhanh hơn mục tiêu ~10 lần |
| Tỷ lệ lỗi (%) | 0% | 0% (73.783 / 73.783 HTTP 200 OK) | ✅ | Không có lỗi timeout hay 4xx/5xx |
| Tài nguyên (CPU / RAM) | RAM < 200 MB, không crash | RAM đỉnh 168,2 MB; CPU tổng server+client ~167,9% (quy đổi 1 nhân) | ✅ | Ổn định, kết thúc sạch, không rò rỉ bộ nhớ |

---

## 2. Kết luận & Đánh giá Cơ chế Rollback
- **Kết luận:** Bản build tĩnh `out/` đạt **4/4 tiêu chí** kiểm thử tải ở mức 50 CCU với độ trễ trung bình `10,15 ms` và `0%` lỗi.
- **Trạng thái Rollback:** **Không cần kích hoạt Rollback.** Mã nguồn và bản build hiện tại sẵn sàng chuyển sang **Giai đoạn 5 (Kiểm soát Git, Xử lý Conflict & Đề xuất Commit)**.
