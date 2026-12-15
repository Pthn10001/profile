'use client';

import { Canvas } from '@react-three/fiber';
import type { SceneQualityConfig } from '@/extensions/three-scene';
import { HeroSceneContent } from '@/components/three/HeroSceneContent';

interface Hero3DCanvasProps {
  quality: SceneQualityConfig;
  onContextLost: () => void;
}

export default function Hero3DCanvas({ quality, onContextLost }: Hero3DCanvasProps) {
  return (
    <Canvas
      dpr={quality.dpr}
      camera={{ position: [0, 0, 6.2], fov: 46 }}
      gl={{
        antialias: quality.tier === 'high',
        alpha: true,
        powerPreference: 'high-performance',
      }}
      onCreated={({ gl }) => {
        const handleContextLost = (event: Event) => {
          event.preventDefault();
          onContextLost();
        };
        gl.domElement.addEventListener('webglcontextlost', handleContextLost, false);
      }}
      className="h-full w-full"
    >
      <HeroSceneContent quality={quality} />
    </Canvas>
  );
}
