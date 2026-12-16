import Link from 'next/link';
import type { ProfileData } from '@/types/portfolio';
import { PastelRoomWrapper } from '@/components/room-3d/PastelRoomWrapper';

interface HeroSectionProps {
  profile: ProfileData;
}

const HERO_TECH_PILLS = ['Next.js', 'React', 'Spring Boot', 'Flutter'] as const;

export function HeroSection({ profile }: HeroSectionProps) {
  return (
    <section id="top" className="relative py-10 sm:py-14 lg:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-8">
          <div className="space-y-6 lg:col-span-5">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#F0D7E2] bg-[#FCE7EF]/85 px-3.5 py-1.5 text-xs font-semibold text-[#7C4860]">
              <span className="h-2 w-2 rounded-full bg-[#9EC18C]" aria-hidden="true" />
              <span>{profile.availability}</span>
            </div>

            <div className="space-y-2.5">
              <p className="text-base font-semibold text-[#987685]">Xin chào, mình là</p>
              <h1 className="font-display text-[clamp(2.75rem,4.8vw,4.35rem)] font-extrabold leading-[1.06] tracking-[-0.03em] text-[#6B3E54]">
                Phan Thị
                <br />
                Hồng Nhiên
                <span className="text-[#DC8AAF]">.</span>
              </h1>
              <p className="pt-1 text-lg font-semibold text-[#896D7E] sm:text-xl">
                {profile.role}
              </p>
            </div>

            <p className="max-w-md text-base leading-relaxed text-[#7E5B6E]">{profile.tagline}</p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                href="/du-an"
                className="inline-flex items-center justify-center rounded-2xl border border-[#C9769D] bg-[#CF7CA4] px-6 py-3 text-sm font-bold text-white shadow-[0_8px_20px_rgba(197,123,158,0.28)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#BE6993] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#CF7CA4]"
              >
                Xem dự án
              </Link>

              <Link
                href="/lien-he"
                className="inline-flex items-center justify-center rounded-2xl border border-[#EFD4E0] bg-white px-6 py-3 text-sm font-bold text-[#6B3E54] shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#FCE7EF]/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#CF7CA4]"
              >
                Liên hệ ngay
              </Link>
            </div>

            <div className="flex flex-wrap items-center gap-2 pt-2">
              {HERO_TECH_PILLS.map((tech) => (
                <span
                  key={tech}
                  className="rounded-xl border border-[#F0D7E2] bg-white/90 px-3 py-1.5 text-xs font-semibold text-[#7C596C] shadow-2xs"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7">
            <PastelRoomWrapper />
          </div>
        </div>
      </div>
    </section>
  );
}
