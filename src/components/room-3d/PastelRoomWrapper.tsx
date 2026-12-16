'use client';

import { useEffect, useState } from 'react';
import dynamic from 'next/dynamic';
import { RotateCcw } from 'lucide-react';
import {
  readEnvironmentCapabilities,
  resolveSceneQuality,
  type SceneQualityConfig,
} from '@/extensions/three-scene';
import { PastelRoomFallback } from '@/components/room-3d/PastelRoomFallback';
import { RoomErrorBoundary } from '@/components/room-3d/RoomErrorBoundary';

const PastelRoomCanvas = dynamic(() => import('@/components/room-3d/PastelRoomCanvas'), {
  ssr: false,
  loading: () => <PastelRoomFallback />,
});

export function PastelRoomWrapper() {
  const [quality, setQuality] = useState<SceneQualityConfig | null>(null);
  const [contextLost, setContextLost] = useState(false);

  const [hopSignal, setHopSignal] = useState(0);
  const [greetSignal, setGreetSignal] = useState(0);
  const [feedSignal, setFeedSignal] = useState(0);
  const [resetSignal, setResetSignal] = useState(0);
  const [speech, setSpeech] = useState<string>('Mèo Bông: Meow!');

  useEffect(() => {
    const evaluate = () => {
      setQuality(resolveSceneQuality(readEnvironmentCapabilities()));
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

  const showWebGL = Boolean(quality && quality.tier !== 'fallback' && !contextLost);

  return (
    <div
      data-testid="pastel-room-3d-wrapper"
      data-quality-tier={quality?.tier ?? 'loading'}
      className="relative overflow-hidden rounded-[28px] border border-[#EFD4E0] bg-white/85 shadow-[0_14px_40px_rgba(197,123,158,0.12)] backdrop-blur-sm"
    >
      {/* Thanh tiêu đề Little Coding Studio */}
      <div className="flex items-center justify-between px-5 pt-4">
        <div className="inline-flex items-center gap-2 text-xs font-bold text-[#6B3E54]">
          <span className="h-2.5 w-2.5 rounded-full bg-[#9EC18C]" aria-hidden="true" />
          <span>Little Coding Studio</span>
        </div>
        <button
          type="button"
          onClick={() => {
            setResetSignal((n) => n + 1);
            setSpeech('Đã đặt lại góc nhìn phòng ✨');
          }}
          aria-label="Đặt lại góc nhìn phòng 3D"
          className="inline-flex h-8 w-8 items-center justify-center rounded-xl border border-[#F0D7E2] bg-white text-[#6B3E54] shadow-xs transition-colors hover:bg-[#FCE7EF]"
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </div>

      {/* Bong bóng thoại nổi */}
      <div className="pointer-events-none flex justify-center pt-1">
        <span
          aria-live="polite"
          className="rounded-full border border-[#F0D7E2] bg-white/95 px-4 py-1 text-xs font-semibold text-[#6B3E54] shadow-sm"
        >
          {speech}
        </span>
      </div>

      {/* Sân khấu 3D Orthographic */}
      <div className="h-[320px] w-full sm:h-[380px]">
        {showWebGL && quality ? (
          <RoomErrorBoundary>
            <PastelRoomCanvas
              quality={quality}
              hopSignal={hopSignal}
              greetSignal={greetSignal}
              feedSignal={feedSignal}
              resetSignal={resetSignal}
              onSpeech={setSpeech}
              onContextLost={() => setContextLost(true)}
            />
          </RoomErrorBoundary>
        ) : (
          <PastelRoomFallback />
        )}
      </div>

      {/* Thanh tương tác đáy khung */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#F4E0E9] bg-[#FFFBFD] px-4 py-3 sm:px-5">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => {
              setHopSignal((n) => n + 1);
              setSpeech('Mochi đang nhảy nè!');
            }}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#F0D7E2] bg-white px-3 py-1.5 text-xs font-bold text-[#6B3E54] transition-colors hover:bg-[#FCE7EF]"
          >
            <span aria-hidden="true">🐰</span>
            <span>Nhảy</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setGreetSignal((n) => n + 1);
              setSpeech('Mèo Bông: Meow!');
            }}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#F0D7E2] bg-white px-3 py-1.5 text-xs font-bold text-[#6B3E54] transition-colors hover:bg-[#FCE7EF]"
          >
            <span aria-hidden="true">🐱</span>
            <span>Chào</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setFeedSignal((n) => n + 1);
              setSpeech('Mochi thích dâu tây!');
            }}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#F0D7E2] bg-white px-3 py-1.5 text-xs font-bold text-[#6B3E54] transition-colors hover:bg-[#FCE7EF]"
          >
            <span aria-hidden="true">🍓</span>
            <span>Cho ăn</span>
          </button>
        </div>
        <p className="text-[11px] font-medium text-[#987685]">
          Kéo để xoay · Click sàn để thỏ di chuyển
        </p>
      </div>
    </div>
  );
}
