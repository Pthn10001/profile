'use client';

import { useMemo, useState } from 'react';
import { FolderSearch, RotateCcw } from 'lucide-react';
import type { ProjectItem } from '@/types/portfolio';
import {
  extractTagStats,
  filterItemsByTags,
  sortProjects,
  toggleTagSelection,
} from '@/extensions/tag-filter';
import { TagFilterBar } from '@/components/projects/TagFilterBar';
import { ProjectCard } from '@/components/projects/ProjectCard';
import { ProjectDetailModal } from '@/components/projects/ProjectDetailModal';

interface ProjectsSectionProps {
  projects: ProjectItem[];
}

export function ProjectsSection({ projects }: ProjectsSectionProps) {
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  const sortedProjects = useMemo(() => sortProjects(projects), [projects]);
  const tagStats = useMemo(() => extractTagStats(sortedProjects), [sortedProjects]);

  const filteredProjects = useMemo(
    () => filterItemsByTags(sortedProjects, selectedTags),
    [sortedProjects, selectedTags]
  );

  const handleToggleTag = (tagKey: string) => {
    setSelectedTags((prev) => toggleTagSelection(prev, tagKey));
  };

  const handleResetFilters = () => {
    setSelectedTags([]);
  };

  return (
    <section
      id="du-an"
      className="scroll-mt-16 border-b border-slate-800/70 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl space-y-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl space-y-3">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-sky-400">
            02. Dự án
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Dự án nổi bật & Bộ lọc kỹ năng
          </h2>
          <p className="text-base text-slate-400">
            Chọn một hoặc nhiều thẻ công nghệ bên dưới để lọc nhanh các dự án phù hợp với yêu cầu
            kỹ thuật của bạn.
          </p>
        </div>

        {sortedProjects.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-800 bg-slate-900/40 p-10 text-center text-sm text-slate-400">
            Chưa có dự án nào được cập nhật.
          </div>
        ) : (
          <>
            <TagFilterBar
              tags={tagStats}
              selectedKeys={selectedTags}
              totalCount={sortedProjects.length}
              matchedCount={filteredProjects.length}
              onToggleTag={handleToggleTag}
              onReset={handleResetFilters}
            />

            {filteredProjects.length === 0 ? (
              <div className="flex flex-col items-center justify-center gap-4 rounded-2xl border border-dashed border-slate-700 bg-slate-900/40 px-6 py-14 text-center">
                <FolderSearch className="h-10 w-10 text-slate-500" aria-hidden="true" />
                <div className="space-y-1">
                  <p className="text-base font-medium text-slate-200">
                    Không tìm thấy dự án nào kết hợp tất cả các kỹ năng đã chọn.
                  </p>
                  <p className="text-sm text-slate-400">
                    Thử bỏ bớt một số tag hoặc đặt lại bộ lọc để xem toàn bộ danh mục.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleResetFilters}
                  className="inline-flex items-center gap-2 rounded-xl bg-sky-500 px-4 py-2.5 text-sm font-semibold text-slate-950 transition-colors hover:bg-sky-400"
                >
                  <RotateCcw className="h-4 w-4" aria-hidden="true" />
                  <span>Xem tất cả dự án</span>
                </button>
              </div>
            ) : (
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {filteredProjects.map((project) => (
                  <ProjectCard
                    key={project.id}
                    project={project}
                    onSelect={setActiveProject}
                  />
                ))}
              </div>
            )}
          </>
        )}
      </div>

      <ProjectDetailModal project={activeProject} onClose={() => setActiveProject(null)} />
    </section>
  );
}
