'use client';

import { useMemo, useState } from 'react';
import {
  CheckCircle2,
  FolderSearch,
  Info,
  MessageSquareText,
  RotateCcw,
  Wrench,
} from 'lucide-react';
import type { ProfileData, ToolItem, ToolStatus } from '@/types/portfolio';
import {
  extractTagStats,
  filterItemsByTags,
  toggleTagSelection,
} from '@/extensions/tag-filter';
import { TagFilterBar } from '@/components/projects/TagFilterBar';
import { QuoteContactModal } from '@/components/contact/QuoteContactModal';

interface ToolsCatalogSectionProps {
  tools: ToolItem[];
  profile: ProfileData;
}

function getStatusBadge(status: ToolStatus): { label: string; className: string } {
  switch (status) {
    case 'available':
      return {
        label: 'Có sẵn',
        className: 'border-emerald-500/30 bg-emerald-500/10 text-emerald-300',
      };
    case 'custom':
      return {
        label: 'Nhận làm theo yêu cầu',
        className: 'border-indigo-500/30 bg-indigo-500/15 text-indigo-300',
      };
    case 'sample':
    default:
      return {
        label: 'Mẫu minh họa',
        className: 'border-amber-500/30 bg-amber-500/10 text-amber-300',
      };
  }
}

export function ToolsCatalogSection({ tools, profile }: ToolsCatalogSectionProps) {
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [selectedToolSubject, setSelectedToolSubject] = useState<string | null>(null);

  const tagStats = useMemo(() => extractTagStats(tools), [tools]);
  const filteredTools = useMemo(
    () => filterItemsByTags(tools, selectedTags),
    [tools, selectedTags]
  );

  const handleToggleTag = (tagKey: string) => {
    setSelectedTags((prev) => toggleTagSelection(prev, tagKey));
  };

  const handleResetFilters = () => {
    setSelectedTags([]);
  };

  return (
    <div className="space-y-8">
      <div className="flex items-start gap-3 rounded-2xl border border-sky-500/30 bg-sky-500/10 p-4 text-sm text-sky-200">
        <Info className="mt-0.5 h-5 w-5 shrink-0 text-sky-400" aria-hidden="true" />
        <p className="leading-relaxed">
          Các mục dưới đây là <strong>mẫu giải pháp minh họa</strong> cho mảng Tool hỗ trợ &
          Automation. Bạn có thể đặt làm tool riêng theo đúng quy trình công việc của mình — bấm{' '}
          <strong>Đặt làm / Báo giá</strong> để trao đổi trực tiếp qua Zalo, Facebook, SĐT hoặc
          Email.
        </p>
      </div>

      {tools.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-800 bg-slate-900/40 p-10 text-center text-sm text-slate-400">
          Chưa có tool nào được cập nhật.
        </div>
      ) : (
        <>
          <TagFilterBar
            tags={tagStats}
            selectedKeys={selectedTags}
            totalCount={tools.length}
            matchedCount={filteredTools.length}
            onToggleTag={handleToggleTag}
            onReset={handleResetFilters}
            label="Lọc tool theo công nghệ / nhóm giải pháp:"
            unitLabel="tool"
          />

          {filteredTools.length === 0 ? (
            <div className="flex flex-col items-center justify-center gap-4 rounded-2xl border border-dashed border-slate-700 bg-slate-900/40 px-6 py-14 text-center">
              <FolderSearch className="h-10 w-10 text-slate-500" aria-hidden="true" />
              <div className="space-y-1">
                <p className="text-base font-medium text-slate-200">
                  Không tìm thấy mẫu tool nào khớp tất cả các tag đã chọn.
                </p>
                <p className="text-sm text-slate-400">
                  Thử đặt lại bộ lọc hoặc liên hệ trực tiếp để đặt làm tool theo yêu cầu riêng.
                </p>
              </div>
              <button
                type="button"
                onClick={handleResetFilters}
                className="inline-flex items-center gap-2 rounded-xl bg-sky-500 px-4 py-2.5 text-sm font-semibold text-slate-950 transition-colors hover:bg-sky-400"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                <span>Xem tất cả tool</span>
              </button>
            </div>
          ) : (
            <div className="grid gap-6 md:grid-cols-2">
              {filteredTools.map((tool) => {
                const badge = getStatusBadge(tool.status);
                return (
                  <article
                    key={tool.id}
                    className="flex flex-col justify-between gap-6 rounded-2xl border border-slate-800 bg-slate-900/75 p-6 transition-all duration-300 hover:border-sky-500/40"
                  >
                    <div className="space-y-4">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 font-mono text-xs text-sky-400">
                          <Wrench className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{tool.category}</span>
                        </span>
                        <span
                          className={`rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-medium ${badge.className}`}
                        >
                          {badge.label}
                        </span>
                      </div>

                      <div className="space-y-2">
                        <h2 className="text-xl font-bold text-white">{tool.name}</h2>
                        <p className="text-sm leading-relaxed text-slate-400">{tool.summary}</p>
                      </div>

                      <ul className="space-y-1.5 text-sm text-slate-300">
                        {tool.features.map((feature) => (
                          <li key={feature} className="flex items-start gap-2">
                            <CheckCircle2
                              className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400"
                              aria-hidden="true"
                            />
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="flex flex-wrap gap-1.5">
                        {tool.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-md border border-slate-800 bg-slate-950/80 px-2.5 py-1 font-mono text-[11px] text-slate-300"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-800/80 pt-4">
                      <span className="font-mono text-xs font-semibold text-emerald-300">
                        {tool.pricingLabel}
                      </span>
                      <button
                        type="button"
                        onClick={() => setSelectedToolSubject(`Tool: ${tool.name}`)}
                        className="inline-flex items-center gap-2 rounded-xl bg-sky-500 px-4 py-2.5 text-sm font-semibold text-slate-950 transition-colors hover:bg-sky-400"
                      >
                        <MessageSquareText className="h-4 w-4" aria-hidden="true" />
                        <span>Đặt làm / Báo giá</span>
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </>
      )}

      <QuoteContactModal
        subjectTitle={selectedToolSubject}
        profile={profile}
        onClose={() => setSelectedToolSubject(null)}
      />
    </div>
  );
}
