import React from 'react';

function TodoFilters({ filters, onAdd, onChange }) {
  function updateFilter(name, value) {
    onChange({ ...filters, [name]: value });
  }

  return (
    <div className="rounded-[28px] border border-white/70 bg-white/75 p-5 shadow-[0_18px_50px_rgba(79,70,229,0.08)] backdrop-blur-2xl">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <label className="flex-1">
          <span className="sr-only">Search todos</span>
          <div className="relative">
            <span className="material-symbols-outlined pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
              search
            </span>
            <input
              className="w-full rounded-2xl border border-slate-200 bg-slate-50/80 py-3 pl-12 pr-4 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100"
              onChange={(event) => updateFilter('keyword', event.target.value)}
              placeholder="Tìm kiếm tác vụ..."
              value={filters.keyword}
            />
          </div>
        </label>

        <div className="flex flex-wrap gap-2">
          <button
            className={
              filters.status === 'all'
                ? 'rounded-full bg-indigo-100 px-4 py-2 text-sm font-semibold text-indigo-700 transition'
                : 'rounded-full bg-slate-100 px-4 py-2 text-sm font-semibold text-slate-600 transition hover:bg-slate-200'
            }
            onClick={() => updateFilter('status', 'all')}
            type="button"
          >
            Tất cả
          </button>
          <button
            className={
              filters.status === 'active'
                ? 'rounded-full bg-indigo-100 px-4 py-2 text-sm font-semibold text-indigo-700 transition'
                : 'rounded-full bg-slate-100 px-4 py-2 text-sm font-semibold text-slate-600 transition hover:bg-slate-200'
            }
            onClick={() => updateFilter('status', 'active')}
            type="button"
          >
            Đang làm
          </button>
          <button
            className={
              filters.status === 'completed'
                ? 'rounded-full bg-indigo-100 px-4 py-2 text-sm font-semibold text-indigo-700 transition'
                : 'rounded-full bg-slate-100 px-4 py-2 text-sm font-semibold text-slate-600 transition hover:bg-slate-200'
            }
            onClick={() => updateFilter('status', 'completed')}
            type="button"
          >
            Hoàn thành
          </button>
        </div>
      </div>

      <p className="mt-4 text-sm text-slate-500">Lọc theo từ khóa và trạng thái công việc.</p>
    </div>
  );
}

export default TodoFilters;
