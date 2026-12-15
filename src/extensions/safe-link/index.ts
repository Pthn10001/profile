/**
 * MODULE PHÁT TRIỂN THÊM: Kiểm tra & Chuẩn hóa Liên kết An toàn (Safe Link Validator)
 *
 * LƯU Ý PHẠM VI ÁP DỤNG:
 * - Module này hiện CHỈ ÁP DỤNG cho dự án Web Profile & Dịch vụ này (chưa áp dụng đa dự án).
 * - Đảm bảo mọi liên kết ngoài (Zalo, Facebook, Demo, GitHub), `mailto:` và `tel:`
 *   không chứa giao thức nguy hiểm như `javascript:` hoặc `data:`.
 *
 * NHỮNG PHẦN CẦN BỔ SUNG / CẤU HÌNH THÊM NẾU MUỐN MỞ RỘNG ĐA DỰ ÁN:
 * 1. Hỗ trợ cấu hình whitelist tên miền (allowedDomains) và giao thức theo biến môi trường.
 * 2. Hỗ trợ chuẩn hóa và kiểm tra đường dẫn nội bộ tương đối (`/projects/...`, `#section`).
 * 3. Tích hợp cảnh báo ở bước CI/build nếu phát hiện URL bị hỏng hoặc sai định dạng.
 */

const ALLOWED_PROTOCOLS = new Set(['https:', 'http:', 'mailto:', 'tel:']);
const PHONE_PATTERN = /^[+\d\s()-]{8,20}$/;

export function sanitizeExternalUrl(rawUrl?: string): string | null {
  if (!rawUrl) {
    return null;
  }

  const trimmed = rawUrl.trim();
  if (!trimmed) {
    return null;
  }

  try {
    const parsed = new URL(trimmed);
    if (!ALLOWED_PROTOCOLS.has(parsed.protocol)) {
      return null;
    }

    if (parsed.protocol === 'tel:') {
      const phoneBody = trimmed.slice(4).trim();
      if (!PHONE_PATTERN.test(phoneBody)) {
        return null;
      }
      return `tel:${phoneBody.replace(/[^\d+]/g, '')}`;
    }

    return parsed.toString();
  } catch {
    return null;
  }
}

export function buildMailtoHref(email: string, subject?: string): string {
  const cleanEmail = email.trim();
  if (!subject) {
    return `mailto:${cleanEmail}`;
  }
  return `mailto:${cleanEmail}?subject=${encodeURIComponent(subject)}`;
}

export function buildTelHref(phone: string): string | null {
  return sanitizeExternalUrl(`tel:${phone.trim()}`);
}
