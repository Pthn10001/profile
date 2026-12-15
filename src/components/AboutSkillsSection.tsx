import { Layers } from 'lucide-react';
import type { SkillGroup } from '@/types/portfolio';

interface AboutSkillsSectionProps {
  about: string[];
  skillGroups: SkillGroup[];
}

export function AboutSkillsSection({ about, skillGroups }: AboutSkillsSectionProps) {
  return (
    <section id="gioi-thieu" className="border-b border-slate-800/70 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl space-y-14 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl space-y-4">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-sky-400">
            01. Giới thiệu
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Về tôi & Định hướng kỹ thuật
          </h2>
          <div className="space-y-3 text-base leading-relaxed text-slate-400">
            {about.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>
        </div>

        <div id="ky-nang" className="scroll-mt-24 space-y-6">
          <div className="flex items-center gap-2.5">
            <Layers className="h-5 w-5 text-sky-400" aria-hidden="true" />
            <h3 className="text-xl font-semibold text-white">Kỹ năng & Công nghệ chính</h3>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {skillGroups.map((group) => (
              <article
                key={group.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-800 bg-[#111827]/90 p-6 transition-colors hover:border-slate-700"
              >
                <div className="space-y-2">
                  <h4 className="text-lg font-semibold text-white">{group.category}</h4>
                  <p className="text-sm leading-relaxed text-slate-400">{group.description}</p>
                </div>

                <ul className="mt-5 flex flex-wrap gap-2">
                  {group.items.map((skill) => (
                    <li
                      key={skill.name}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-800 bg-slate-900/90 px-3 py-1.5 font-mono text-xs text-slate-200"
                    >
                      <span>{skill.name}</span>
                      {skill.level && (
                        <span className="text-[10px] text-sky-400/90">• {skill.level}</span>
                      )}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
