# Sơ Đồ Chức Năng — Đợt 1: Global Cosmic Canvas & Personal Digital Core (v3.0)

```mermaid
flowchart TD
    RootLayout["src/app/layout.tsx (Be Vietnam Pro + Space Grotesk + JetBrains Mono)"] --> Universe["GlobalUniverseWrapper (fixed inset-0 -z-10)"]
    RootLayout --> Nav["Navbar (Floating Cosmic Glass Header + Scroll Listener)"]
    RootLayout --> Main["main (4 Routes)"]

    Universe --> Static["StaticUniverseFallback (Tinh vân & lưới sao CSS)"]
    Universe --> Check["three-scene: readEnvironmentCapabilities + resolveSceneQuality"]
    Check -->|"high / low"| Dyn["next/dynamic GlobalUniverseCanvas (ssr: false)"]
    Dyn --> Scene["GlobalUniverseScene (2 lớp Starfield + Distant Orb + Scroll/Mouse Parallax + Visibility Pause)"]

    Main --> Home["Trang chủ (/)"]
    Home --> Hero["HeroSection (55% Info | 45% PersonalDigitalCore)"]
    Hero --> Core["PersonalDigitalCore (Hologram Portrait + 2 Orbital Rings + 6 Real Tech Chips)"]
```
