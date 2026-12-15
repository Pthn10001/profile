# Sơ Đồ Chi Tiết Chức Năng: Điều Hướng Responsive & Liên Hệ Nhanh

## 1. Sơ đồ luồng Thanh Điều Hướng (Navbar)

```mermaid
flowchart LR
    Load["Tải Navbar (Sticky Top)"] --> Viewport{"Kích thước màn hình?"}
    Viewport -->|"Desktop >= 768px"| DesktopNav["Hiển thị thanh menu ngang (Giới thiệu, Kỹ năng, Dự án, Kinh nghiệm, Liên hệ)"]
    Viewport -->|"Mobile < 768px"| MobileBtn["Hiển thị nút Hamburger (aria-expanded)"]
    MobileBtn -->|"Bấm mở"| Drawer["Mở danh sách liên kết dọc"]
    Drawer -->|"Bấm 1 mục"| ScrollClose["Cuộn mượt tới section + tự đóng Drawer"]
    DesktopNav -->|"Bấm 1 mục"| SmoothScroll["Cuộn mượt tới section tương ứng"]
```

## 2. Sơ đồ tuần tự Chức năng Sao Chép Email & Liên Hệ

```mermaid
sequenceDiagram
    actor User as Người dùng
    participant Contact as ContactFooter
    participant SafeLink as extensions/safe-link
    participant Clipboard as Browser Clipboard API

    Contact->>SafeLink: sanitizeUrl(social.url) & buildMailto(email)
    SafeLink-->>Contact: Các liên kết hợp lệ an toàn

    User->>Contact: Nhấn "Sao chép Email"
    Contact->>Clipboard: navigator.clipboard.writeText(email)
    alt Trình duyệt hỗ trợ & cấp quyền
        Clipboard-->>Contact: Thành công
        Contact-->>User: Đổi nhãn thành "Đã sao chép!" trong 2 giây
    else Bị chặn quyền / không hỗ trợ
        Clipboard-->>Contact: Lỗi Exception
        Contact-->>User: Hiển thị thông báo fallback với địa chỉ email để copy tay
    end
```
