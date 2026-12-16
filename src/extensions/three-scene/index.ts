/**
 * MODULE PHÁT TRIỂN THÊM: Tiện Ích Cảnh 3D Pastel Isometric Room (Three Scene Helper — v4.0)
 *
 * LƯU Ý PHẠM VI ÁP DỤNG:
 * - Module này hiện CHỈ ÁP DỤNG cho dự án Web Profile Pastel 3D Room này (chưa áp dụng đa dự án).
 * - Đã tinh gọn chỉ giữ các hàm thực sự dùng: kiểm tra WebGL, phân tầng chất lượng Desktop/Mobile/Fallback,
 *   nội suy giảm chấn độc lập tần số quét (`dampValue`) và bảng màu đất sét Pastel.
 *
 * NHỮNG PHẦN CẦN BỔ SUNG / CẤU HÌNH THÊM NẾU MUỐN MỞ RỘNG ĐA DỰ ÁN:
 * 1. Tách `PASTEL_ROOM_PALETTE` thành tham số theme truyền từ ngoài thay vì hằng số cố định.
 * 2. Bổ sung unit test độc lập cho `detectWebGLSupport`, `resolveSceneQuality` và `dampValue`.
 */

export type SceneQualityTier = 'high' | 'low' | 'fallback';

export interface SceneQualityConfig {
  tier: SceneQualityTier;
  dpr: [number, number];
  shadows: boolean;
}

export interface EnvironmentCapabilities {
  hasWebGL: boolean;
  isMobileWidth: boolean;
  prefersReducedMotion: boolean;
}

export const PASTEL_ROOM_PALETTE = {
  wallLeft: '#FBD7E6',
  wallRight: '#F7C2D8',
  floor: '#FFF1F6',
  baseOuter: '#EDAEC7',
  rug: '#E6E6FA',
  deskTop: '#FFFFFF',
  deskLeg: '#E8B4C8',
  monitorFrame: '#FFFFFF',
  monitorScreen: '#8EBAD9',
  cabinetBody: '#EBAFD0',
  cabinetDrawer: '#F4C6DF',
  cabinetHandle: '#B06A8A',
  bunnyBody: '#FFFFFF',
  bunnyInnerEar: '#F7B7D2',
  kittenBody: '#FBF0D9',
  kittenEarInner: '#F5C4D4',
  petEye: '#5D2A42',
  plantPot: '#E6A8C2',
  plantLeaf: '#A8DEC0',
  frameBorder: '#D7C8F5',
} as const;

export function detectWebGLSupport(): boolean {
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    return false;
  }

  try {
    const canvas = document.createElement('canvas');
    const gl =
      canvas.getContext('webgl2', { failIfMajorPerformanceCaveat: false }) ||
      canvas.getContext('webgl', { failIfMajorPerformanceCaveat: false });

    if (!gl) {
      return false;
    }

    const loseContextExt = gl.getExtension('WEBGL_lose_context');
    if (loseContextExt) {
      loseContextExt.loseContext();
    }

    return true;
  } catch {
    return false;
  }
}

export function readEnvironmentCapabilities(mobileBreakpoint = 768): EnvironmentCapabilities {
  if (typeof window === 'undefined') {
    return {
      hasWebGL: false,
      isMobileWidth: false,
      prefersReducedMotion: false,
    };
  }

  const prefersReducedMotion =
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const isMobileWidth = window.innerWidth < mobileBreakpoint;
  const hasWebGL = prefersReducedMotion ? false : detectWebGLSupport();

  return {
    hasWebGL,
    isMobileWidth,
    prefersReducedMotion,
  };
}

export function resolveSceneQuality(capabilities: EnvironmentCapabilities): SceneQualityConfig {
  if (!capabilities.hasWebGL || capabilities.prefersReducedMotion) {
    return {
      tier: 'fallback',
      dpr: [1, 1],
      shadows: false,
    };
  }

  if (capabilities.isMobileWidth) {
    return {
      tier: 'low',
      dpr: [1, 1.5],
      shadows: false,
    };
  }

  return {
    tier: 'high',
    dpr: [1, 2],
    shadows: true,
  };
}

export function dampValue(
  current: number,
  target: number,
  lambda: number,
  delta: number
): number {
  const safeDelta = Math.min(Math.max(delta, 0), 0.1);
  return current + (target - current) * (1 - Math.exp(-lambda * safeDelta));
}
