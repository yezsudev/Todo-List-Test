import React from 'react';

function TodoFilters({ filters, onChange }) {
  function updateFilter(name, value) {
    onChange({ ...filters, [name]: value });
  }

  return (
    <div className="filters">
      <label>
        <span>Search</span>
        <input
          onChange={(event) => updateFilter('keyword', event.target.value)}
          placeholder="Search by keyword"
          value={filters.keyword}
        />
      </label>

      <label>
        <span>Status</span>
        <select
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
