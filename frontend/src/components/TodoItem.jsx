import React from 'react';

function TodoItem({ todo, onDelete, onEdit, onToggle }) {
  const containerClass = todo.completed
    ? 'border-emerald-200 bg-emerald-50/60'
    : 'border-slate-200 bg-white';

  return (
    <li
      className={`flex flex-col gap-4 rounded-2xl border p-5 shadow-sm transition hover:shadow-md md:flex-row md:items-center md:justify-between ${containerClass}`}
    >
      <label className="flex items-center gap-3 text-sm font-semibold text-slate-700 md:min-w-32">
        <input
          className="h-4 w-4 rounded border-slate-300 text-sky-600 focus:ring-sky-500"
          checked={todo.completed}
          onChange={() => onToggle(todo.id)}
          type="checkbox"
        />
        <span className={todo.completed ? 'text-emerald-700' : 'text-slate-700'}>
          {todo.completed ? 'Completed' : 'Active'}
        </span>
      </label>

      <div className="min-w-0 flex-1">
        <h2 className={`text-lg font-semibold leading-6 ${todo.completed ? 'text-slate-400 line-through' : 'text-slate-900'}`}>
          {todo.title}
        </h2>
        {todo.description && <p className="mt-1 text-sm leading-6 text-slate-600">{todo.description}</p>}
      </div>

      <div className="flex flex-col gap-2 sm:flex-row">
        <button
          className="inline-flex items-center justify-center rounded-xl bg-slate-100 px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-200 focus:outline-none focus:ring-4 focus:ring-slate-200"
          onClick={() => onEdit(todo)}
          type="button"
        >
          Edit
        </button>
        <button
          className="inline-flex items-center justify-center rounded-xl bg-rose-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-rose-700 focus:outline-none focus:ring-4 focus:ring-rose-200"
          onClick={() => onDelete(todo)}
          type="button"
        >
          Delete
        </button>
      </div>
    </li>
  );
}

export default TodoItem;
