'use client';

import { useEffect, useState } from 'react';
import {
  Check,
  Copy,
  ExternalLink,
  Facebook,
  Mail,
  MessageCircle,
  Phone,
  X,
} from 'lucide-react';
import type { ProfileData } from '@/types/portfolio';
import { buildMailtoHref, buildTelHref, sanitizeExternalUrl } from '@/extensions/safe-link';
import { copyTextSafely } from '@/extensions/clipboard';

interface QuoteContactModalProps {
  subjectTitle: string | null;
  profile: ProfileData;
  onClose: () => void;
}

export function QuoteContactModal({ subjectTitle, profile, onClose }: QuoteContactModalProps) {
  const [copiedField, setCopiedField] = useState<'phone' | 'email' | null>(null);
  const [fallbackField, setFallbackField] = useState<'phone' | 'email' | null>(null);

  useEffect(() => {
    if (!subjectTitle) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [subjectTitle, onClose]);

  if (!subjectTitle) {
    return null;
  }

  const zaloHref = sanitizeExternalUrl(profile.zaloUrl);
  const facebookHref = sanitizeExternalUrl(profile.facebookUrl);
  const telHref = buildTelHref(profile.phone);
  const mailtoHref = buildMailtoHref(
    profile.email,
    `[Liên hệ báo giá] ${subjectTitle} — Gửi ${profile.fullName}`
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
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="quote-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-3xl border border-slate-800 bg-[#0F172A] p-6 shadow-2xl sm:p-7"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Đóng hộp thoại liên hệ báo giá"
          className="absolute right-4 top-4 inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-800 bg-slate-900 text-slate-300 transition-colors hover:border-slate-700 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>

        <div className="space-y-2 pr-8">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-sky-400">
            Liên hệ báo giá trực tiếp
          </p>
          <h3 id="quote-modal-title" className="text-xl font-bold text-white">
            {subjectTitle}
          </h3>
          <p className="text-sm text-slate-400">
            Chọn kênh thuận tiện nhất để trao đổi yêu cầu và nhận báo giá nhanh ({profile.responseTime}).
          </p>
        </div>

        <div className="mt-6 space-y-3">
          {zaloHref && (
            <a
              href={zaloHref}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between gap-3 rounded-2xl border border-sky-500/40 bg-sky-500/15 px-4 py-3.5 text-left transition-colors hover:bg-sky-500/25"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-500 text-slate-950">
                  <MessageCircle className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-sm font-semibold text-white">Nhắn Zalo (Phản hồi nhanh)</p>
                  <p className="font-mono text-xs text-sky-300">{profile.phoneDisplay}</p>
                </div>
              </div>
              <ExternalLink className="h-4 w-4 text-sky-300" aria-hidden="true" />
            </a>
          )}

          {facebookHref && (
            <a
              href={facebookHref}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between gap-3 rounded-2xl border border-slate-800 bg-slate-900/80 px-4 py-3.5 text-left transition-colors hover:border-sky-500/40 hover:bg-slate-900"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-indigo-500/30 bg-indigo-500/15 text-indigo-300">
                  <Facebook className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-sm font-semibold text-white">Nhắn Facebook</p>
                  <p className="text-xs text-slate-400">facebook.com/nhienphongphan204</p>
                </div>
              </div>
              <ExternalLink className="h-4 w-4 text-slate-400" aria-hidden="true" />
            </a>
          )}

          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-800 bg-slate-900/80 px-4 py-3.5">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-emerald-500/30 bg-emerald-500/15 text-emerald-300">
                <Phone className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <p className="text-sm font-semibold text-white">Gọi điện trực tiếp</p>
                <p className="font-mono text-xs text-slate-300">{profile.phoneDisplay}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              {telHref && (
                <a
                  href={telHref}
                  className="rounded-lg bg-emerald-500 px-3 py-1.5 text-xs font-semibold text-slate-950 transition-colors hover:bg-emerald-400"
                >
                  Gọi ngay
                </a>
              )}
              <button
                type="button"
                onClick={() => handleCopy('phone', profile.phone)}
                className="inline-flex items-center gap-1 rounded-lg border border-slate-700 bg-slate-950 px-2.5 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:border-sky-500/50 hover:text-sky-300"
              >
                {copiedField === 'phone' ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                    <span className="text-emerald-300">Đã sao chép</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Sao chép</span>
                  </>
                )}
              </button>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-800 bg-slate-900/80 px-4 py-3.5">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-700 bg-slate-800 text-sky-300">
                <Mail className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <p className="text-sm font-semibold text-white">Gửi Email yêu cầu</p>
                <p className="font-mono text-xs text-slate-300">{profile.email}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <a
                href={mailtoHref}
                className="rounded-lg bg-sky-500 px-3 py-1.5 text-xs font-semibold text-slate-950 transition-colors hover:bg-sky-400"
              >
                Mở Email
              </a>
              <button
                type="button"
                onClick={() => handleCopy('email', profile.email)}
                className="inline-flex items-center gap-1 rounded-lg border border-slate-700 bg-slate-950 px-2.5 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:border-sky-500/50 hover:text-sky-300"
              >
                {copiedField === 'email' ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                    <span className="text-emerald-300">Đã sao chép</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Sao chép</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        {fallbackField && (
          <p className="mt-3 text-xs text-amber-300" role="status">
            Trình duyệt chặn sao chép tự động. Vui lòng copy thủ công:{' '}
            <span className="font-mono font-semibold">
              {fallbackField === 'phone' ? profile.phone : profile.email}
            </span>
          </p>
        )}
      </div>
    </div>
  );
}
