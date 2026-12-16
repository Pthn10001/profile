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
    <section className="py-14 sm:py-20">
      <div className="mx-auto max-w-6xl space-y-10 px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl space-y-2.5">
            <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#D67B9C]">
              Dự án tiêu biểu
            </p>
            <h2 className="font-display text-3xl font-extrabold tracking-tight text-[#5D2A42] sm:text-4xl">
              Sản phẩm thực tế đã triển khai
            </h2>
            <p className="text-base text-[#8C5A70]">
              Minh chứng năng lực kỹ thuật qua các hệ thống Web, Mobile, Microservices và AI/RAG.
            </p>
          </div>

          <Link
            href="/du-an"
            className="inline-flex w-fit items-center gap-2 rounded-2xl border border-[#D67B9C]/40 bg-white px-4 py-2.5 text-sm font-bold text-[#5D2A42] shadow-sm transition-all hover:bg-[#FCE7F0]"
          >
            <span>Xem tất cả {projects.length} dự án</span>
            <ArrowRight className="h-4 w-4 text-[#D67B9C]" aria-hidden="true" />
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
