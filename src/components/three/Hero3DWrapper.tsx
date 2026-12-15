'use client';

import { useEffect, useState } from 'react';
import dynamic from 'next/dynamic';
import {
  readEnvironmentCapabilities,
  resolveSceneQuality,
  type SceneQualityConfig,
} from '@/extensions/three-scene';
import { Hero3DFallback } from '@/components/three/Hero3DFallback';
import { Hero3DErrorBoundary } from '@/components/three/Hero3DErrorBoundary';

const Hero3DCanvas = dynamic(() => import('@/components/three/Hero3DCanvas'), {
  ssr: false,
  loading: () => <Hero3DFallback />,
});

export function Hero3DWrapper() {
  const [quality, setQuality] = useState<SceneQualityConfig | null>(null);
  const [contextLost, setContextLost] = useState(false);

  useEffect(() => {
    const evaluate = () => {
      const capabilities = readEnvironmentCapabilities();
      setQuality(resolveSceneQuality(capabilities));
    };

    evaluate();

    const mediaQuery =
      typeof window.matchMedia === 'function'
        ? window.matchMedia('(prefers-reduced-motion: reduce)')
        : null;

    if (mediaQuery?.addEventListener) {
      mediaQuery.addEventListener('change', evaluate);
      return () => mediaQuery.removeEventListener('change', evaluate);
    }

    return undefined;
  }, []);

  if (!quality || quality.tier === 'fallback' || contextLost) {
    return <Hero3DFallback />;
  }

  return (
    <div
      aria-hidden="true"
      data-testid="hero-3d-canvas-layer"
      data-quality-tier={quality.tier}
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <Hero3DFallback />
      <div className="absolute inset-0 opacity-90">
        <Hero3DErrorBoundary>
          <Hero3DCanvas quality={quality} onContextLost={() => setContextLost(true)} />
        </Hero3DErrorBoundary>
      </div>
      <div className="absolute inset-0 bg-gradient-to-r from-[#0B1120]/80 via-[#0B1120]/35 to-transparent" />
    </div>
  );
}
