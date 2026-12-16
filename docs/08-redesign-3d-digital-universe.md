# 08. Đặc Tả Redesign — NHIÊN'S DIGITAL UNIVERSE (v3.0 · Lộ Trình 3 Đợt Tinh Gọn)

Tài liệu này chốt phạm vi, kiến trúc, hệ thống thiết kế và thuật toán tối ưu cho đợt nâng cấp giao diện toàn diện theo concept **NHIÊN'S DIGITAL UNIVERSE — Interactive Cinematic Portfolio** dựa trên codebase hiện tại (`Next.js 15` Static Export, `React 19`, `TypeScript`, `Tailwind CSS v4`, `three`, `@react-three/fiber@^9`, `@react-three/drei@^10`).

---

## 1. Ý Tưởng & Nguyên Tắc Tinh Gọn
- **Thông điệp cốt lõi:** *"Không gian số nơi công nghệ, sáng tạo và kỹ năng lập trình kết nối thành những sản phẩm thực tế."*
- **Chiến lược hiệu năng:**
  - Dùng **duy nhất 01 Global WebGL `<Canvas>`** đặt tại `src/app/layout.tsx` (không nhân bản nhiều WebGL context).
  - **Không cài thêm GSAP hoặc Lenis** (tránh trùng lặp animation engine và giữ nhẹ bundle). Các chuyển động reveal/hologram/orbital sử dụng CSS 3D Perspective + `IntersectionObserver` (0 KB thư viện phụ thừa) kết hợp `R3F` cho lớp không gian 3D.
  - Bảo toàn **100% dữ liệu thật** (`src/data/*`), **4 kênh liên hệ** (Zalo `0783 872 425`, Facebook `nhienphongphan204`, SĐT, Email), **ảnh chân dung thật**, **4 route** (`/`, `/dich-vu`, `/du-an`, `/lien-he`) và toàn bộ chức năng lọc dự án / hộp thoại báo giá.

---

## 2. Lộ Trình 3 Đợt Triển Khai (Chốt Cứng Phạm Vi)

| Đợt | Trọng tâm | Hạng mục chính |
| :---: | :--- | :--- |
| **Đợt 1 (Hiện tại)** | **Nền tảng & Trang chủ (Home Planet)** | Design Tokens (`#030712`, `#00C8FF`, `#6366F1`, `#A855F7`), Font (`Space Grotesk` + `Be Vietnam Pro` + `JetBrains Mono`), Floating Cosmic Header (glassmorphism + đổi nền khi cuộn + vệt sáng active), **Global Cosmic Canvas** (01 WebGL context chung có starfield đa lớp + tinh vân + parallax chuột/cuộn + pause khi ẩn tab), và nâng cấp **Hero Personal Digital Core** (khung hologram quanh ảnh thật + vòng quỹ đạo công nghệ thật: Java, Spring Boot, React, Next.js, Flutter, AI/RAG). |
| **Đợt 2 (Tiếp theo)** | **Kỹ năng & Dịch vụ** | **Technology Constellation** (Chòm sao kỹ năng tương tác dạng node kết nối trên Trang chủ, gọn nhẹ trên Mobile) + Redesign `/dich-vu` theo concept **Service Solar System** (3 nhóm dịch vụ hiện có + quy trình 4 bước dạng quỹ đạo hành trình). |
| **Đợt 3 (Hoàn thiện)** | **Dự án, Liên hệ & Footer** | Redesign `/du-an` (**Project Galaxy** — Bento grid + khung mockup thiết bị bảo toàn `TagFilterBar` & `ProjectDetailModal`) + Redesign `/lien-he` (**Communication Station** hiệu ứng radar/hologram bảo toàn 4 kênh) + **Cosmic Footer** có nút Back-to-Top. |

---

## 3. Đặc Tả Chi Tiết Đợt 1 (In-Scope & Out-of-Scope)

### 3.1. Có làm trong Đợt 1
1. **Design Tokens & Typography (`src/app/globals.css`, `src/app/layout.tsx`):**
   - Khai báo đầy đủ CSS Variables (`--bg-primary: #030712`, `--bg-secondary: #0B1226`, `--surface-glass: rgba(15, 23, 42, 0.65)`, `--accent-cyan: #00C8FF`, `--accent-indigo: #6366F1`, `--accent-purple: #A855F7`, `--border-glass: rgba(148, 163, 184, 0.15)`).
   - Nạp font `Be Vietnam Pro` (body), `Space Grotesk` (heading, hỗ trợ đủ dấu Tiếng Việt) và `JetBrains Mono` (code/tag) qua `next/font/google`.
