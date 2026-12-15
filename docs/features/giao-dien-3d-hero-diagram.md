# Sơ Đồ Chức Năng: Giao Diện 3D Tương Tác (`HeroSection` — v2.1)

## 1. Sơ đồ luồng khởi tạo & phân tầng chất lượng WebGL

```mermaid
flowchart TD
    Hero["HeroSection.tsx (Server Component)"] --> Wrapper["Hero3DWrapper.tsx ('use client')"]
    Wrapper --> Detect["three-scene: readEnvironmentCapabilities()"]
    Detect --> Resolve["three-scene: resolveSceneQuality()"]
    Resolve --> CheckTier{"tier?"}
    CheckTier -->|"fallback (No WebGL / Reduced Motion)"| Static["Hero3DFallback (Nền tĩnh an toàn)"]
    CheckTier -->|"low (Mobile < 768px: 110 hạt, DPR 1..1.5)"| Dynamic["next/dynamic Hero3DCanvas (ssr: false)"]
    CheckTier -->|"high (Desktop: 280 hạt, DPR 1..2, Parallax)"| Dynamic
    Dynamic -->|"Đang tải chunk"| Static
    Dynamic -->|"Tải xong"| Boundary["Hero3DErrorBoundary"]
    Boundary -->|"Lỗi / webglcontextlost"| Static
    Boundary -->|"Ổn định"| Canvas["<Canvas> + HeroSceneContent"]
```

## 2. Sơ đồ cây thành phần 3D trong `<Canvas>`

```mermaid
flowchart LR
    Canvas["Hero3DCanvas (<Canvas dpr=[1,2]>)"] --> Content["HeroSceneContent"]
    Content --> RootGroup["rootGroupRef (Xoay parallax theo chuột qua dampValue)"]
    RootGroup --> Lights["ambientLight + 2x pointLight (Sky & Indigo)"]
    RootGroup --> Particles["pointsRef (<points> 1 BufferGeometry duy nhất)"]
    RootGroup --> Float["@react-three/drei <Float>"]
    Float --> Wireframe["coreMeshRef (Icosahedron Wireframe Sky)"]
    Float --> Core["Inner Core (Icosahedron Indigo phát sáng nhẹ)"]
    Float --> Ring1["outerRingRef (Torus Orbit Sky)"]
    Float --> Ring2["innerRingRef (Torus Orbit Emerald)"]
```
