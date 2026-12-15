import { Briefcase, GraduationCap } from 'lucide-react';
import type { ExperienceItem } from '@/types/portfolio';

interface ExperienceSectionProps {
  items: ExperienceItem[];
}

export function ExperienceSection({ items }: ExperienceSectionProps) {
  return (
    <section
      id="kinh-nghiem"
      className="scroll-mt-16 border-b border-slate-800/70 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl space-y-10 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl space-y-3">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-sky-400">
            03. Hành trình
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Kinh nghiệm & Học vấn
          </h2>
        </div>

        <ol className="relative space-y-8 border-l border-slate-800 pl-6 sm:pl-8">
          {items.map((item) => {
            const isWork = item.type === 'work';
            return (
              <li key={item.id} className="relative">
                <span
                  aria-hidden="true"
                  className="absolute -left-[35px] flex h-6 w-6 items-center justify-center rounded-full border border-sky-500/40 bg-[#0B1120] text-sky-400 sm:-left-[43px]"
                >
                  {isWork ? (
                    <Briefcase className="h-3 w-3" />
                  ) : (
                    <GraduationCap className="h-3 w-3" />
                  )}
                </span>

                <div className="rounded-2xl border border-slate-800 bg-[#111827]/85 p-5 sm:p-6">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <div>
                      <h3 className="text-lg font-semibold text-white">{item.title}</h3>
                      <p className="text-sm font-medium text-sky-300">{item.organization}</p>
                    </div>
                    <span className="rounded-lg border border-slate-800 bg-slate-900 px-3 py-1 font-mono text-xs text-slate-300">
                      {item.period}
                    </span>
                  </div>

                  <ul className="mt-4 space-y-2 text-sm leading-relaxed text-slate-400">
                    {item.achievements.map((achievement, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-400"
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
