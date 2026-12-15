# 05. Đặc Tả Chi Tiết Hệ Thống & Giao Diện (Specification — v2.0)

Tài liệu gồm 2 phần tách biệt: **(A) Đặc tả thành phần chức năng hệ thống** và **(B) Đặc tả bộ khung giao diện (UI Framework/Layout)**.

---

## PHẦN A: ĐẶC TẢ THÀNH PHẦN CHỨC NĂNG HỆ THỐNG

### 1. Cấu trúc dữ liệu tĩnh (`src/data/` & `src/types/portfolio.ts`)

#### 1.1. Mở rộng `ProfileData` (`src/data/profile.ts`)
Giữ nguyên các trường v1.0 và bổ sung thông tin liên hệ 4 kênh:
- `phone: string` — `'0783872425'`
- `phoneDisplay: string` — `'0783 872 425'`
- `zaloUrl: string` — `'https://zalo.me/0783872425'`
- `facebookUrl: string` — `'https://www.facebook.com/nhienphongphan204/'`
- `email: string` — `'Phanthnhien27@gmail.com'`
- `responseTime: string` — VD: `'Phản hồi nhanh trong ngày (8:00 – 22:00)'`
- `availability: string` — `'Nhận dự án Freelance / Code thuê & Sẵn sàng cơ hội nghề nghiệp'`

#### 1.2. `ServiceItem`, `ProcessStep`, `FaqItem` (`src/data/services.ts`)
- `ServiceItem`:
  - `id: string`
  - `title: string` (VD: *"Thiết kế Web cá nhân & Landing Page"*, *"Phát triển Tool hỗ trợ & Automation"*, *"Code thuê theo yêu cầu"*)
  - `subtitle: string` (mô tả ngắn 1 dòng)
  - `description: string` (mô tả chi tiết phạm vi hỗ trợ)
  - `pricingLabel: string` (mặc định: `'Liên hệ báo giá'`)
  - `suitableFor: string[]` (đối tượng phù hợp)
  - `deliverables: string[]` (đầu ra bàn giao)
  - `techStack: string[]` (công nghệ sử dụng)
  - `icon: 'globe' | 'wrench' | 'code'`
  - `featured: boolean`
- `ProcessStep`: `{ step: string; title: string; description: string }` (4 bước)
- `FaqItem`: `{ question: string; answer: string }`

#### 1.3. `ToolItem` (`src/data/tools.ts`)
- `ToolItem`:
  - `id: string`
  - `name: string`
  - `summary: string`
  - `category: string` (VD: *"Tự động hóa"*, *"Tiện ích Web"*, *"Hỗ trợ học tập & Dev"*)
  - `status: 'sample' | 'custom' | 'available'` (v2.0 dùng `'sample'` / `'custom'` cho dữ liệu mẫu)
  - `features: string[]`
  - `tags: string[]` (tương thích trực tiếp với module `tag-filter`)
  - `pricingLabel: string` (`'Liên hệ báo giá'`)
  - `demoUrl?: string`

#### 1.4. `ProjectItem`, `SkillGroup`, `ExperienceItem`
Giữ nguyên schema chuẩn của v1.0, đảm bảo tương thích ngược 100%.

---

### 2. Đặc tả Chức năng Điều hướng Đa trang (`Navbar`)
- **Input:** `brandLabel: string`, đường dẫn hiện tại từ `usePathname()`.
- **Danh sách Route:**
  - `/` → `Trang chủ`
  - `/dich-vu` → `Dịch vụ`
  - `/cong-cu` → `Tool hỗ trợ`
  - `/du-an` → `Dự án`
  - `/lien-he` → `Liên hệ`
- **Luồng xử lý:**
  - Dùng `next/link` để chuyển trang không reload toàn bộ tài liệu.
  - So sánh `pathname === item.href` để tô sáng mục đang active và gắn `aria-current="page"`.
  - Khi bấm 1 mục trên Mobile menu → tự động đóng menu (`setMobileMenuOpen(false)`).

---

### 3. Đặc tả Chức năng Hộp thoại Liên hệ Báo giá (`QuoteContactModal`)
- **Input:**
  - `isOpen: boolean`
  - `subjectTitle: string | null` (tên dịch vụ hoặc tên tool khách đang chọn)
  - `profile: ProfileData`
  - `onClose: () => void`
- **Output:** Modal hiển thị tiêu đề ngữ cảnh (VD: *"Liên hệ báo giá: Thiết kế Web cá nhân & Landing Page"*) và 4 kênh liên hệ trực tiếp:
  1. **Zalo (`0783 872 425`)** — mở `zaloUrl` tab mới.
  2. **Facebook** — mở `facebookUrl` tab mới.
  3. **Gọi điện (`0783 872 425`)** — `<a href="tel:0783872425">` kèm nút **Sao chép SĐT**.
  4. **Email (`Phanthnhien27@gmail.com`)** — `<a href="mailto:...?subject=...">` tự động điền sẵn tiêu đề theo `subjectTitle`, kèm nút **Sao chép Email**.
