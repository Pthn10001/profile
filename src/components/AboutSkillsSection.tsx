import Image from 'next/image';
import { Layers } from 'lucide-react';
import type { SkillGroup } from '@/types/portfolio';

interface AboutSkillsSectionProps {
  about: string[];
  skillGroups: SkillGroup[];
  avatarUrl?: string;
  fullName?: string;
}

export function AboutSkillsSection({
  about,
  skillGroups,
  avatarUrl,
  fullName,
}: AboutSkillsSectionProps) {
  return (
    <section id="gioi-thieu" className="scroll-mt-20 py-14 sm:py-20">
      <div className="mx-auto max-w-6xl space-y-12 px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-8 rounded-3xl border border-[#D67B9C]/25 bg-white p-6 shadow-[0_8px_28px_rgba(214,123,156,0.08)] sm:p-8 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-8">
            <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#D67B9C]">
              Giới thiệu
            </p>
            <h2 className="font-display text-3xl font-extrabold tracking-tight text-[#5D2A42] sm:text-4xl">
              Về mình &amp; Định hướng kỹ thuật
            </h2>
            <div className="space-y-3 text-base leading-relaxed text-[#7C4860]">
              {about.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </div>

          {avatarUrl && (
            <div className="flex justify-center lg:col-span-4 lg:justify-end">
              <div className="w-48 rounded-3xl border-2 border-[#F8C8DC] bg-[#FFF7FA] p-2 shadow-[0_10px_24px_rgba(214,123,156,0.18)] sm:w-56">
                <Image
                  src={avatarUrl}
                  alt={`Ảnh chân dung của ${fullName ?? 'Phan Thị Hồng Nhiên'}`}
                  width={240}
                  height={240}
                  className="aspect-square w-full rounded-2xl object-cover"
                />
              </div>
            </div>
          )}
        </div>

        <div id="ky-nang" className="scroll-mt-24 space-y-6">
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#FCE7F0] text-[#D67B9C]">
              <Layers className="h-5 w-5" aria-hidden="true" />
            </span>
            <h3 className="font-display text-2xl font-bold text-[#5D2A42]">
              Kỹ năng &amp; Công nghệ chính
            </h3>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {skillGroups.map((group) => (
              <article
                key={group.id}
                className="flex flex-col justify-between rounded-3xl border border-[#D67B9C]/25 bg-white p-6 shadow-[0_6px_22px_rgba(214,123,156,0.08)]"
              >
                <div className="space-y-2">
                  <h4 className="font-display text-lg font-bold text-[#5D2A42]">
                    {group.category}
                  </h4>
                  <p className="text-sm leading-relaxed text-[#8C5A70]">{group.description}</p>
                </div>

                <ul className="mt-5 flex flex-wrap gap-2">
                  {group.items.map((skill) => (
                    <li
                      key={skill.name}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-[#D67B9C]/25 bg-[#FFF7FA] px-3 py-1.5 font-mono text-xs font-medium text-[#5D2A42]"
                    >
                      <span>{skill.name}</span>
                      {skill.level && (
                        <span className="text-[10px] text-[#D67B9C]">• {skill.level}</span>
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
