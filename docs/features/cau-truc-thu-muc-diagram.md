# Sơ Đồ Cấu Trúc Thư Mục & Module (v2.1 — Đa Trang + Giao Diện 3D)

```mermaid
flowchart TD
    Root["Proflie/ (Next.js App Router — Static Export)"] --> App["src/app/"]
    Root --> Comp["src/components/"]
    Root --> Data["src/data/"]
    Root --> Ext["src/extensions/ (Phần phát triển thêm)"]
    Root --> Types["src/types/portfolio.ts"]

    App --> Layout["layout.tsx (Navbar + ContactFooter chung)"]
    App --> Home["page.tsx (/)"]
    App --> DichVu["dich-vu/page.tsx (/dich-vu)"]
    App --> DuAn["du-an/page.tsx (/du-an)"]
    App --> LienHe["lien-he/page.tsx (/lien-he)"]

    Comp --> C1["Navbar.tsx, HeroSection.tsx, ContactFooter.tsx"]
    Comp --> C2["AboutSkillsSection.tsx, ExperienceSection.tsx"]
    Comp --> C3["three/ (Hero3DWrapper, Hero3DCanvas, HeroSceneContent, Hero3DFallback, Hero3DErrorBoundary)"]
    Comp --> C4["services/ (ServicesPreviewSection, ServicesCatalogSection)"]
    Comp --> C5["projects/ (ProjectsSection, FeaturedProjectsPreview, ProjectCard, TagFilterBar, Modal)"]
    Comp --> C6["contact/ (QuoteContactModal, ContactChannelsGrid)"]

    Data --> D1["profile.ts, services.ts, projects.ts, skills.ts, experience.ts, tools.ts"]

    Ext --> E1["three-scene/index.ts (WebGL detect, Quality tier, dampValue, Particle field)"]
    Ext --> E2["tag-filter/index.ts (Lọc đa tag)"]
    Ext --> E3["safe-link/index.ts (Kiểm tra https, http, mailto, tel)"]
    Ext --> E4["clipboard/index.ts (Sao chép SĐT & Email an toàn)"]
```
