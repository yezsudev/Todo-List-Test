import React from 'react';

function TodoFilters({ filters, onChange }) {
  function updateFilter(name, value) {
    onChange({ ...filters, [name]: value });
  }

  return (
    <div className="grid gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm md:grid-cols-2">
      <label className="flex flex-col gap-2">
        <span className="text-sm font-semibold text-slate-700">Search</span>
        <input
          className="rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-sky-500 focus:ring-4 focus:ring-sky-100"
          onChange={(event) => updateFilter('keyword', event.target.value)}
          placeholder="Search by keyword"
          value={filters.keyword}
        />
      </label>

      <label className="flex flex-col gap-2">
        <span className="text-sm font-semibold text-slate-700">Status</span>
        <select
          className="rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-sky-500 focus:ring-4 focus:ring-sky-100"
          onChange={(event) => updateFilter('status', event.target.value)}
          value={filters.status}
        >
          <option value="all">All</option>
          <option value="active">Active</option>
          <option value="completed">Completed</option>
        </select>
      </label>
    </div>
  );
}

export default TodoFilters;
