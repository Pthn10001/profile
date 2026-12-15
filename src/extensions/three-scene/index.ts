/**
 * MODULE PHÁT TRIỂN THÊM: Tiện Ích & Điều Phối Cảnh 3D WebGL (Three Scene Helper)
 *
 * LƯU Ý PHẠM VI ÁP DỤNG:
 * - Module này hiện CHỈ ÁP DỤNG cho dự án Web Profile & Dịch vụ này (chưa áp dụng đa dự án).
 * - Phục vụ kiểm tra hỗ trợ WebGL, phân loại mức chất lượng hiển thị (Desktop / Mobile / Fallback),
 *   nội suy chuyển động độc lập tần số quét (`dampValue`) và khởi tạo tọa độ trường hạt 3D
 *   cho khu vực `HeroSection`.
 *
 * NHỮNG PHẦN CẦN BỔ SUNG / CẤU HÌNH THÊM NẾU MUỐN MỞ RỘNG ĐA DỰ ÁN:
 * 1. Tách cấu hình bảng màu (palette), mật độ hạt và ngưỡng breakpoint thành tham số khởi tạo
 *    thay vì dùng hằng số mặc định theo theme Dark Tech của dự án này.
 * 2. Bổ sung đo hiệu năng GPU động (Adaptive Performance Monitor) để tự hạ DPR nếu FPS < 30.
 * 3. Bổ sung bộ quản lý tải & giải phóng tài nguyên DRACO/KTX2 nếu mở rộng sang model `.glb` lớn.
 * 4. Bổ sung unit test độc lập cho `detectWebGLSupport`, `resolveSceneQuality` và `dampValue`.
 */

export type SceneQualityTier = 'high' | 'low' | 'fallback';

export interface SceneQualityConfig {
  tier: SceneQualityTier;
  dpr: [number, number];
  particleCount: number;
  geometryDetail: number;
  enablePointerParallax: boolean;
}

export interface EnvironmentCapabilities {
  hasWebGL: boolean;
  isMobileWidth: boolean;
  prefersReducedMotion: boolean;
}

export const HERO_3D_PALETTE = {
  sky: '#38BDF8',
  indigo: '#818CF8',
  emerald: '#34D399',
  core: '#0EA5E9',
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
      particleCount: 0,
      geometryDetail: 0,
      enablePointerParallax: false,
    };
  }

  if (capabilities.isMobileWidth) {
    return {
      tier: 'low',
      dpr: [1, 1.5],
      particleCount: 110,
      geometryDetail: 0,
      enablePointerParallax: false,
    };
  }

  return {
    tier: 'high',
    dpr: [1, 2],
    particleCount: 280,
    geometryDetail: 1,
    enablePointerParallax: true,
  };
}

/**
 * Nội suy giảm chấn độc lập tần số quét (60Hz / 120Hz / 144Hz).
 * Giới hạn `delta <= 0.1` để tránh nhảy góc đột ngột khi tab vừa quay lại từ trạng thái ẩn.
 */
export function dampValue(
  current: number,
  target: number,
  lambda: number,
  delta: number
): number {
  const safeDelta = Math.min(Math.max(delta, 0), 0.1);
  return current + (target - current) * (1 - Math.exp(-lambda * safeDelta));
}

/**
 * Sinh mảng tọa độ (x, y, z) tất định cho trường hạt 3D (dùng 1 BufferGeometry duy nhất).
 * Sử dụng bộ sinh số giả ngẫu nhiên tuyến tính (LCG) để đảm bảo kết quả ổn định giữa các lần tải.
 */
export function createParticleFieldPositions(count: number, radius = 6.5): Float32Array {
  const positions = new Float32Array(count * 3);
  let seed = 20261215;

  const nextRandom = () => {
    seed = (seed * 1664525 + 1013904223) % 4294967296;
    return seed / 4294967296;
  };

  for (let i = 0; i < count; i++) {
    const theta = nextRandom() * Math.PI * 2;
    const phi = Math.acos(2 * nextRandom() - 1);
    const r = radius * (0.45 + 0.55 * Math.cbrt(nextRandom()));

    positions[i * 3] = r * Math.sin(phi) * Math.cos(theta) * 1.45;
    positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta) * 0.85;
    positions[i * 3 + 2] = r * Math.cos(phi) - 1.5;
  }

  return positions;
}
