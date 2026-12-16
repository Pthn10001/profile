'use client';

import { useMemo, useState } from 'react';
import type { ProjectItem } from '@/types/portfolio';
import { sortProjects } from '@/extensions/tag-filter';
import { ProjectCard } from '@/components/projects/ProjectCard';
import { ProjectDetailModal } from '@/components/projects/ProjectDetailModal';

interface ProjectsSectionProps {
  projects: ProjectItem[];
}

export function ProjectsSection({ projects }: ProjectsSectionProps) {
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  const sortedProjects = useMemo(() => sortProjects(projects), [projects]);

  return (
    <section id="du-an" className="scroll-mt-16 py-8 sm:py-12">
      <div className="mx-auto max-w-6xl space-y-8 px-4 sm:px-6 lg:px-8">
        <p className="max-w-3xl text-base text-[#8E6D7F]">
          Các dự án phần mềm Web, Mobile, Microservices và AI/RAG mình đã trực tiếp xây dựng. Bấm
          vào từng thẻ để xem chi tiết bài toán, vai trò và mã nguồn.
        </p>

        {sortedProjects.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-[#D67B9C]/40 bg-white/80 p-10 text-center text-sm text-[#8E6D7F]">
            Chưa có dự án nào được cập nhật.
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {sortedProjects.map((project) => (
              <ProjectCard key={project.id} project={project} onSelect={setActiveProject} />
            ))}
          </div>
        )}
      </div>

      <ProjectDetailModal project={activeProject} onClose={() => setActiveProject(null)} />
    </section>
  );
}