2. **Global Cosmic Canvas (`src/components/universe/`):**
   - Nâng cấp `src/extensions/three-scene/index.ts` hỗ trợ thêm: kiểm tra `document.visibilityState` (tạm dừng/giảm hoạt động khi tab ẩn), phân lớp starfield 2 tầng (xa & gần), và cấu hình palette *Digital Universe*.
   - `GlobalUniverseWrapper.tsx` (`'use client'`, `next/dynamic(..., { ssr: false })`) đặt trong `src/app/layout.tsx` làm lớp nền `fixed inset-0 -z-10 pointer-events-none`.
   - `GlobalUniverseCanvas.tsx`: **01 `<Canvas>` duy nhất** gồm Starfield nhiều lớp chiều sâu + tinh vân xanh/tím dịu + thiên thể xa + parallax nhẹ theo chuột (Desktop) và theo tỷ lệ cuộn trang (`scrollY`).
   - Mobile (`< 768px`): chạy bản nhẹ (`dpr [1, 1.5]`, giảm 60% số hạt, tắt parallax chuột) và tự hạ về `StaticUniverseFallback` khi không có WebGL, bật `prefers-reduced-motion` hoặc `webglcontextlost`.
3. **Floating Cosmic Header (`src/components/Navbar.tsx`):**
   - Dạng thanh kính nổi bo tròn trên Desktop, trong suốt khi `scrollY <= 24`, chuyển sang kính mờ đậm rõ ràng khi cuộn xuống (`scrollY > 24`).
   - Active indicator dạng vệt sáng Cyan–Purple phía dưới/viền nút; giữ nguyên logo `Pthn10001`, 4 link (`/`, `/dich-vu`, `/du-an`, `/lien-he`) và mobile hamburger menu.
4. **Hero — Personal Digital Core (`src/components/HeroSection.tsx` + `src/components/universe/PersonalDigitalCore.tsx`):**
   - Bố cục Desktop 2 cột (~55% thông tin bên trái / ~45% Personal Digital Core bên phải).
   - **Personal Digital Core:** Khung kính Hologram chứa ảnh chân dung thật của Phan Thị Hồng Nhiên ở trung tâm (giữ thẳng, dễ nhìn, không bị xoay), bao quanh bởi các vòng quỹ đạo phát sáng dịu mang 6 chip công nghệ thật (`Java`, `Spring Boot`, `React`, `Next.js`, `Flutter`, `AI/RAG`) có tương tác nghiêng 3D perspective nhẹ theo chuột và hiển thị gọn gàng trên Mobile.
   - Gỡ `<Hero3DWrapper />` riêng lẻ bên trong `HeroSection` để tránh tạo 2 WebGL context (chỉ giữ **1 Global Canvas duy nhất** toàn site).

### 3.2. Không làm trong Đợt 1
- ❌ Không sửa dữ liệu `src/data/*`, không thay đổi số lượng dịch vụ (vẫn giữ 3 dịch vụ & quy trình 4 bước hiện có).
- ❌ Không cài thêm `gsap`, `lenis`, `framer-motion`.
- ❌ Chưa redesign chi tiết nội dung bên trong `/dich-vu`, `/du-an`, `/lien-he` (sẽ thực hiện ở Đợt 2 & Đợt 3).

---

## 4. Sơ Đồ Kiến Trúc Đợt 1 (Mermaid)

```mermaid
flowchart TD
    Layout["src/app/layout.tsx (RootLayout + Fonts + Tokens)"] --> Global3D["GlobalUniverseWrapper (01 WebGL Canvas duy nhất, fixed -z-10)"]
    Layout --> Header["Navbar (Floating Cosmic Glass Header + Scroll State)"]
    Layout --> Main["main (4 Routes: /, /dich-vu, /du-an, /lien-he)"]
    Layout --> Footer["ContactFooter"]

    Global3D --> Ext["src/extensions/three-scene (WebGL, Mobile, Reduced Motion, Visibility)"]
    Ext -->|"Fallback"| StaticBG["StaticUniverseFallback (Tinh vân & lưới sao CSS tĩnh)"]
    Ext -->|"High / Low"| DynamicCanvas["next/dynamic GlobalUniverseCanvas (ssr: false)"]
    DynamicCanvas --> Scene["Starfield 2 lớp + Nebula + Thiên thể xa + Scroll/Mouse Parallax"]

    Main --> Home["Trang chủ (/)"]
    Home --> Hero["HeroSection (55% Info | 45% PersonalDigitalCore Hologram + 6 Tech Orbits)"]
```

---

## 5. Thuật Toán & Tối Ưu Hiệu Năng Đợt 1
- **Single WebGL Context Architecture:** Hợp nhất 3D vào đúng 1 `<Canvas>` cố định trong `RootLayout` → khi chuyển giữa `/`, `/dich-vu`, `/du-an`, `/lien-he` bằng `next/link`, **WebGL context không bị hủy và khởi tạo lại**, giữ chuyển trang tức thì và tránh rò rỉ VRAM.
- **Visibility-aware Throttling:** Lắng nghe `document.visibilitychange`; khi tab ẩn, tạm dừng cập nhật góc quay trong `useFrame` để giảm 100% tải GPU nền.
- **Scroll-linked Depth Parallax (Zero Re-render):** Đọc `window.scrollY` qua listener `passive: true` lưu vào `useRef`, nội suy bằng `dampValue()` trong `useFrame` để camera Z/Y dịch chuyển tinh tế theo chiều cuộn mà không gây React re-render hay scroll hijacking.
- **Tối ưu Draw Call:** 2 lớp Starfield dùng tối đa 2 `Points` + `BufferGeometry` (~220 + ~120 hạt trên Desktop, ~90 + ~50 hạt trên Mobile), tổng draw call < 6.
