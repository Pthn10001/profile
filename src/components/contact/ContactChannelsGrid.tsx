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
        <article className="flex flex-col justify-between gap-5 rounded-2xl border border-sky-500/35 bg-gradient-to-br from-sky-500/10 via-slate-900/80 to-slate-900/90 p-6">
          <div className="space-y-3">
            <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-sky-500 text-slate-950">
              <MessageCircle className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-white">Zalo (Khuyên dùng)</h2>
              <p className="mt-1 text-sm text-slate-400">
                Trao đổi nhanh yêu cầu thiết kế web, tool hỗ trợ, gửi ảnh/tài liệu tham khảo và nhận
                báo giá trực tiếp.
              </p>
            </div>
            <p className="font-mono text-base font-semibold text-sky-300">{profile.phoneDisplay}</p>
          </div>
          {zaloHref && (
            <a
              href={zaloHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-fit items-center gap-2 rounded-xl bg-sky-500 px-4 py-2.5 text-sm font-semibold text-slate-950 transition-colors hover:bg-sky-400"
            >
              <span>Nhắn Zalo ngay</span>
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>
          )}
        </article>

        <article className="flex flex-col justify-between gap-5 rounded-2xl border border-slate-800 bg-slate-900/75 p-6">
          <div className="space-y-3">
            <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-indigo-500/30 bg-indigo-500/15 text-indigo-300">
              <Facebook className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-white">Facebook</h2>
              <p className="mt-1 text-sm text-slate-400">
                Kết nối trực tiếp qua Facebook cá nhân để trao đổi ý tưởng dự án hoặc theo dõi các
                cập nhật mới.
              </p>
            </div>
            <p className="font-mono text-sm text-slate-300">facebook.com/nhienphongphan204</p>
          </div>
          {facebookHref && (
            <a
              href={facebookHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-fit items-center gap-2 rounded-xl border border-slate-700 bg-slate-950 px-4 py-2.5 text-sm font-semibold text-slate-100 transition-colors hover:border-sky-500/50 hover:text-sky-300"
            >
              <span>Mở trang Facebook</span>
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>
          )}
        </article>

        <article className="flex flex-col justify-between gap-5 rounded-2xl border border-slate-800 bg-slate-900/75 p-6">
          <div className="space-y-3">
            <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-emerald-500/30 bg-emerald-500/15 text-emerald-300">
              <Phone className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-white">Số điện thoại</h2>
              <p className="mt-1 text-sm text-slate-400">
                Gọi điện trực tiếp khi cần trao đổi gấp về tiến độ, yêu cầu gấp hoặc tư vấn giải
                pháp kỹ thuật.
              </p>
            </div>
            <p className="font-mono text-base font-semibold text-emerald-300">
              {profile.phoneDisplay}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2.5">
            {telHref && (
              <a
                href={telHref}
                className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-4 py-2.5 text-sm font-semibold text-slate-950 transition-colors hover:bg-emerald-400"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span>Gọi điện</span>
              </a>
            )}
            <button
              type="button"
              onClick={() => handleCopy('phone', profile.phone)}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-950 px-4 py-2.5 text-sm font-semibold text-slate-200 transition-colors hover:border-sky-500/50 hover:text-sky-300"
            >
              {copiedField === 'phone' ? (
                <>
                  <Check className="h-4 w-4 text-emerald-400" aria-hidden="true" />
                  <span className="text-emerald-300">Đã sao chép!</span>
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

        <article className="flex flex-col justify-between gap-5 rounded-2xl border border-slate-800 bg-slate-900/75 p-6">
          <div className="space-y-3">
            <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-slate-700 bg-slate-800 text-sky-300">
              <Mail className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-white">Email</h2>
              <p className="mt-1 text-sm text-slate-400">
                Phù hợp cho nhà tuyển dụng (JD/phỏng vấn) hoặc khách hàng cần gửi tài liệu đặc tả
                dự án chi tiết.
              </p>
            </div>
            <p className="font-mono text-sm text-slate-200 break-all">{profile.email}</p>
          </div>
          <div className="flex flex-wrap items-center gap-2.5">
            <a
              href={mailtoHref}
              className="inline-flex items-center gap-2 rounded-xl bg-sky-500 px-4 py-2.5 text-sm font-semibold text-slate-950 transition-colors hover:bg-sky-400"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              <span>Gửi Email</span>
            </a>
            <button
              type="button"
              onClick={() => handleCopy('email', profile.email)}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-950 px-4 py-2.5 text-sm font-semibold text-slate-200 transition-colors hover:border-sky-500/50 hover:text-sky-300"
            >
              {copiedField === 'email' ? (
                <>
                  <Check className="h-4 w-4 text-emerald-400" aria-hidden="true" />
                  <span className="text-emerald-300">Đã sao chép!</span>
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
        <p className="text-xs text-amber-300" role="status">
          Trình duyệt không cho phép tự sao chép. Vui lòng copy thủ công:{' '}
          <span className="font-mono font-semibold">
            {fallbackField === 'phone' ? profile.phone : profile.email}
          </span>
        </p>
      )}

      <div className="grid gap-6 rounded-2xl border border-slate-800 bg-slate-900/50 p-6 sm:grid-cols-2">
        <div className="space-y-3">
          <h3 className="text-base font-semibold text-white">Thông tin hỗ trợ nhanh</h3>
          <div className="space-y-2 text-sm text-slate-400">
            <p className="flex items-center gap-2">
              <Clock className="h-4 w-4 text-sky-400" aria-hidden="true" />
              <span>{profile.responseTime}</span>
            </p>
            <p className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-sky-400" aria-hidden="true" />
              <span>{profile.location} (Hỗ trợ làm việc từ xa toàn quốc)</span>
            </p>
          </div>
        </div>

        <div className="space-y-2">
          <h3 className="text-base font-semibold text-white">Gợi ý thông tin khi hỏi báo giá</h3>
          <ul className="space-y-1.5 text-sm text-slate-400">
            <li>• Loại yêu cầu: Web cá nhân, Tool hỗ trợ hay Code thuê tính năng.</li>
            <li>• Mô tả ngắn mục tiêu hoặc chức năng chính mong muốn.</li>
            <li>• Thời gian dự kiến cần hoàn thành (nếu có mốc gấp).</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
