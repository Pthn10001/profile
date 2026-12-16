import type { Metadata } from 'next';
import { projectsData } from '@/data/projects';
import { ProjectsSection } from '@/components/projects/ProjectsSection';

export const metadata: Metadata = {
  title: 'Dự án nổi bật & Portfolio kỹ thuật',
  description:
    'Danh sách các dự án phần mềm Web, Mobile, Microservices và AI/RAG kèm bộ lọc đa tag theo công nghệ.',
};

export default function ProjectsPage() {
  return (
    <div className="py-4">
      <div className="mx-auto max-w-6xl px-4 pt-10 sm:px-6 lg:px-8">
        <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#D67B9C]">
          Portfolio kỹ thuật
        </p>
        <h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#5D2A42] sm:text-5xl">
          Tất cả Dự án đã thực hiện
        </h1>
      </div>
      <ProjectsSection projects={projectsData} />
    </div>
  );
}
