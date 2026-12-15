# 06. Sơ Đồ Tổng Quan Hệ Thống (System Architecture & Flows — v2.0)

## 1. Sơ đồ kiến trúc Đa trang (Multi-page Static Architecture)

```mermaid
flowchart TD
    subgraph DataLayer["Tầng Dữ Liệu Tĩnh (src/data/)"]
        D1["profile.ts (Hồ sơ + 4 kênh liên hệ)"]
        D2["services.ts (Dịch vụ, Quy trình, FAQ)"]
        D3["tools.ts (Danh mục Tool mẫu)"]
        D4["projects.ts (Danh sách dự án)"]
        D5["skills.ts & experience.ts"]
    end

    subgraph ExtensionsLayer["Module Mở Rộng Dùng Chung (src/extensions/)"]
        E1["tag-filter (Lọc đa tag & đếm tần suất)"]
        E2["safe-link (Kiểm tra http/https/mailto/tel)"]
        E3["clipboard (Sao chép SĐT & Email an toàn)"]
    end

    subgraph LayoutLayer["Khung Giao Diện Chung (src/app/layout.tsx)"]
        L1["Navbar (Next Link + Active Pathname)"]
        L2["ContactFooter (4 kênh: Zalo, FB, SĐT, Email)"]
    end

    subgraph PagesLayer["5 Trang Next.js App Router (src/app/)"]
        P1["/ (Trang chủ: Hero, Dịch vụ tóm tắt, Dự án tiêu biểu, Profile)"]
        P2["/dich-vu (Chi tiết dịch vụ, Quy trình 4 bước, FAQ, Modal báo giá)"]
        P3["/cong-cu (Danh mục Tool mẫu, Bộ lọc Tag, Modal đặt làm)"]
        P4["/du-an (Toàn bộ dự án, Bộ lọc đa tag, Modal chi tiết)"]
        P5["/lien-he (4 thẻ kênh liên hệ chi tiết & hướng dẫn báo giá)"]
    end

    D1 --> LayoutLayer
    D1 --> P1
    D1 --> P2
    D1 --> P3
    D1 --> P5
    D2 --> P1
    D2 --> P2
    D3 --> E1
    E1 --> P3
    D4 --> E1
    E1 --> P4
    D4 --> P1
    D5 --> P1
    E2 --> LayoutLayer
    E2 --> P2
    E2 --> P4
    E2 --> P5
    E3 --> LayoutLayer
    E3 --> P2
    E3 --> P3
    E3 --> P5
```

---

## 2. Sơ đồ điều hướng và luồng chuyển đổi Người dùng (User Journey)

```mermaid
flowchart LR
    Start(["Truy cập Website"]) --> Home["Trang chủ (/)"]
    Home --> Nav{"Chọn hướng khám phá"}

    Nav -->|"Cần thuê làm Web / Tool / Code"| Services["Trang Dịch vụ (/dich-vu)"]
    Nav -->|"Xem Tool hỗ trợ"| Tools["Trang Tool hỗ trợ (/cong-cu)"]
    Nav -->|"Kiểm tra năng lực / HR"| Projects["Trang Dự án (/du-an)"]
    Nav -->|"Muốn liên hệ ngay"| Contact["Trang Liên hệ (/lien-he)"]

    Services --> QuoteModal["Hộp thoại Liên hệ Báo giá"]
    Tools --> FilterTools["Lọc theo Tag/Danh mục"] --> QuoteModal
    Projects --> FilterProj["Lọc đa Tag + Modal Chi tiết"] --> Contact

    QuoteModal --> Channels["Chọn 1 trong 4 kênh"]
    Contact --> Channels
    Channels --> Z["Zalo: 0783872425"]
    Channels --> FB["Facebook: nhienphongphan204"]
    Channels --> Tel["Gọi / Copy SĐT: 0783872425"]
    Channels --> Mail["Gửi / Copy Email"]
```

---

## 3. Sơ đồ tuần tự Luồng Liên hệ Báo giá Dịch vụ / Tool

```mermaid
sequenceDiagram
    actor User as Khách hàng
    participant Card as Thẻ Dịch vụ / Tool
    participant Modal as QuoteContactModal
    participant SafeLink as safe-link & clipboard

    User->>Card: Bấm nút "Liên hệ báo giá"
    Card->>Modal: Mở Modal với subjectTitle (VD: "Thiết kế Web cá nhân")
    Modal-->>User: Hiển thị 4 kênh (Zalo, Facebook, SĐT, Email)
    alt Khách chọn Zalo hoặc Facebook
        User->>Modal: Bấm mở Zalo / Facebook
        Modal->>SafeLink: Kiểm tra URL hợp lệ (https)
        SafeLink-->>User: Mở tab mới tới Zalo / Facebook
    else Khách chọn Sao chép SĐT hoặc Email
        User->>Modal: Bấm "Sao chép"
        Modal->>SafeLink: copyToClipboard(text)
        SafeLink-->>Modal: Trả về thành công / fallback
        Modal-->>User: Hiển thị "Đã sao chép!" trong 2 giây
    else Khách chọn Gọi điện hoặc Gửi Email
        User->>Modal: Bấm Gọi điện (tel:) hoặc Gửi Email (mailto:)
        Modal->>SafeLink: Tạo đường dẫn tel: / mailto:?subject=...
        SafeLink-->>User: Kích hoạt ứng dụng gọi điện / email
    end
```


---

## 4. Bổ sung Sơ Đồ Kiến Trúc & Luồng Xử Lý 3D (v2.1 — `HeroSection`)

### 4.1. Sơ đồ kiến trúc tích hợp WebGL 3D (Code-splitting & Fallback)

```mermaid
flowchart TD
    HomePage["src/app/page.tsx (Server Component)"] --> Hero["HeroSection.tsx"]
    Hero --> Wrapper["Hero3DWrapper.tsx ('use client')"]
    Wrapper --> Check["src/extensions/three-scene (Kiểm tra WebGL, Mobile, Reduced Motion)"]
    Check -->|"Không hỗ trợ WebGL / Reduced Motion"| Fallback["Hero3DFallback (Nền tĩnh an toàn)"]
    Check -->|"Đạt điều kiện"| Dynamic["next/dynamic (ssr: false)"]
    Dynamic -->|"Đang tải chunk"| Fallback
    Dynamic -->|"Tải xong"| EB["Hero3DErrorBoundary"]
    EB -->|"Lỗi Runtime / Context Lost"| Fallback
    EB -->|"Ổn định"| Canvas["Hero3DCanvas (<Canvas dpr=[1,2]>)"]
    Canvas --> Scene["HeroSceneContent (Mesh / Particles + useFrame Damping)"]
```

### 4.2. Sơ đồ tuần tự Tương tác Chuột & Vòng lặp Render 3D

```mermaid
sequenceDiagram
    actor User as Người dùng
    participant Window as Browser Window
    participant Scene as HeroSceneContent (useFrame)
    participant Ext as three-scene (dampValue)
    participant GPU as WebGL Renderer

    User->>Window: Di chuyển chuột trên khu vực Hero
    Window->>Scene: Cập nhật tọa độ chuẩn hóa pointer (x, y ∈ [-1, 1])
    loop Mỗi khung hình (requestAnimationFrame)
        Scene->>Ext: dampValue(currentRot, targetRot, lambda, delta)
        Ext-->>Scene: Góc xoay mượt (độc lập tần số quét)
        Scene->>GPU: Cập nhật rotation / position cho Group 3D
        GPU-->>User: Hiển thị khung hình 3D mượt mà (DPR ≤ 2)
    end
```
