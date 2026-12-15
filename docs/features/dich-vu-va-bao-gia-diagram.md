# Sơ Đồ Chức Năng: Dịch Vụ & Hộp Thoại Báo Giá 4 Kênh

## 1. Sơ đồ luồng tương tác Trang `/dich-vu`

```mermaid
flowchart TD
    Start(["Khách vào /dich-vu"]) --> View["Xem 3 nhóm dịch vụ (Thiết kế Web, Tool hỗ trợ, Code thuê)"]
    View --> ReadMore["Xem Quy trình 4 bước & FAQ"]
    View --> ClickQuote["Bấm 'Liên hệ báo giá' trên gói dịch vụ"]
    ClickQuote --> OpenModal["Mở QuoteContactModal (truyền subjectTitle)"]
    OpenModal --> Choose{"Chọn kênh liên hệ"}
    Choose -->|"Zalo"| Zalo["Mở https://zalo.me/0783872425"]
    Choose -->|"Facebook"| FB["Mở https://www.facebook.com/nhienphongphan204/"]
    Choose -->|"SĐT"| Tel["Gọi tel:0783872425 hoặc Copy SĐT"]
    Choose -->|"Email"| Mail["Mở mailto: kèm tiêu đề [Liên hệ báo giá] hoặc Copy Email"]
    OpenModal -->|"Đóng (X / Esc / Backdrop)"| View
```

## 2. Sơ đồ tuần tự Xử lý `QuoteContactModal`

```mermaid
sequenceDiagram
    actor User as Khách hàng
    participant Catalog as ServicesCatalogSection
    participant Modal as QuoteContactModal
    participant SafeLink as safe-link
    participant Clip as clipboard

    User->>Catalog: Bấm "Liên hệ báo giá" (Dịch vụ X)
    Catalog->>Modal: setSelectedSubject("Dịch vụ X")
    Modal->>SafeLink: sanitizeExternalUrl(zaloUrl, facebookUrl) & buildTelHref & buildMailtoHref
    Modal-->>User: Hiển thị 4 kênh liên hệ với tiêu đề Dịch vụ X
    User->>Modal: Bấm "Sao chép" SĐT hoặc Email
    Modal->>Clip: copyTextSafely(value)
    Clip-->>Modal: 'copied' | 'fallback'
    Modal-->>User: Hiển thị "Đã sao chép" (2s) hoặc hướng dẫn copy thủ công
```
