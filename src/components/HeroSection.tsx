import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Briefcase, FolderGit2, MapPin, Phone } from 'lucide-react';
import type { ProfileData } from '@/types/portfolio';
import { sanitizeExternalUrl } from '@/extensions/safe-link';
import { SocialIcon } from '@/components/SocialIcon';

interface HeroSectionProps {
  profile: ProfileData;
}

export function HeroSection({ profile }: HeroSectionProps) {
  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-slate-800/70 py-16 sm:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-96 w-96 rounded-full bg-sky-500/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-0 h-80 w-80 rounded-full bg-indigo-500/10 blur-3xl"
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        <div className="space-y-6 lg:col-span-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1.5 text-xs font-medium text-emerald-300">
            <span className="h-2 w-2 rounded-full bg-emerald-400" aria-hidden="true" />
            <span>{profile.availability}</span>
          </div>

          <div className="space-y-3">
            <p className="font-mono text-sm text-sky-400">Xin chào, tôi là</p>
            <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
              {profile.fullName}
            </h1>
            <p className="text-xl font-semibold text-slate-300 sm:text-2xl">{profile.role}</p>
          </div>

          <p className="max-w-2xl text-base leading-relaxed text-slate-400 sm:text-lg">
            {profile.tagline}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <Link
              href="/dich-vu"
              className="inline-flex items-center gap-2 rounded-xl bg-sky-500 px-5 py-3 text-sm font-semibold text-slate-950 transition-colors hover:bg-sky-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300"
            >
              <Briefcase className="h-4 w-4" aria-hidden="true" />
              <span>Xem dịch vụ & Báo giá</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>

            <Link
              href="/du-an"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900/80 px-5 py-3 text-sm font-semibold text-slate-100 transition-colors hover:border-sky-500/50 hover:text-sky-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
            >
              <FolderGit2 className="h-4 w-4" aria-hidden="true" />
              <span>Xem dự án nổi bật</span>
            </Link>

            <Link
              href="/lien-he"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-800 bg-slate-950/70 px-4 py-3 text-sm font-medium text-slate-300 transition-colors hover:border-slate-700 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
            >
              <Phone className="h-4 w-4 text-emerald-400" aria-hidden="true" />
              <span>Liên hệ ngay</span>
            </Link>
          </div>

          <div className="flex flex-wrap items-center gap-4 pt-3 text-sm text-slate-400">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-4 w-4 text-sky-400" aria-hidden="true" />
              {profile.location}
            </span>
            <span className="hidden text-slate-700 sm:inline" aria-hidden="true">
              •
            </span>
            <div className="flex flex-wrap items-center gap-2">
              {profile.socials.map((social) => {
                const safeHref = sanitizeExternalUrl(social.url);
                if (!safeHref) return null;
                return (
                  <a
                    key={social.label}
                    href={safeHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-800 bg-slate-900/70 px-3 py-1.5 text-xs font-medium text-slate-300 transition-colors hover:border-sky-500/40 hover:text-sky-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
                  >
                    <SocialIcon name={social.icon} className="h-3.5 w-3.5" />
                    <span>{social.label}</span>
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        <div className="flex justify-center lg:col-span-4 lg:justify-end">
          <div className="relative w-60 sm:w-72">
            <div
              aria-hidden="true"
              className="absolute -inset-1 rounded-3xl bg-gradient-to-tr from-sky-500/30 via-indigo-500/20 to-emerald-400/20 blur-lg"
            />
            <div className="relative overflow-hidden rounded-3xl border border-slate-800 bg-slate-900 p-2 shadow-2xl">
              <Image
                src={profile.avatarUrl}
                alt={`Ảnh đại diện của ${profile.fullName}`}
                width={320}
                height={320}
                priority
                className="aspect-square w-full rounded-2xl object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
