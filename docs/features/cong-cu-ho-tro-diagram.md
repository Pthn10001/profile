# Sơ Đồ Chức Năng: Danh Mục Tool Hỗ Trợ (`/cong-cu`)

```mermaid
flowchart TD
    Start(["Người dùng vào /cong-cu"]) --> Banner["Hiển thị Banner minh bạch: Mẫu minh họa & Nhận làm theo yêu cầu"]
    Banner --> Extract["tag-filter: extractTagStats(toolsData)"]
    Extract --> FilterBar["Hiển thị TagFilterBar (đơn vị: 'tool')"]
    FilterBar --> UserAction{"Người dùng chọn Tag?"}
    UserAction -->|"Có"| Filter["filterItemsByTags(tools, selectedTags) — Phép AND"]
    UserAction -->|"Tất cả"| All["Hiển thị toàn bộ danh sách tool"]
    Filter --> Check{"matchedCount > 0?"}
    Check -->|"Không"| Empty["Hiển thị Empty State + Nút 'Xem tất cả tool'"]
    Empty -->|"Đặt lại"| All
    Check -->|"Có"| Grid["Hiển thị lưới thẻ Tool kèm trạng thái"]
    All --> Grid
    Grid --> Order["Bấm 'Đặt làm / Báo giá'"]
    Order --> Modal["Mở QuoteContactModal (subjectTitle = 'Tool: <Tên Tool>')"]
```
