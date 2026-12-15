# Sơ Đồ Cấu Trúc Thư Mục & Module (v2.0 — Đa Trang)

```mermaid
flowchart TD
    Root["Proflie/ (Next.js App Router)"] --> App["src/app/"]
    Root --> Comp["src/components/"]
    Root --> Data["src/data/"]
    Root --> Ext["src/extensions/ (Phần phát triển thêm)"]
    Root --> Types["src/types/portfolio.ts"]

    App --> Layout["layout.tsx (Navbar + ContactFooter chung)"]
    App --> Home["page.tsx (/)"]
    App --> DichVu["dich-vu/page.tsx (/dich-vu)"]
    App --> CongCu["cong-cu/page.tsx (/cong-cu)"]
    App --> DuAn["du-an/page.tsx (/du-an)"]
    App --> LienHe["lien-he/page.tsx (/lien-he)"]

    Comp --> C1["Navbar.tsx, HeroSection.tsx, ContactFooter.tsx"]
    Comp --> C2["AboutSkillsSection.tsx, ExperienceSection.tsx"]
    Comp --> C3["services/ (ServicesPreviewSection, ServicesCatalogSection)"]
    Comp --> C4["tools/ (ToolsCatalogSection)"]
    Comp --> C5["projects/ (ProjectsSection, FeaturedProjectsPreview, ProjectCard, TagFilterBar, Modal)"]
    Comp --> C6["contact/ (QuoteContactModal, ContactChannelsGrid)"]

    Data --> D1["profile.ts (Hồ sơ + Zalo/FB/SĐT/Email)"]
    Data --> D2["services.ts (Dịch vụ, Quy trình 4 bước, FAQ)"]
    Data --> D3["tools.ts (Danh mục Tool mẫu)"]
    Data --> D4["projects.ts, skills.ts, experience.ts"]

    Ext --> E1["tag-filter/index.ts (Dùng chung cho /du-an & /cong-cu)"]
    Ext --> E2["safe-link/index.ts (Kiểm tra https, http, mailto, tel)"]
    Ext --> E3["clipboard/index.ts (Sao chép SĐT & Email an toàn)"]
```
