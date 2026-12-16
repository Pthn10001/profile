'use client';

import { Canvas } from '@react-three/fiber';
import * as THREE from 'three';
import type { SceneQualityConfig } from '@/extensions/three-scene';
import { IsometricRoomScene } from '@/components/room-3d/IsometricRoomScene';

interface PastelRoomCanvasProps {
  quality: SceneQualityConfig;
  hopSignal: number;
  greetSignal: number;
  feedSignal: number;
  resetSignal: number;
  onSpeech: (message: string) => void;
  onContextLost: () => void;
}

export default function PastelRoomCanvas({
  quality,
  hopSignal,
  greetSignal,
  feedSignal,
  resetSignal,
  onSpeech,
  onContextLost,
}: PastelRoomCanvasProps) {
  return (
    <Canvas
      orthographic
      shadows={quality.shadows}
      dpr={quality.dpr}
      camera={{
        position: [10, 8.8, 10],
        zoom: quality.tier === 'low' ? 54 : 74,
        near: 0.1,
        far: 100,
      }}
      gl={{
        antialias: true,
        alpha: true,
        toneMapping: THREE.NeutralToneMapping,
        powerPreference: 'high-performance',
      }}
      onCreated={({ gl }) => {
        const handleContextLost = (event: Event) => {
          event.preventDefault();
          onContextLost();
        };
        gl.domElement.addEventListener('webglcontextlost', handleContextLost, false);
      }}
      className="h-full w-full cursor-grab active:cursor-grabbing"
    >
      <IsometricRoomScene
        hopSignal={hopSignal}
        greetSignal={greetSignal}
        feedSignal={feedSignal}
        resetSignal={resetSignal}
        onSpeech={onSpeech}
      />
    </Canvas>
  );
}