- **Điều kiện biên & Xử lý lỗi:**
  - Khóa cuộn nền khi modal mở; đóng bằng nút `X`, click backdrop hoặc phím `Esc`.
  - Xử lý fallback copy clipboard nếu trình duyệt không cho phép `navigator.clipboard`.

---

### 4. Đặc tả Tái sử dụng Bộ lọc Tag cho Trang `/cong-cu` và `/du-an`
- Tái sử dụng trực tiếp module `src/extensions/tag-filter` (`extractTagStats`, `filterItemsByTags`, `toggleSelectedTag`) thông qua interface tổng quát `TaggableItem { tags: string[] }`.
- Điều kiện biên:
  - Khi danh sách rỗng hoặc không khớp tổ hợp tag → hiển thị Empty State kèm nút *"Đặt lại bộ lọc"*.
  - Trên `/cong-cu`, luôn hiển thị banner ghi chú rõ: *"Danh mục dưới đây là các mẫu giải pháp minh họa — hỗ trợ thiết kế & lập trình tool riêng theo yêu cầu."*

---

### 5. Đặc tả Mở rộng Module `safe-link` (`src/extensions/safe-link`)
- Bổ sung chấp nhận giao thức `tel:` (chỉ cho phép ký tự số, `+`, `-`, khoảng trắng sau `tel:`) bên cạnh `http:`, `https:`, `mailto:`.
- Chặn mọi giao thức nguy hiểm (`javascript:`, `data:`, `vbscript:`).

---

## PHẦN B: ĐẶC TẢ BỘ KHUNG GIAO DIỆN (UI FRAMEWORK / LAYOUT)

### 1. Hệ thống thiết kế (Design System — Kế thừa nhất quán v1.0)
- **Tông màu chủ đạo (Dark Tech):**
  - Nền chính: `#0B1120` (Slate 950 sâu)
  - Bề mặt thẻ: `#0F172A` / `bg-slate-900/70` với viền `border-slate-800`
  - Chữ chính: `#F8FAFC`, chữ phụ: `#94A3B8`
  - Màu nhấn chính: `#38BDF8` (Sky 400/500) kết hợp màu trạng thái `Emerald` (sẵn sàng / sao chép thành công) và `Indigo` (nhãn dịch vụ/tool).
- **Typography:** `Inter` (nội dung Tiếng Việt) + `JetBrains Mono` (tag công nghệ, bước quy trình, số điện thoại).

### 2. Bố cục Khung chung & 5 Trang (Wireframe)

```text
+-----------------------------------------------------------------------+
| [>_ Pthn10001]    Trang chủ   Dịch vụ   Tool hỗ trợ   Dự án   Liên hệ | <- Sticky Navbar (Chung)
+-----------------------------------------------------------------------+
|  [Nội dung từng trang theo Route]                                     |
|                                                                       |
|  1) Trang chủ (/):                                                    |
|     - Hero (Định vị Profile + Dịch vụ, CTA: Xem dịch vụ | Xem dự án)  |
|     - Dịch vụ nổi bật (3 thẻ tóm tắt -> Link /dich-vu)                |
|     - Dự án tiêu biểu (Featured Projects -> Link /du-an)              |
|     - Giới thiệu & Kỹ năng + Kinh nghiệm & Học vấn                    |
|                                                                       |
|  2) Trang Dịch vụ (/dich-vu):                                         |
|     - Header trang + 3 thẻ Dịch vụ chi tiết (Liên hệ báo giá)         |
|     - Quy trình làm việc 4 bước (Grid 4 cột Desktop)                  |
|     - FAQ (Câu hỏi thường gặp) + CTA Liên hệ nhanh                    |
|                                                                       |
|  3) Trang Tool hỗ trợ (/cong-cu):                                     |
|     - Header trang + Banner ghi chú mẫu minh họa / nhận làm riêng     |
|     - Thanh lọc Tag/Danh mục + Lưới thẻ Tool (Đặt làm / Báo giá)      |
|                                                                       |
|  4) Trang Dự án (/du-an):                                             |
|     - Header trang + ProjectsSection đầy đủ (Bộ lọc đa tag + Modal)   |
|                                                                       |
|  5) Trang Liên hệ (/lien-he):                                         |
|     - 4 thẻ kênh liên hệ lớn: Zalo | Facebook | Điện thoại | Email    |
|     - Thông tin khung giờ phản hồi & Gợi ý mô tả yêu cầu báo giá      |
+-----------------------------------------------------------------------+
|  [Footer Chung]                                                       |
|  Thông tin nhanh + 4 nút kênh liên hệ (Zalo | FB | SĐT | Email)       |
|  © 2026 Phan Thị Hồng Nhiên (Pthn10001).                              |
+-----------------------------------------------------------------------+
```

