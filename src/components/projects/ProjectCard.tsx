'use client';

import Image from 'next/image';
import { ArrowUpRight, ExternalLink, Github, Star } from 'lucide-react';
import type { ProjectItem } from '@/types/portfolio';
import { sanitizeExternalUrl } from '@/extensions/safe-link';

interface ProjectCardProps {
  project: ProjectItem;
  onSelect: (project: ProjectItem) => void;
}

export function ProjectCard({ project, onSelect }: ProjectCardProps) {
  const safeDemoUrl = sanitizeExternalUrl(project.demoUrl);
  const safeRepoUrl = sanitizeExternalUrl(project.repoUrl);

  return (
    <article className="group flex flex-col overflow-hidden rounded-3xl border border-[#D67B9C]/25 bg-white shadow-[0_8px_28px_rgba(214,123,156,0.09)] transition-all duration-300 hover:-translate-y-1 hover:border-[#D67B9C]/55 hover:shadow-[0_14px_34px_rgba(214,123,156,0.16)]">
      <button
        type="button"
        onClick={() => onSelect(project)}
        className="relative aspect-video w-full overflow-hidden border-b border-[#FCE7F0] bg-[#FFF3F8] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#D67B9C]"
        aria-label={`Xem chi tiết dự án ${project.title}`}
      >
        <Image
          src={project.thumbnailUrl}
          alt={`Ảnh minh họa dự án ${project.title}`}
          fill
          className="object-cover transition-transform duration-300 group-hover:scale-105"
        />
        <div className="absolute left-3 top-3 flex items-center gap-2">
          <span className="rounded-lg bg-white/90 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[#5D2A42] shadow-sm backdrop-blur-sm">
            {project.year}
          </span>
          {project.featured && (
            <span className="inline-flex items-center gap-1 rounded-lg bg-[#FCE7F0]/95 px-2.5 py-0.5 text-[11px] font-bold text-[#5D2A42] shadow-sm backdrop-blur-sm">
              <Star className="h-3 w-3 fill-[#D67B9C] text-[#D67B9C]" aria-hidden="true" />
              Nổi bật
            </span>
          )}
        </div>
      </button>

      <div className="flex flex-1 flex-col justify-between p-5">
        <div className="space-y-2.5">
          <h3 className="font-display text-lg font-bold leading-snug text-[#5D2A42] transition-colors group-hover:text-[#D67B9C]">
            <button
              type="button"
              onClick={() => onSelect(project)}
              className="text-left focus-visible:outline-none focus-visible:underline"
            >
              {project.title}
            </button>
          </h3>
          <p className="line-clamp-3 text-sm leading-relaxed text-[#7C4860]">{project.summary}</p>
        </div>

        <div className="mt-5 space-y-4">
          <ul className="flex flex-wrap gap-1.5" aria-label="Công nghệ sử dụng">
            {project.tags.map((tag) => (
              <li
                key={tag}
                className="rounded-lg bg-[#FFF3F8] px-2.5 py-1 font-mono text-[11px] font-medium text-[#8C5A70]"
              >
                {tag}
              </li>
            ))}
          </ul>

          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#FCE7F0] pt-4">
            <button
              type="button"
              onClick={() => onSelect(project)}
              className="inline-flex items-center gap-1 text-xs font-bold text-[#D67B9C] transition-colors hover:text-[#B45379] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D67B9C]"
            >
              <span>Xem chi tiết</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>

            <div className="flex items-center gap-2">
              {safeDemoUrl && (
                <a
                  href={safeDemoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-xl border border-[#D67B9C]/35 bg-[#FFF7FA] px-2.5 py-1.5 text-xs font-semibold text-[#5D2A42] transition-colors hover:bg-[#FCE7F0]"
                >
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Demo</span>
                </a>
              )}
              {safeRepoUrl && (
                <a
                  href={safeRepoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-xl border border-[#D67B9C]/35 bg-[#FFF7FA] px-2.5 py-1.5 text-xs font-semibold text-[#5D2A42] transition-colors hover:bg-[#FCE7F0]"
                >
                  <Github className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Mã nguồn</span>
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
