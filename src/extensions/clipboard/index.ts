/**
 * MODULE PHÁT TRIỂN THÊM: Sao chép Clipboard An toàn (Safe Clipboard Helper)
 *
 * LƯU Ý PHẠM VI ÁP DỤNG:
 * - Module này hiện CHỈ ÁP DỤNG cho dự án Web Profile & Dịch vụ này (chưa áp dụng đa dự án).
 * - Dùng chung cho thao tác sao chép Số điện thoại và Email tại Footer, trang `/lien-he`
 *   và hộp thoại `QuoteContactModal`.
 *
 * NHỮNG PHẦN CẦN BỔ SUNG / CẤU HÌNH THÊM NẾU MUỐN MỞ RỘNG ĐA DỰ ÁN:
 * 1. Bổ sung cơ chế fallback bằng `document.execCommand('copy')` cho trình duyệt rất cũ nếu cần.
 * 2. Tích hợp hệ thống Toast notification toàn cục thay vì trạng thái cục bộ từng component.
 * 3. Bổ sung unit test giả lập `navigator.clipboard` bị từ chối quyền (PermissionDenied).
 */

export type CopyResult = 'copied' | 'fallback';

export async function copyTextSafely(value: string): Promise<CopyResult> {
  const trimmed = value.trim();
  if (!trimmed) {
    return 'fallback';
  }

  if (typeof navigator === 'undefined' || !navigator.clipboard?.writeText) {
    return 'fallback';
  }

  try {
    await navigator.clipboard.writeText(trimmed);
    return 'copied';
  } catch {
    return 'fallback';
  }
}
