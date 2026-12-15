'use client';

import { useEffect } from 'react';
import Image from 'next/image';
import { CheckCircle2, ExternalLink, Github, X } from 'lucide-react';
import type { ProjectItem } from '@/types/portfolio';
import { sanitizeExternalUrl } from '@/extensions/safe-link';

interface ProjectDetailModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectDetailModal({ project, onClose }: ProjectDetailModalProps) {
  useEffect(() => {
    if (!project) return;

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
  }, [project, onClose]);

  if (!project) {
    return null;
  }

  const safeDemoUrl = sanitizeExternalUrl(project.demoUrl);
  const safeRepoUrl = sanitizeExternalUrl(project.repoUrl);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-slate-700/80 bg-[#0F172A] shadow-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-slate-800 bg-[#0F172A]/95 px-6 py-4 backdrop-blur-sm">
          <div className="flex items-center gap-2">
            <span className="rounded-md bg-sky-500/15 px-2.5 py-0.5 font-mono text-xs text-sky-300">
              {project.year}
            </span>
            <span className="text-xs text-slate-400">{project.role}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng hộp thoại chi tiết dự án"
            className="rounded-lg border border-slate-800 bg-slate-900 p-1.5 text-slate-400 transition-colors hover:border-slate-700 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="space-y-6 p-6">
          <div className="relative aspect-video w-full overflow-hidden rounded-xl border border-slate-800 bg-slate-950">
            <Image
              src={project.thumbnailUrl}
              alt={`Ảnh minh họa chi tiết dự án ${project.title}`}
              fill
              className="object-cover"
            />
          </div>

          <div className="space-y-3">
            <h3 id="project-modal-title" className="text-2xl font-bold text-white">
              {project.title}
            </h3>
            <p className="text-sm leading-relaxed text-slate-300">{project.description}</p>
          </div>

          <div className="space-y-2.5">
            <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-sky-400">
              Điểm nổi bật & Kết quả
            </h4>
            <ul className="space-y-2">
              {project.highlights.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-300">
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-2.5">
            <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-sky-400">
              Công nghệ áp dụng
            </h4>
            <ul className="flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <li
                  key={tag}
                  className="rounded-lg border border-slate-700 bg-slate-900 px-3 py-1 font-mono text-xs text-sky-300"
                >
                  {tag}
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-wrap items-center justify-end gap-3 border-t border-slate-800 pt-5">
            {safeRepoUrl && (
              <a
                href={safeRepoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900 px-4 py-2.5 text-sm font-medium text-slate-200 transition-colors hover:border-sky-500/50 hover:text-sky-300"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
                <span>Xem mã nguồn</span>
              </a>
            )}
            {safeDemoUrl && (
              <a
                href={safeDemoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-sky-500 px-4 py-2.5 text-sm font-semibold text-slate-950 transition-colors hover:bg-sky-400"
              >
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
                <span>Mở bản Demo</span>
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
