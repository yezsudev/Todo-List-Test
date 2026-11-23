import React from 'react';

const STATUS_OPTIONS = [
  { value: 'all', label: 'Tất cả' },
  { value: 'active', label: 'Đang làm' },
  { value: 'completed', label: 'Hoàn thành' }
];

export const SORT_OPTIONS = [
  { value: 'newest', label: 'Mới nhất' },
  { value: 'oldest', label: 'Cũ nhất' },
  { value: 'title', label: 'Tên A → Z' }
];

export const PAGE_SIZES = [5, 10, 20];

function TodoFilters({ filters, onChange, searchRef }) {
  function updateFilter(name, value) {
    onChange({ ...filters, [name]: value });
  }

  return (
    <div className="card space-y-4 p-5">
      <div className="relative">
        <span className="material-symbols-outlined pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
          search
        </span>
        <input
          ref={searchRef}
          aria-label="Tìm kiếm công việc"
          className="field py-3 pl-12 pr-14"
          onChange={(event) => updateFilter('keyword', event.target.value)}
          placeholder="Tìm kiếm tác vụ..."
          value={filters.keyword}
        />
        <kbd className="pointer-events-none absolute right-4 top-1/2 hidden -translate-y-1/2 rounded-md border border-slate-300 px-1.5 text-xs text-slate-400 dark:border-slate-600 sm:block">
          /
        </kbd>
      </div>

      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Lọc theo trạng thái">
          {STATUS_OPTIONS.map((option) => (
            <button
              key={option.value}
              aria-pressed={filters.status === option.value}
              className={filters.status === option.value ? 'chip-active' : 'chip'}
              onClick={() => updateFilter('status', option.value)}
              type="button"
            >
              {option.label}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap gap-3 text-sm text-muted">
          <label className="flex items-center gap-2">
            Sắp xếp
            <select className="field w-auto py-2" value={filters.sort} onChange={(event) => updateFilter('sort', event.target.value)}>
              {SORT_OPTIONS.map((option) => (
                <option key={option.value} value={option.value}>{option.label}</option>
              ))}
            </select>
          </label>
          <label className="flex items-center gap-2">
            Hiển thị
            <select className="field w-auto py-2" value={filters.size} onChange={(event) => updateFilter('size', Number(event.target.value))}>
              {PAGE_SIZES.map((size) => (
                <option key={size} value={size}>{size} / trang</option>
              ))}
            </select>
          </label>
        </div>
      </div>
    </div>
  );
}

export default TodoFilters;
