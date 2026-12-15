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
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-slate-800 bg-[#111827]/90 transition-all duration-300 hover:-translate-y-1 hover:border-sky-500/50 hover:shadow-xl hover:shadow-sky-950/30">
      <button
        type="button"
        onClick={() => onSelect(project)}
        className="relative aspect-video w-full overflow-hidden border-b border-slate-800 bg-slate-950 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-sky-400"
        aria-label={`Xem chi tiết dự án ${project.title}`}
      >
        <Image
          src={project.thumbnailUrl}
          alt={`Ảnh minh họa dự án ${project.title}`}
          fill
          className="object-cover transition-transform duration-300 group-hover:scale-105"
        />
        <div className="absolute left-3 top-3 flex items-center gap-2">
          <span className="rounded-md border border-slate-700/80 bg-slate-950/85 px-2 py-0.5 font-mono text-[11px] text-slate-300 backdrop-blur-sm">
            {project.year}
          </span>
          {project.featured && (
            <span className="inline-flex items-center gap-1 rounded-md border border-sky-400/40 bg-sky-500/20 px-2 py-0.5 text-[11px] font-medium text-sky-200 backdrop-blur-sm">
              <Star className="h-3 w-3 fill-sky-300 text-sky-300" aria-hidden="true" />
              Nổi bật
            </span>
          )}
        </div>
      </button>

      <div className="flex flex-1 flex-col justify-between p-5">
        <div className="space-y-3">
          <h3 className="text-lg font-semibold leading-snug text-white transition-colors group-hover:text-sky-300">
            <button
              type="button"
              onClick={() => onSelect(project)}
              className="text-left focus-visible:outline-none focus-visible:underline"
            >
              {project.title}
            </button>
          </h3>
          <p className="line-clamp-3 text-sm leading-relaxed text-slate-400">{project.summary}</p>
        </div>

        <div className="mt-5 space-y-4">
          <ul className="flex flex-wrap gap-1.5" aria-label="Công nghệ sử dụng">
            {project.tags.map((tag) => (
              <li
                key={tag}
                className="rounded-md border border-slate-800 bg-slate-900 px-2.5 py-1 font-mono text-[11px] text-sky-300/90"
              >
                {tag}
              </li>
            ))}
          </ul>

          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-800/80 pt-4">
            <button
              type="button"
              onClick={() => onSelect(project)}
              className="inline-flex items-center gap-1 text-xs font-semibold text-sky-400 transition-colors hover:text-sky-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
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
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-700 bg-slate-900 px-2.5 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:border-sky-500/50 hover:text-sky-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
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
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-700 bg-slate-900 px-2.5 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:border-sky-500/50 hover:text-sky-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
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
