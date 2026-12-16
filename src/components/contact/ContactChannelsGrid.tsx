'use client';

import { useState } from 'react';
import {
  Check,
  Clock,
  Copy,
  ExternalLink,
  Facebook,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import type { ProfileData } from '@/types/portfolio';
import { buildMailtoHref, buildTelHref, sanitizeExternalUrl } from '@/extensions/safe-link';
import { copyTextSafely } from '@/extensions/clipboard';

interface ContactChannelsGridProps {
  profile: ProfileData;
}

export function ContactChannelsGrid({ profile }: ContactChannelsGridProps) {
  const [copiedField, setCopiedField] = useState<'phone' | 'email' | null>(null);
  const [fallbackField, setFallbackField] = useState<'phone' | 'email' | null>(null);

  const zaloHref = sanitizeExternalUrl(profile.zaloUrl);
  const facebookHref = sanitizeExternalUrl(profile.facebookUrl);
  const telHref = buildTelHref(profile.phone);
  const mailtoHref = buildMailtoHref(
    profile.email,
    `Liên hệ hợp tác / Báo giá dịch vụ — ${profile.fullName}`
  );

  const handleCopy = async (field: 'phone' | 'email', value: string) => {
    const result = await copyTextSafely(value);
    if (result === 'copied') {
      setFallbackField(null);
      setCopiedField(field);
      window.setTimeout(() => {
        setCopiedField((current) => (current === field ? null : current));
      }, 2000);
    } else {
      setFallbackField(field);
    }
  };

  return (
    <div className="space-y-8">
      <div className="grid gap-6 sm:grid-cols-2">
        <article className="flex flex-col justify-between gap-5 rounded-3xl border border-[#D67B9C]/45 bg-gradient-to-br from-[#FCE7F0] via-white to-white p-6 shadow-[0_8px_28px_rgba(214,123,156,0.12)]">
          <div className="space-y-3">
            <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[#D67B9C] text-white">
              <MessageCircle className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <h2 className="font-display text-lg font-extrabold text-[#5D2A42]">
                Zalo (Khuyên dùng)
              </h2>
              <p className="mt-1 text-sm text-[#7C4860]">
                Trao đổi nhanh yêu cầu thiết kế web, tool hỗ trợ, gửi ảnh/tài liệu tham khảo và nhận
                báo giá trực tiếp.
              </p>
            </div>
            <p className="font-mono text-base font-bold text-[#D67B9C]">{profile.phoneDisplay}</p>
          </div>
          {zaloHref && (
            <a
              href={zaloHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-fit items-center gap-2 rounded-2xl bg-[#D67B9C] px-5 py-2.5 text-sm font-bold text-white shadow-sm transition-colors hover:bg-[#C46689]"
            >
              <span>Nhắn Zalo ngay</span>
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>
          )}
        </article>

        <article className="flex flex-col justify-between gap-5 rounded-3xl border border-[#D67B9C]/25 bg-white p-6 shadow-[0_8px_28px_rgba(214,123,156,0.08)]">
          <div className="space-y-3">
            <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[#E6E6FA] text-[#6B4E8A]">
              <Facebook className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <h2 className="font-display text-lg font-extrabold text-[#5D2A42]">Facebook</h2>
              <p className="mt-1 text-sm text-[#7C4860]">
                Kết nối trực tiếp qua Facebook cá nhân để trao đổi ý tưởng dự án hoặc theo dõi các
                cập nhật mới.
              </p>
            </div>
            <p className="font-mono text-sm font-medium text-[#8C5A70]">
              facebook.com/nhienphongphan204
            </p>
          </div>
          {facebookHref && (
            <a
              href={facebookHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-fit items-center gap-2 rounded-2xl border border-[#D67B9C]/40 bg-[#FFF7FA] px-5 py-2.5 text-sm font-bold text-[#5D2A42] transition-colors hover:bg-[#FCE7F0]"
            >
              <span>Mở trang Facebook</span>
              <ExternalLink className="h-4 w-4 text-[#D67B9C]" aria-hidden="true" />
            </a>
          )}
        </article>

        <article className="flex flex-col justify-between gap-5 rounded-3xl border border-[#D67B9C]/25 bg-white p-6 shadow-[0_8px_28px_rgba(214,123,156,0.08)]">
          <div className="space-y-3">
            <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[#E8F5E9] text-[#2E6B3E]">
              <Phone className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <h2 className="font-display text-lg font-extrabold text-[#5D2A42]">Số điện thoại</h2>
              <p className="mt-1 text-sm text-[#7C4860]">
                Gọi điện trực tiếp khi cần trao đổi gấp về tiến độ, yêu cầu gấp hoặc tư vấn giải
                pháp kỹ thuật.
              </p>
            </div>
            <p className="font-mono text-base font-bold text-[#2E6B3E]">{profile.phoneDisplay}</p>
          </div>
          <div className="flex flex-wrap items-center gap-2.5">
            {telHref && (
              <a
                href={telHref}
                className="inline-flex items-center gap-2 rounded-2xl bg-[#4CAF50] px-4 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#43A047]"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span>Gọi điện</span>
              </a>
            )}
            <button
              type="button"
              onClick={() => handleCopy('phone', profile.phone)}
              className="inline-flex items-center gap-2 rounded-2xl border border-[#D67B9C]/35 bg-[#FFF7FA] px-4 py-2.5 text-sm font-bold text-[#5D2A42] transition-colors hover:bg-[#FCE7F0]"
            >
              {copiedField === 'phone' ? (
                <>
                  <Check className="h-4 w-4 text-[#4CAF50]" aria-hidden="true" />
                  <span className="text-[#2E6B3E]">Đã sao chép!</span>
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" aria-hidden="true" />
                  <span>Sao chép SĐT</span>
                </>
              )}
            </button>
          </div>
        </article>

        <article className="flex flex-col justify-between gap-5 rounded-3xl border border-[#D67B9C]/25 bg-white p-6 shadow-[0_8px_28px_rgba(214,123,156,0.08)]">
          <div className="space-y-3">
            <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[#FCE7F0] text-[#D67B9C]">
              <Mail className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <h2 className="font-display text-lg font-extrabold text-[#5D2A42]">Email</h2>
              <p className="mt-1 text-sm text-[#7C4860]">
                Phù hợp cho nhà tuyển dụng (JD/phỏng vấn) hoặc khách hàng cần gửi tài liệu đặc tả
                dự án chi tiết.
              </p>
            </div>
            <p className="break-all font-mono text-sm font-semibold text-[#5D2A42]">
              {profile.email}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2.5">
            <a
              href={mailtoHref}
              className="inline-flex items-center gap-2 rounded-2xl bg-[#D67B9C] px-4 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#C46689]"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              <span>Gửi Email</span>
            </a>
            <button
              type="button"
              onClick={() => handleCopy('email', profile.email)}
              className="inline-flex items-center gap-2 rounded-2xl border border-[#D67B9C]/35 bg-[#FFF7FA] px-4 py-2.5 text-sm font-bold text-[#5D2A42] transition-colors hover:bg-[#FCE7F0]"
            >
              {copiedField === 'email' ? (
                <>
                  <Check className="h-4 w-4 text-[#4CAF50]" aria-hidden="true" />
                  <span className="text-[#2E6B3E]">Đã sao chép!</span>
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" aria-hidden="true" />
                  <span>Sao chép Email</span>
                </>
              )}
            </button>
          </div>
        </article>
      </div>

      {fallbackField && (
        <p className="text-xs font-semibold text-[#B45379]" role="status">
          Trình duyệt không cho phép tự sao chép. Vui lòng copy thủ công:{' '}
          <span className="font-mono font-bold">
            {fallbackField === 'phone' ? profile.phone : profile.email}
          </span>
        </p>
      )}

      <div className="grid gap-6 rounded-3xl border border-[#D67B9C]/25 bg-white p-6 shadow-[0_6px_22px_rgba(214,123,156,0.07)] sm:grid-cols-2">
        <div className="space-y-3">
          <h3 className="font-display text-base font-bold text-[#5D2A42]">Thông tin hỗ trợ nhanh</h3>
          <div className="space-y-2 text-sm text-[#7C4860]">
            <p className="flex items-center gap-2">
              <Clock className="h-4 w-4 text-[#D67B9C]" aria-hidden="true" />
              <span>{profile.responseTime}</span>
            </p>
            <p className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-[#D67B9C]" aria-hidden="true" />
              <span>{profile.location} (Hỗ trợ làm việc từ xa toàn quốc)</span>
            </p>
          </div>
        </div>

        <div className="space-y-2">
          <h3 className="font-display text-base font-bold text-[#5D2A42]">
            Gợi ý thông tin khi hỏi báo giá
          </h3>
          <ul className="space-y-1.5 text-sm text-[#7C4860]">
            <li>• Loại yêu cầu: Web cá nhân, Tool hỗ trợ hay Code thuê tính năng.</li>
            <li>• Mô tả ngắn mục tiêu hoặc chức năng chính mong muốn.</li>
            <li>• Thời gian dự kiến cần hoàn thành (nếu có mốc gấp).</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
