# 01. Ý Tưởng Dự Án — Web Profile Cá Nhân & Dịch Vụ Lập Trình (v2.0)

## 1. Mục tiêu dự án
Nâng cấp **Web Profile / Portfolio cá nhân** hiện có (v1.0) thành một **Nền tảng Profile Cá Nhân kết hợp Giới thiệu Dịch vụ Lập trình & Tool Hỗ trợ (v2.0)** trên nền tảng **Next.js (App Router) + React + TypeScript + Tailwind CSS** theo mô hình **Web tĩnh đa trang (Multi-page Static Site)**, dữ liệu quản lý tập trung bằng file cấu hình TypeScript (`src/data/`).

Mục tiêu cụ thể:
- **Cân bằng 2 đối tượng truy cập:** Vừa là hồ sơ năng lực chuyên nghiệp cho nhà tuyển dụng (HR / Tech Lead), vừa là kênh giới thiệu dịch vụ uy tín cho khách hàng cần thuê **thiết kế web cá nhân / Landing Page**, **viết tool hỗ trợ / automation**, hoặc **code thuê theo yêu cầu**.
- **Tách luồng rõ ràng bằng kiến trúc Đa trang (Multi-page):** Người xem dễ dàng đi thẳng tới mục mình quan tâm (`/`, `/dich-vu`, `/cong-cu`, `/du-an`, `/lien-he`) mà không bị rối thông tin, đồng thời tối ưu SEO cho từng nhóm nội dung.
- **Chuyển đổi liên hệ nhanh (Không giá cứng — Liên hệ báo giá):** Mọi gói dịch vụ và tool đều hiển thị **Liên hệ báo giá** với 4 kênh kết nối trực tiếp: **Zalo (`0783872425`)**, **Facebook**, **Số điện thoại (`0783872425`)** và **Email (`Phanthnhien27@gmail.com`)**.
- **Dễ bảo trì theo mô hình Config-as-Code:** Chủ sở hữu chỉ cần chỉnh sửa các file trong `src/data/` (`profile.ts`, `services.ts`, `tools.ts`, `projects.ts`, `experience.ts`) để cập nhật dịch vụ, tool thật hoặc dự án mới.

## 2. Bài toán giải quyết
| Vấn đề hiện tại (v1.0) | Giải pháp nâng cấp (v2.0) |
| :--- | :--- |
| Web v1.0 chỉ đóng vai trò CV trực tuyến một trang, chưa có không gian giới thiệu dịch vụ thiết kế web, tool hỗ trợ hay nhận code thuê. | Mở rộng thành kiến trúc **Đa trang** gồm: Trang chủ (`/`), Dịch vụ (`/dich-vu`), Tool hỗ trợ (`/cong-cu`), Dự án (`/du-an`) và Liên hệ (`/lien-he`). |
| Khách hàng có nhu cầu thuê làm web/tool không biết quy trình làm việc, phạm vi nhận làm và cách liên hệ nhanh. | Trang `/dich-vu` trình bày rõ từng nhóm dịch vụ, đầu ra bàn giao, quy trình làm việc 4 bước, cam kết và nút **Liên hệ báo giá** trực tiếp qua Zalo/FB/SĐT/Email. |
| Chưa có khu vực trưng bày các tool hỗ trợ để giới thiệu sản phẩm hoặc nhận phát triển theo yêu cầu. | Xây dựng trang `/cong-cu` có bộ lọc theo danh mục/tag, sẵn sàng bộ dữ liệu mẫu chuẩn (`src/data/tools.ts`) để chủ sở hữu thay bằng tool thật khi có. |
| Kênh liên hệ mới chỉ có Email và GitHub, chưa thuận tiện với thói quen trao đổi nhanh tại Việt Nam. | Tích hợp đầy đủ **4 kênh liên hệ trực tiếp**: Zalo, Facebook, Gọi điện / Sao chép SĐT, và Gửi / Sao chép Email trên cả Footer, nút báo giá và trang `/lien-he`. |

## 3. Giá trị cốt lõi
1. **Hồ sơ chứng minh Dịch vụ:** Dự án thực tế và kỹ năng kỹ thuật đóng vai trò bằng chứng năng lực giúp khách hàng yên tâm đặt dịch vụ.
2. **Nhanh, Nhẹ & Chuẩn SEO Đa trang:** Render tĩnh (SSG) trên từng route của Next.js App Router, mỗi trang có `metadata` (title, description, OpenGraph) riêng biệt.
3. **Chuyển đổi đa kênh tức thì:** Khách hàng chọn ngay kênh quen thuộc nhất (Zalo / Facebook / SĐT / Email) trong 1–2 lần bấm mà không cần điền form rườm rà hay tốn chi phí vận hành Backend/Database.
4. **Clean Code & Tái sử dụng cao:** Tái sử dụng toàn bộ module lõi từ v1.0 (`tag-filter`, `safe-link`, `ProjectCard`, `ProjectDetailModal`) và tách thêm các module dùng chung cho liên hệ báo giá (`ContactChannels`).


---

## 4. Bổ sung Phiên bản v2.1 — Nâng cấp Giao diện 3D Tương tác (HeroSection)

### 4.1. Mục tiêu hạng mục 3D
Nâng cấp chiều sâu thị giác và trải nghiệm tương tác ở khu vực đầu trang (`src/components/HeroSection.tsx`) bằng hệ sinh thái **Three.js + React Three Fiber (`three`, `@react-three/fiber`, `@react-three/drei`, `@types/three`)**, tạo ấn tượng công nghệ hiện đại ngay trong 3 giây đầu truy cập mà vẫn giữ tốc độ tải nhanh của kiến trúc Static Export (`output: 'export'`).

### 4.2. Bài toán giải quyết
| Hạn chế hiện tại (v2.0) | Giải pháp nâng cấp 3D (v2.1) |
| :--- | :--- |
| Khu vực Hero hiện chỉ sử dụng các khối phát sáng mờ tĩnh (`blur-3xl`), chưa tạo được điểm nhấn kỹ thuật nổi bật của một trang Profile & Dịch vụ lập trình. | Tích hợp **01 WebGL `<Canvas>` 3D tương tác mượt theo chuyển động chuột** (xoay/nghiêng parallax nhẹ), tải bất đồng bộ phía client (`next/dynamic`, `ssr: false`). |
| Lo ngại thư viện 3D làm chậm tốc độ tải trang đầu (LCP) hoặc gây giật lag trên điện thoại cấu hình thấp. | Áp dụng giới hạn `dpr` tối đa `[1, 2]`, chế độ giảm tải / fallback an toàn trên thiết bị di động, tôn trọng `prefers-reduced-motion` và fallback tự động khi trình duyệt không hỗ trợ WebGL. |
