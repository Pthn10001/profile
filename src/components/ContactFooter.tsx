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
    <footer className="border-t border-slate-800/80 bg-[#090F1D]">
      <div className="mx-auto max-w-6xl space-y-8 px-4 py-12 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl border border-slate-800 bg-gradient-to-br from-[#111827] via-[#0F172A] to-slate-950 p-6 sm:p-9">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-sky-500/15 blur-3xl"
          />

          <div className="relative flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-xl space-y-2">
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-sky-400">
                Liên hệ nhanh & Báo giá
              </p>
              <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
                Cần thiết kế web, viết tool hỗ trợ hoặc code thuê?
              </h2>
              <p className="text-sm leading-relaxed text-slate-400">
                Nhắn trực tiếp qua Zalo, Facebook, gọi điện hoặc gửi Email để trao đổi yêu cầu và
                nhận báo giá phù hợp nhất.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              {zaloHref && (
                <a
                  href={zaloHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-sky-500 px-4 py-2.5 text-sm font-semibold text-slate-950 transition-colors hover:bg-sky-400"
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
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900 px-4 py-2.5 text-sm font-semibold text-slate-100 transition-colors hover:border-sky-500/50 hover:text-sky-300"
                >
                  <Facebook className="h-4 w-4" aria-hidden="true" />
                  <span>Facebook</span>
                </a>
              )}

              {telHref && (
                <a
                  href={telHref}
                  className="inline-flex items-center gap-2 rounded-xl border border-emerald-500/35 bg-emerald-500/10 px-4 py-2.5 text-sm font-semibold text-emerald-300 transition-colors hover:bg-emerald-500/20"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  <span>Gọi điện</span>
                </a>
              )}

              <a
                href={mailtoHref}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900 px-4 py-2.5 text-sm font-semibold text-slate-100 transition-colors hover:border-sky-500/50 hover:text-sky-300"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>Email</span>
              </a>
            </div>
          </div>

          <div className="relative mt-5 flex flex-wrap items-center gap-3 border-t border-slate-800/80 pt-4 text-xs text-slate-400">
            <button
              type="button"
              onClick={() => handleCopy('phone', profile.phone)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-800 bg-slate-900/80 px-3 py-1.5 font-mono text-slate-300 transition-colors hover:border-sky-500/40 hover:text-sky-300"
            >
              {copiedField === 'phone' ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                  <span className="text-emerald-300">Đã sao chép SĐT!</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Sao chép SĐT: {profile.phone}</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => handleCopy('email', profile.email)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-800 bg-slate-900/80 px-3 py-1.5 font-mono text-slate-300 transition-colors hover:border-sky-500/40 hover:text-sky-300"
            >
              {copiedField === 'email' ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                  <span className="text-emerald-300">Đã sao chép Email!</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Sao chép Email: {profile.email}</span>
                </>
              )}
            </button>

            {fallbackField && (
              <span className="text-amber-300" role="status">
                Vui lòng copy thủ công:{' '}
                <strong className="font-mono">
                  {fallbackField === 'phone' ? profile.phone : profile.email}
                </strong>
              </span>
            )}
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-4 border-t border-slate-800/70 pt-6 text-xs text-slate-500 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {profile.fullName} ({profile.brandLabel}). Xây dựng bằng
            Next.js & Tailwind CSS.
          </p>
          <div className="flex flex-wrap items-center gap-4 text-slate-400">
            <Link href="/" className="transition-colors hover:text-sky-400">
              Trang chủ
            </Link>
            <Link href="/dich-vu" className="transition-colors hover:text-sky-400">
              Dịch vụ
            </Link>
            <Link href="/du-an" className="transition-colors hover:text-sky-400">
              Dự án
            </Link>
            <Link href="/lien-he" className="transition-colors hover:text-sky-400">
              Liên hệ
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
