/**
 * MODULE PHÁT TRIỂN THÊM: Bộ lọc & Thống kê Tag (Tag Filter Engine)
 *
 * LƯU Ý PHẠM VI ÁP DỤNG:
 * - Module này hiện CHỈ ÁP DỤNG cho dự án Web Profile cá nhân này (chưa áp dụng đa dự án).
 * - Đang được tách riêng để xử lý chuẩn hóa, đếm tần suất, sắp xếp và lọc đa tag (phép AND)
 *   cho danh sách Dự án trong `src/data/projects.ts`.
 *
 * NHỮNG PHẦN CẦN BỔ SUNG / CẤU HÌNH THÊM NẾU MUỐN MỞ RỘNG ĐA DỰ ÁN:
 * 1. Đóng gói thành package dùng chung (npm/monorepo) với hàm `getTags: (item: T) => string[]`
 *    thay vì ràng buộc trực tiếp vào thuộc tính `tags` của `TaggableItem`.
 * 2. Bổ sung tham số `mode: 'AND' | 'OR'` để cho phép dự án khác tùy chọn phép lọc giao hoặc hợp.
 * 3. Bổ sung adapter đồng bộ trạng thái lọc lên URL Query Params (`?tags=Next.js,TypeScript`).
 * 4. Bổ sung bộ unit test độc lập (Vitest/Jest) cho các trường hợp biên (Unicode, dấu tiếng Việt).
 */

export interface TagStat {
  key: string;
  label: string;
  count: number;
}

export interface TaggableItem {
  tags: string[];
}

export interface SortableProjectLike {
  featured: boolean;
  year: number;
  title: string;
}

export function normalizeTagKey(rawTag: string): string {
  return rawTag.trim().toLowerCase();
}

export function sortProjects<T extends SortableProjectLike>(items: readonly T[]): T[] {
  return [...items].sort((a, b) => {
    if (a.featured !== b.featured) {
      return a.featured ? -1 : 1;
    }
    if (a.year !== b.year) {
      return b.year - a.year;
    }
    return a.title.localeCompare(b.title, 'vi');
  });
}

export function extractTagStats<T extends TaggableItem>(items: readonly T[]): TagStat[] {
  const statsMap = new Map<string, TagStat>();

  for (const item of items) {
    const seenInItem = new Set<string>();

    for (const rawTag of item.tags) {
      const label = rawTag.trim();
      const key = normalizeTagKey(label);

      if (!key || seenInItem.has(key)) {
        continue;
      }
      seenInItem.add(key);

      const existing = statsMap.get(key);
      if (existing) {
        existing.count += 1;
      } else {
        statsMap.set(key, { key, label, count: 1 });
      }
    }
  }

  return Array.from(statsMap.values()).sort((a, b) => {
    if (a.count !== b.count) {
      return b.count - a.count;
    }
    return a.label.localeCompare(b.label, 'vi');
  });
}

export function toggleTagSelection(selectedKeys: readonly string[], tagKey: string): string[] {
  const normalized = normalizeTagKey(tagKey);
  if (!normalized) {
    return [...selectedKeys];
  }

  if (selectedKeys.includes(normalized)) {
    return selectedKeys.filter((item) => item !== normalized);
  }

  return [...selectedKeys, normalized];
}

export function filterItemsByTags<T extends TaggableItem>(
  items: readonly T[],
  selectedKeys: readonly string[]
): T[] {
  if (selectedKeys.length === 0) {
    return [...items];
  }

  const normalizedSelected = selectedKeys.map(normalizeTagKey).filter(Boolean);

  return items.filter((item) => {
    const itemTagSet = new Set(item.tags.map(normalizeTagKey));
    return normalizedSelected.every((selected) => itemTagSet.has(selected));
  });
}
