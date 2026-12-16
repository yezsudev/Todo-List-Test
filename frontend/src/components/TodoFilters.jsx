import React from 'react';
import { PRIORITY_OPTIONS } from './TodoBadges.jsx';

export const SORT_OPTIONS = [
  { value: 'newest', label: 'Mới nhất' },
  { value: 'oldest', label: 'Cũ nhất' },
  { value: 'title', label: 'Tên A → Z' },
  { value: 'priority', label: 'Ưu tiên cao trước' },
  { value: 'duedate', label: 'Hạn gần nhất' }
];

export const PAGE_SIZES = [5, 10, 20];

const selectClass =
  'cursor-pointer appearance-none bg-transparent pr-1 text-xs text-muted outline-none hover:text-brand-600 focus-visible:text-brand-600 dark:bg-transparent';

function TodoFilters({ filters, onChange, searchRef }) {
  function updateFilter(name, value) {
    onChange({ ...filters, [name]: value });
  }

  return (
    <div className="flex flex-wrap items-center gap-x-5 gap-y-3 border-b border-line dark:border-white/10">
      <div className="flex flex-col gap-[9px]">
        <span className="flex items-center gap-[7px] text-[13px] font-semibold text-brand-600 dark:text-brand-300">
          <span className="material-symbols-outlined text-[16px]">view_list</span>
          Danh sách
        </span>
        <span className="h-0.5 w-full bg-brand-600 dark:bg-brand-300" />
      </div>

      <div className="relative order-last mb-2 w-full sm:order-none sm:ml-auto sm:w-56">
        <span className="material-symbols-outlined pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 text-[16px] text-sage-light">
          search
        </span>
        <input
          ref={searchRef}
          aria-label="Tìm kiếm công việc"
          className="field !py-1.5 pl-8 pr-8 text-xs"
          onChange={(event) => updateFilter('keyword', event.target.value)}
          placeholder="Tìm kiếm…"
          value={filters.keyword}
        />
        <kbd className="pointer-events-none absolute right-2.5 top-1/2 hidden -translate-y-1/2 rounded border border-[#e7ebe5] px-1 text-[10px] text-sage-light dark:border-white/10 sm:block">
          /
        </kbd>
      </div>

      <label className="mb-2 flex items-center gap-1.5 text-xs text-muted">
        <span className="material-symbols-outlined text-[16px]">flag</span>
        <select aria-label="Lọc theo ưu tiên" className={selectClass} value={filters.priority} onChange={(event) => updateFilter('priority', event.target.value)}>
          <option value="all">Mọi ưu tiên</option>
          {PRIORITY_OPTIONS.map((option) => (
            <option key={option.value} value={option.value}>Ưu tiên {option.label.toLowerCase()}</option>
          ))}
        </select>
      </label>

      <label className="mb-2 flex cursor-pointer items-center gap-1.5 text-xs text-muted hover:text-brand-600">
        <input
          checked={filters.overdue}
          className="accent-rose-600"
          onChange={(event) => updateFilter('overdue', event.target.checked)}
          type="checkbox"
        />
        Quá hạn
      </label>

      <label className="mb-2 flex items-center gap-1.5 text-xs text-muted">
        <span className="material-symbols-outlined text-[16px]">swap_vert</span>
        <span className="sr-only">Sắp xếp</span>
        <select aria-label="Sắp xếp" className={selectClass} value={filters.sort} onChange={(event) => updateFilter('sort', event.target.value)}>
          {SORT_OPTIONS.map((option) => (
            <option key={option.value} value={option.value}>{option.label}</option>
          ))}
        </select>
      </label>

      <label className="mb-2 flex items-center gap-1.5 text-xs text-muted">
        <span className="material-symbols-outlined text-[16px]">tune</span>
        <span className="sr-only">Số dòng mỗi trang</span>
        <select aria-label="Số dòng mỗi trang" className={selectClass} value={filters.size} onChange={(event) => updateFilter('size', Number(event.target.value))}>
          {PAGE_SIZES.map((size) => (
            <option key={size} value={size}>{size} / trang</option>
          ))}
        </select>
      </label>
    </div>
  );
}

export default TodoFilters;
