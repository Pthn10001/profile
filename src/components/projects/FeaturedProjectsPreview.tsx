'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import type { ProjectItem } from '@/types/portfolio';
import { sortProjects } from '@/extensions/tag-filter';
import { ProjectCard } from '@/components/projects/ProjectCard';
import { ProjectDetailModal } from '@/components/projects/ProjectDetailModal';

interface FeaturedProjectsPreviewProps {
  projects: ProjectItem[];
}

export function FeaturedProjectsPreview({ projects }: FeaturedProjectsPreviewProps) {
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  const featuredProjects = useMemo(
    () => sortProjects(projects).filter((item) => item.featured).slice(0, 3),
    [projects]
  );

  return (
    <section className="border-b border-slate-800/70 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl space-y-10 px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl space-y-3">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-sky-400">
              Dự án tiêu biểu
            </p>
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Sản phẩm thực tế đã triển khai
            </h2>
            <p className="text-base text-slate-400">
              Minh chứng năng lực kỹ thuật qua các hệ thống Web, Mobile, Microservices và AI/RAG.
            </p>
          </div>

          <Link
            href="/du-an"
            className="inline-flex w-fit items-center gap-2 rounded-xl border border-slate-700 bg-slate-900 px-4 py-2.5 text-sm font-semibold text-slate-100 transition-colors hover:border-sky-500/50 hover:text-sky-300"
          >
            <span>Xem tất cả {projects.length} dự án</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featuredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} onSelect={setActiveProject} />
          ))}
        </div>
      </div>

      <ProjectDetailModal project={activeProject} onClose={() => setActiveProject(null)} />
    </section>
  );
}
