# Sơ Đồ Chi Tiết Chức Năng: Bộ Lọc Dự Án & Xem Chi Tiết (Projects Showcase)

## 1. Sơ đồ luồng xử lý lọc dự án và mở Modal

```mermaid
flowchart TD
    Init["Khởi tạo ProjectsSection với danh sách projects"] --> Sort["sortProjects(): featured trước, year giảm dần, title A-Z"]
    Sort --> Extract["extractTagStats(): HashMap đếm tag chuẩn hóa lowercase"]
    Extract --> RenderAll["Hiển thị thanh TagFilterBar + toàn bộ ProjectCard"]

    RenderAll --> Event{"Tương tác của người dùng"}
    Event -->|"Bấm nút 'Tất cả'"| Clear["selectedTags = []"]
    Event -->|"Bấm 1 Tag cụ thể"| Toggle["toggleTag(selectedTags, tag)"]
    Toggle --> Filter["filterProjectsByTags(): lọc phép giao AND bằng Set"]
    Clear --> Filter

    Filter --> Check{"filteredProjects.length > 0?"}
    Check -->|"Có"| ShowGrid["Render ProjectCard kèm bộ đếm kết quả"]
    Check -->|"Không"| ShowEmpty["Render Empty State + nút 'Đặt lại bộ lọc'"]
    ShowEmpty -->|"Bấm Đặt lại"| Clear

    Event -->|"Bấm vào thẻ ProjectCard"| OpenModal["activeProject = project"]
    OpenModal --> LockScroll["Khóa cuộn body + lắng nghe phím Escape"]
    LockScroll --> ModalAction{"Đóng Modal?"}
    ModalAction -->|"Bấm X / Backdrop / phím Esc"| CloseModal["activeProject = null + mở khóa cuộn body"]
```

## 2. Sơ đồ tuần tự giữa các Component

```mermaid
sequenceDiagram
    actor User as Người dùng
    participant Section as ProjectsSection
    participant FilterBar as TagFilterBar
    participant Engine as extensions/tag-filter
    participant Card as ProjectCard
    participant Modal as ProjectDetailModal

    Section->>Engine: sortProjects(projects) & extractTagStats(projects)
    Engine-->>Section: sortedProjects, tagStats
    Section->>FilterBar: Truyền tagStats & selectedTags

    User->>FilterBar: Chọn tag "Next.js" rồi chọn thêm "TypeScript"
    FilterBar->>Section: onToggleTag(tag)
    Section->>Engine: filterProjectsByTags(sortedProjects, selectedTags)
    Engine-->>Section: filteredProjects (khớp cả 2 tag)
    Section->>Card: Render danh sách dự án khớp

    User->>Card: Nhấn "Xem chi tiết"
    Card->>Section: onSelectProject(project)
    Section->>Modal: Mở Modal với project đang chọn
    User->>Modal: Nhấn Esc hoặc nút Đóng
    Modal->>Section: onClose()
```
