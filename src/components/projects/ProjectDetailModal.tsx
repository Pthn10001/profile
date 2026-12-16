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
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#5D2A42]/40 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-[#D67B9C]/35 bg-white shadow-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-[#FCE7F0] bg-white/95 px-6 py-4 backdrop-blur-sm">
          <div className="flex items-center gap-2">
            <span className="rounded-lg bg-[#FCE7F0] px-2.5 py-0.5 font-mono text-xs font-semibold text-[#5D2A42]">
              {project.year}
            </span>
            <span className="text-xs font-medium text-[#8C5A70]">{project.role}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng hộp thoại chi tiết dự án"
            className="rounded-xl border border-[#D67B9C]/30 bg-[#FFF7FA] p-1.5 text-[#5D2A42] transition-colors hover:bg-[#FCE7F0]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="space-y-6 p-6">
          <div className="relative aspect-video w-full overflow-hidden rounded-2xl border border-[#FCE7F0] bg-[#FFF3F8]">
            <Image
              src={project.thumbnailUrl}
              alt={`Ảnh minh họa chi tiết dự án ${project.title}`}
              fill
              className="object-cover"
            />
          </div>

          <div className="space-y-3">
            <h3 id="project-modal-title" className="font-display text-2xl font-extrabold text-[#5D2A42]">
              {project.title}
            </h3>
            <p className="text-sm leading-relaxed text-[#7C4860]">{project.description}</p>
          </div>

          <div className="space-y-2.5">
            <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-[#D67B9C]">
              Điểm nổi bật &amp; Kết quả
            </h4>
            <ul className="space-y-2">
              {project.highlights.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-sm text-[#5D2A42]">
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#4CAF50]"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-2.5">
            <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-[#D67B9C]">
              Công nghệ áp dụng
            </h4>
            <ul className="flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <li
                  key={tag}
                  className="rounded-xl bg-[#FFF3F8] px-3 py-1 font-mono text-xs font-semibold text-[#5D2A42]"
                >
                  {tag}
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-wrap items-center justify-end gap-3 border-t border-[#FCE7F0] pt-5">
            {safeRepoUrl && (
              <a
                href={safeRepoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-2xl border border-[#D67B9C]/40 bg-[#FFF7FA] px-4 py-2.5 text-sm font-bold text-[#5D2A42] transition-colors hover:bg-[#FCE7F0]"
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
                className="inline-flex items-center gap-2 rounded-2xl bg-[#D67B9C] px-4 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#C46689]"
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
