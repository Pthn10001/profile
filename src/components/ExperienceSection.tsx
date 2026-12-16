import { Briefcase, GraduationCap } from 'lucide-react';
import type { ExperienceItem } from '@/types/portfolio';

interface ExperienceSectionProps {
  items: ExperienceItem[];
}

export function ExperienceSection({ items }: ExperienceSectionProps) {
  return (
    <section id="kinh-nghiem" className="scroll-mt-20 py-14 sm:py-20">
      <div className="mx-auto max-w-6xl space-y-10 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl space-y-2.5">
          <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#D67B9C]">
            Hành trình
          </p>
          <h2 className="font-display text-3xl font-extrabold tracking-tight text-[#5D2A42] sm:text-4xl">
            Kinh nghiệm &amp; Học vấn
          </h2>
        </div>

        <ol className="relative space-y-6 border-l-2 border-[#F8C8DC] pl-6 sm:pl-8">
          {items.map((item) => {
            const isWork = item.type === 'work';
            return (
              <li key={item.id} className="relative">
                <span
                  aria-hidden="true"
                  className="absolute -left-[35px] flex h-7 w-7 items-center justify-center rounded-full border-2 border-[#D67B9C]/50 bg-[#FCE7F0] text-[#5D2A42] sm:-left-[43px]"
                >
                  {isWork ? (
                    <Briefcase className="h-3.5 w-3.5" />
                  ) : (
                    <GraduationCap className="h-3.5 w-3.5" />
                  )}
                </span>

                <div className="rounded-3xl border border-[#D67B9C]/25 bg-white p-5 shadow-[0_6px_20px_rgba(214,123,156,0.08)] sm:p-6">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <div>
                      <h3 className="font-display text-lg font-bold text-[#5D2A42]">
                        {item.title}
                      </h3>
                      <p className="text-sm font-semibold text-[#D67B9C]">{item.organization}</p>
                    </div>
                    <span className="rounded-xl bg-[#FCE7F0] px-3 py-1 font-mono text-xs font-semibold text-[#5D2A42]">
                      {item.period}
                    </span>
                  </div>

                  <ul className="mt-4 space-y-2 text-sm leading-relaxed text-[#7C4860]">
                    {item.achievements.map((achievement, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#D67B9C]"
                        />
                        <span>{achievement}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
