# 09. Đặc Tả Redesign — Pastel 3D Isometric Room Studio (v4.0)

Tài liệu chốt phạm vi và thiết kế cho phiên bản **Pastel 3D Isometric Room** theo đúng bố cục mockup người dùng cung cấp (lấy cảm hứng từ phong cách đất sét mờ *Spatial Diorama* nhưng thiết kế riêng 100% cho hồ sơ & dịch vụ của **Phan Thị Hồng Nhiên**).

---

## 1. Phong Cách & Bảng Màu Chủ Đạo (Pastel Blush Clay)

| Token | Giá trị | Vai trò |
| :--- | :--- | :--- |
| `--bg-canvas` | `#FFF7FA` | Nền sáng hồng kem dịu mắt toàn trang |
| `--bg-surface` | `#FFFFFF` | Nền thẻ nội dung sạch sẽ, viền hồng mảnh |
| `--bg-header` | `#FCE7F0` | Nền thanh điều hướng hồng pastel bo tròn |
| `--ink-primary` | `#5D2A42` | Màu chữ tiêu đề (mận đậm — tương phản cao WCAG AA) |
| `--ink-secondary` | `#8C5A70` | Màu chữ mô tả phụ |
| `--accent-rose` | `#D67B9C` | Nút chính (`Xem dịch vụ`), viền nhấn, active nav |
| `--accent-blush` | `#F8C8DC` | Tường phòng 3D, badge phụ, nền nút phụ |
| `--accent-lavender` | `#E6E6FA` | Điểm nhấn phụ (thẻ tag, vật dụng 3D) |
| `--accent-mint` | `#C8E6C9` | Điểm nhấn trạng thái sẵn sàng / thành công |

- **Typography:**
  - Tiêu đề & Brand (`Pthn10001 ♡`): **Nunito** (bo tròn, thân thiện, hỗ trợ đầy đủ dấu Tiếng Việt).
  - Nội dung: **Quicksand** (mềm mại, dễ đọc, đủ dấu Tiếng Việt).
  - Mã/Tag kỹ thuật & SĐT: **JetBrains Mono**.

---

## 2. Đặc Tả Căn Phòng 3D Isometric (Bên Phải Hero — Three.js / R3F)

Sử dụng **01 WebGL `<Canvas>` duy nhất** đặt tại cột phải của `HeroSection` (nạp động qua `next/dynamic(..., { ssr: false })`, `dpr={[1, 2]}`, đổ bóng mềm `PCFSoftShadowMap`, chất liệu `MeshStandardMaterial` mịn kiểu đất sét/clay):

1. **Khung phòng Isometric:** 2 vách tường màu hồng pastel (`#F8C8DC` & `#FBD8E6`), sàn ô màu kem/hồng nhạt, ánh sáng 3 nguồn (`HemisphereLight` + `DirectionalLight` đổ bóng mềm + `PointLight` ấm).
2. **Đồ vật tương tác 3D (Procedural Geometry 100%, không cần file `.glb` nặng):**
   - **Bàn làm việc + Màn hình máy tính phát sáng** (có bàn phím, chuột, ly cà phê mini, màn hình hiển thị giao diện code pastel).
   - **Tủ 3 ngăn kéo hồng pastel** (nhấn vào làm ngăn kéo trượt ra/vào nhẹ nhàng!).
   - **Khung tranh treo tường + Chậu cây xanh mint mini** tạo sức sống cho phòng.
   - **2 thú cưng 3D dễ thương:**
     - **Bé Thỏ trắng** (tai dài vẫy nhẹ, nhấp nháy/nhún nhịp thở, bấm vào là nhảy bật lên vui vẻ!).
     - **Bé Mèo màu kem** (tai nhọn, đuôi cong vẫy nhẹ, bấm vào là nảy lên dễ thương!).
3. **Tương tác & Fallback:**
   - Hỗ trợ **kéo chuột xoay nhẹ** góc nhìn phòng (giới hạn góc an toàn để không lật mặt sau tường) + tự xoay/lắc rất êm khi idle.
   - Bấm vào các vật dụng hoặc nút gợi ý nhỏ để tương tác vui (thỏ/mèo nhảy, ngăn kéo tủ trượt).
   - **Mobile (`< 768px`):** Hiển thị khung phòng 3D gọn gàng ngay dưới phần giới thiệu (`dpr={[1, 1.5]}`), đảm bảo `scrollWidth <= viewport` và dễ cuộn trang.
   - **WebGL Fallback / Reduced Motion:** Tự động hiển thị minh họa SVG căn phòng Pastel tĩnh đồng bộ nếu trình duyệt không hỗ trợ WebGL.

---

## 3. Phạm Vi Đồng Bộ Toàn Website (4 Trang)

- **Giữ nguyên 100% dữ liệu thật (`src/data/*`) và chức năng:** 4 kênh liên hệ (Zalo `0783 872 425`, Facebook `nhienphongphan204`, SĐT, Email), 6 dự án + bộ lọc đa tag + Modal chi tiết, 3 dịch vụ + quy trình 4 bước + FAQ + Modal báo giá.
- **Đồng bộ giao diện Pastel sáng toàn bộ 4 trang:**
  - `Navbar`: Thanh hồng pastel mềm, logo `Pthn10001 ♡`, 4 mục (`Trang chủ`, `Dịch vụ`, `Dự án`, `Liên hệ`).
  - `HeroSection`: Cột trái (`Xin chào, mình là` / `Phan Thị Hồng Nhiên` / `Software Developer` / mô tả / 2 nút bo tròn `Xem dịch vụ`, `Xem dự án` / `GitHub · Zalo · Facebook`) + Cột phải (Phòng 3D Isometric có Thỏ & Mèo) + Nút tròn `↓` cuộn mượt xuống bên dưới.
  - Các section bên dưới (`ServicesPreview`, `FeaturedProjects`, `AboutSkills`, `Experience`, `ContactFooter`) và 3 trang con (`/dich-vu`, `/du-an`, `/lien-he`) chuyển đồng bộ sang **nền sáng hồng kem `#FFF7FA`, thẻ trắng viền hồng pastel, chữ mận đậm dễ đọc**.
- **Gỡ bỏ hoàn toàn lớp nền vũ trụ tối cũ (`GlobalUniverseWrapper`)** để chỉ giữ **01 WebGL Canvas duy nhất** ở Hero (siêu nhẹ, 0 KB Three.js ở `/dich-vu`, `/du-an`, `/lien-he`!).

---

## 4. Sơ Đồ Kiến Trúc Pastel 3D Room (Mermaid)

```mermaid
flowchart TD
    Layout["RootLayout (Nunito + Quicksand + JetBrains Mono, nền #FFF7FA)"] --> Nav["Navbar (Pastel Pink, Pthn10001 ♡)"]
    Layout --> Main["main (4 Routes đồng bộ Pastel)"]
    Layout --> Footer["ContactFooter (4 kênh Zalo/FB/SĐT/Email)"]

    Main --> Home["Trang chủ (/)"]
    Home --> Hero["HeroSection (50% Giới thiệu | 50% PastelRoom3DWrapper | Nút ↓)"]
    Hero --> RoomWrap["PastelRoom3DWrapper (next/dynamic ssr: false + Fallback)"]
    RoomWrap --> Canvas["PastelRoomCanvas (<Canvas shadows dpr=[1,2]>)"]
    Canvas --> Room["IsometricRoomScene (Tường & Sàn + Bàn PC + Tủ 3 ngăn trượt + Cây + Bé Thỏ trắng + Bé Mèo kem)"]
```
