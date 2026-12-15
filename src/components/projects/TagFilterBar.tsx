'use client';

import { Filter, RotateCcw, X } from 'lucide-react';
import type { TagStat } from '@/extensions/tag-filter';

interface TagFilterBarProps {
  tags: TagStat[];
  selectedKeys: string[];
  totalCount: number;
  matchedCount: number;
  onToggleTag: (tagKey: string) => void;
  onReset: () => void;
  label?: string;
  unitLabel?: string;
}

export function TagFilterBar({
  tags,
  selectedKeys,
  totalCount,
  matchedCount,
  onToggleTag,
  onReset,
  label = 'Lọc dự án theo kỹ năng / công nghệ (chọn nhiều để kết hợp):',
  unitLabel = 'dự án',
}: TagFilterBarProps) {
  const isAllActive = selectedKeys.length === 0;

  return (
    <div className="space-y-4 rounded-2xl border border-slate-800 bg-[#111827]/80 p-4 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-400">
        <div className="inline-flex items-center gap-2 font-medium text-slate-300">
          <Filter className="h-3.5 w-3.5 text-sky-400" aria-hidden="true" />
          <span>{label}</span>
        </div>

        <div className="flex items-center gap-3">
          <span className="font-mono text-xs text-slate-300" aria-live="polite">
            Hiển thị <strong className="text-sky-400">{matchedCount}</strong> / {totalCount}{' '}
            {unitLabel}
          </span>
          {!isAllActive && (
            <button
              type="button"
              onClick={onReset}
              className="inline-flex items-center gap-1 rounded-lg border border-slate-700 bg-slate-900 px-2.5 py-1 text-xs font-medium text-slate-300 transition-colors hover:border-sky-500/50 hover:text-sky-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
            >
              <RotateCcw className="h-3 w-3" aria-hidden="true" />
              <span>Đặt lại</span>
            </button>
          )}
        </div>
      </div>

      <div className="flex flex-wrap gap-2" role="group" aria-label={`Bộ lọc ${unitLabel}`}>
        <button
          type="button"
          onClick={onReset}
          aria-pressed={isAllActive}
          className={`inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 font-mono text-xs font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 ${
            isAllActive
              ? 'border-sky-400 bg-sky-500 text-slate-950 shadow-sm shadow-sky-500/20'
              : 'border-slate-700/80 bg-slate-900/80 text-slate-300 hover:border-slate-600 hover:text-white'
          }`}
        >
          <span>Tất cả</span>
          <span
            className={`rounded-md px-1.5 py-0.5 text-[10px] ${
              isAllActive ? 'bg-slate-950/20 text-slate-950' : 'bg-slate-800 text-slate-400'
            }`}
          >
            {totalCount}
          </span>
        </button>

        {tags.map((tag) => {
          const isActive = selectedKeys.includes(tag.key);
          return (
            <button
              key={tag.key}
              type="button"
              onClick={() => onToggleTag(tag.key)}
              aria-pressed={isActive}
              className={`inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 font-mono text-xs font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 ${
                isActive
                  ? 'border-sky-400 bg-sky-500/20 text-sky-200 ring-1 ring-sky-400/50'
                  : 'border-slate-700/80 bg-slate-900/80 text-slate-300 hover:border-slate-600 hover:text-white'
              }`}
            >
              <span>{tag.label}</span>
              <span
                className={`rounded-md px-1.5 py-0.5 text-[10px] ${
                  isActive ? 'bg-sky-400/20 text-sky-200' : 'bg-slate-800 text-slate-400'
                }`}
              >
                {tag.count}
              </span>
              {isActive && <X className="h-3 w-3 text-sky-300" aria-hidden="true" />}
            </button>
          );
        })}
      </div>
    </div>
  );
}