### 3. Trạng thái hiển thị & Trải nghiệm người dùng
- **Active Nav Link:** Nền `bg-sky-500/15`, chữ `text-sky-300`, viền nhẹ `border-sky-500/30` giúp người dùng luôn biết mình đang ở trang nào.
- **Nút Liên hệ báo giá:** Nổi bật bằng màu nhấn `bg-sky-500 hover:bg-sky-400 text-slate-950`, bấm vào mở ngay Modal chọn 4 kênh không phải rời trang.
- **Nút Sao chép (SĐT / Email):** Chuyển sang biểu tượng dấu tích xanh (`Check`) + nhãn *"Đã sao chép!"* trong 2 giây.
- **Responsive:** Container `max-w-6xl mx-auto px-4 sm:px-6 lg:px-8`; các lưới 3 cột trên Desktop tự động xuống 2 cột trên Tablet và 1 cột trên Mobile.


---

## PHẦN C: ĐẶC TẢ BỔ SUNG PHIÊN BẢN v2.1 — GIAO DIỆN 3D TƯƠNG TÁC (`HeroSection`)

### 1. Đặc tả Thành phần Chức năng 3D

#### 1.1. Module Mở Rộng `src/extensions/three-scene/index.ts`
- **Input / API dự kiến:**
  - `detectWebGLSupport(): boolean` — Tạo `<canvas>` ảo trong bộ nhớ, thử `getContext('webgl2') || getContext('webgl')`, giải phóng sạch sau kiểm tra.
  - `resolveSceneQuality(options?: { isMobileWidth: boolean; prefersReducedMotion: boolean; hasWebGL: boolean }): SceneQualityMode` — Trả về `'high' | 'low' | 'fallback'` kèm cấu hình số lượng hạt/chi tiết và `maxDpr`.
  - `dampValue(current: number, target: number, lambda: number, delta: number): number` — Nội suy mượt độc lập với tần số quét màn hình (`60Hz / 120Hz / 144Hz`).
- **Điều kiện biên & Xử lý lỗi:**
  - Gọi trong môi trường SSR (`typeof window === 'undefined'`) → trả ngay `'fallback'`, không truy cập `window`/`document`.
  - Trình duyệt tắt tăng tốc phần cứng / headless không có GPU → bắt ngoại lệ `try/catch`, trả `false` và hạ cấp sang nền tĩnh.
  - Rò rỉ bộ nhớ GPU → đảm bảo `dispose()` geometry/material khi unmount và chỉ giữ duy nhất 1 WebGL context trên toàn trang.

#### 1.2. Kiến trúc Component 3D (`src/components/three/`)
- `Hero3DWrapper.tsx` (`'use client'`): Dùng `next/dynamic(() => import('./Hero3DCanvas'), { ssr: false, loading: () => <Hero3DFallback /> })` + React `ErrorBoundary` cục bộ bảo vệ Hero.
- `Hero3DCanvas.tsx` (`'use client'`): Chứa `<Canvas dpr={quality.dpr} gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}>`, ánh sáng (`ambientLight`, `pointLight`), và cảnh 3D chính (`HeroSceneContent.tsx`).
- `Hero3DFallback.tsx`: Lớp nền tĩnh Dark Tech tinh tế khi đang tải chunk hoặc khi thiết bị không hỗ trợ WebGL.

### 2. Đặc tả Khung Giao Diện 3D (UI 3D Layout)

Hai phương án bố cục sẽ trình người dùng chốt tại **CHECKPOINT 1**:
- **Bố cục 1 (Nền 3D toàn khu vực Hero — Ambient Interactive Background):** `<Canvas>` đặt ở lớp nền tuyệt đối (`absolute inset-0 pointer-events-none z-0`) phía sau chữ & Avatar (`relative z-10`), độ sáng dịu tông Sky `#38BDF8` / Indigo `#818CF8` hòa vào nền `#0B1120` để không ảnh hưởng độ đọc chữ.
- **Bố cục 2 (Khung 3D tương tác độc lập cạnh/lồng khu vực phải Hero):** Đặt đối tượng 3D nổi bật (khối hình học công nghệ hoặc model `.glb`) ở khu vực cột phải Hero (kết hợp gọn với Avatar), cho phép xoay rõ nét khi di chuột.

```text
+-----------------------------------------------------------------------+
| HERO SECTION (relative overflow-hidden, nền #0B1120)                  |
|  [Lớp z-0: Hero3DWrapper -> Dynamic <Canvas> (WebGL) / Static Fallback]|
|  +-----------------------------------------------------------------+  |
|  | (Lớp z-10: Nội dung chính luôn sắc nét, tương phản WCAG AA)     |  |
|  |  [Badge Trạng thái]                              +-----------+  |  |
|  |  Xin chào, tôi là Phan Thị Hồng Nhiên            | Avatar /  |  |  |
|  |  Lập trình viên Phần mềm...                      | Khối 3D   |  |  |
|  |  [Xem dịch vụ] [Xem dự án] [Liên hệ]             +-----------+  |  |
|  +-----------------------------------------------------------------+  |
+-----------------------------------------------------------------------+
```
