'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Check, Copy, Facebook, Mail, MessageCircle, Phone } from 'lucide-react';
import type { ProfileData } from '@/types/portfolio';
import { buildMailtoHref, buildTelHref, sanitizeExternalUrl } from '@/extensions/safe-link';
import { copyTextSafely } from '@/extensions/clipboard';

interface ContactFooterProps {
  profile: ProfileData;
}

export function ContactFooter({ profile }: ContactFooterProps) {
  const [copiedField, setCopiedField] = useState<'phone' | 'email' | null>(null);
  const [fallbackField, setFallbackField] = useState<'phone' | 'email' | null>(null);

  const zaloHref = sanitizeExternalUrl(profile.zaloUrl);
  const facebookHref = sanitizeExternalUrl(profile.facebookUrl);
  const telHref = buildTelHref(profile.phone);
  const mailtoHref = buildMailtoHref(
    profile.email,
    `Liên hệ kết nối từ Web Profile — ${profile.fullName}`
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
    <footer className="border-t border-[#F0D7E2] bg-[#FFF4F9]/80">
      <div className="mx-auto max-w-6xl space-y-8 px-4 py-12 sm:px-6 lg:px-8">
        <div className="rounded-[26px] border border-[#F0D7E2] bg-white p-6 shadow-[0_10px_30px_rgba(197,123,158,0.1)] sm:p-9">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-xl space-y-2">
              <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#B65C87]">
                Kết nối trực tiếp
              </p>
              <h2 className="font-display text-2xl font-extrabold tracking-tight text-[#6B3E54] sm:text-3xl">
                Cùng trao đổi về cơ hội hợp tác hoặc dự án tiếp theo
              </h2>
              <p className="text-sm leading-relaxed text-[#8E6D7F]">
                Nhắn trực tiếp qua Zalo, Facebook, gọi điện hoặc gửi Email — mình luôn sẵn sàng
                lắng nghe và phản hồi nhanh.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              {zaloHref && (
                <a
                  href={zaloHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-2xl border border-[#C9769D] bg-[#CF7CA4] px-4 py-2.5 text-sm font-bold text-white shadow-sm transition-colors hover:bg-[#BE6993]"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Zalo ({profile.phoneDisplay})</span>
                </a>
              )}

              {facebookHref && (
                <a
                  href={facebookHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-2xl border border-[#F0D7E2] bg-[#FFF8FB] px-4 py-2.5 text-sm font-bold text-[#6B3E54] transition-colors hover:bg-[#FCE7EF]"
                >
                  <Facebook className="h-4 w-4 text-[#B65C87]" aria-hidden="true" />
                  <span>Facebook</span>
                </a>
              )}

              {telHref && (
                <a
                  href={telHref}
                  className="inline-flex items-center gap-2 rounded-2xl border border-[#C8E6C9] bg-[#EEF8EF] px-4 py-2.5 text-sm font-bold text-[#2E6B3E] transition-colors hover:bg-[#DFF3E1]"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  <span>Gọi điện</span>
                </a>
              )}

              <a
                href={mailtoHref}
                className="inline-flex items-center gap-2 rounded-2xl border border-[#F0D7E2] bg-[#FFF8FB] px-4 py-2.5 text-sm font-bold text-[#6B3E54] transition-colors hover:bg-[#FCE7EF]"
              >
                <Mail className="h-4 w-4 text-[#B65C87]" aria-hidden="true" />
                <span>Email</span>
              </a>
            </div>
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-3 border-t border-[#F4E0E9] pt-4 text-xs text-[#8E6D7F]">
            <button
              type="button"
              onClick={() => handleCopy('phone', profile.phone)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#F0D7E2] bg-[#FFF8FB] px-3 py-1.5 font-mono font-medium text-[#58364A] transition-colors hover:bg-[#FCE7EF]"
            >
              {copiedField === 'phone' ? (
                <>
                  <Check className="h-3.5 w-3.5 text-[#4CAF50]" aria-hidden="true" />
                  <span className="text-[#2E6B3E]">Đã sao chép SĐT!</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5 text-[#B65C87]" aria-hidden="true" />
                  <span>Sao chép SĐT: {profile.phone}</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => handleCopy('email', profile.email)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#F0D7E2] bg-[#FFF8FB] px-3 py-1.5 font-mono font-medium text-[#58364A] transition-colors hover:bg-[#FCE7EF]"
            >
              {copiedField === 'email' ? (
                <>
                  <Check className="h-3.5 w-3.5 text-[#4CAF50]" aria-hidden="true" />
                  <span className="text-[#2E6B3E]">Đã sao chép Email!</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5 text-[#B65C87]" aria-hidden="true" />
                  <span>Sao chép Email: {profile.email}</span>
                </>
              )}
            </button>

            {fallbackField && (
              <span className="font-semibold text-[#B65C87]" role="status">
                Vui lòng copy thủ công:{' '}
                <strong className="font-mono">
                  {fallbackField === 'phone' ? profile.phone : profile.email}
                </strong>
              </span>
            )}
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-4 border-t border-[#F0D7E2] pt-6 text-xs font-medium text-[#8E6D7F] sm:flex-row">
          <p>
            © {new Date().getFullYear()} {profile.fullName} ({profile.brandLabel}). Xây dựng bằng
            Next.js, Tailwind CSS &amp; Three.js.
          </p>
          <div className="flex flex-wrap items-center gap-4 text-[#58364A]">
            <Link href="/" className="transition-colors hover:text-[#B65C87]">
              Trang chủ
            </Link>
            <Link href="/du-an" className="transition-colors hover:text-[#B65C87]">
              Dự án
            </Link>
            <Link href="/lien-he" className="transition-colors hover:text-[#B65C87]">
              Liên hệ
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
