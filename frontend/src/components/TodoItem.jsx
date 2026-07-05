import React from 'react';

function TodoItem({ formatDate, onDelete, onEdit, onSelect, onToggle, selected, todo }) {
  const stateClass = todo.completed
    ? 'border-emerald-200 bg-emerald-50/60'
    : 'border-white/70 bg-white/75';

  return (
    <li
      className={`group flex cursor-pointer flex-col gap-4 border-b border-slate-200/70 px-5 py-4 transition last:border-b-0 hover:bg-white/80 sm:px-6 md:flex-row md:items-center md:justify-between ${selected ? 'bg-indigo-50/80' : 'bg-white/60'} ${stateClass}`}
      onClick={() => onSelect(todo)}
    >
      <label className="flex items-center gap-3 text-sm font-semibold text-slate-700 md:min-w-36" onClick={(event) => event.stopPropagation()}>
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
        <h2 className={`text-lg font-semibold leading-6 transition group-hover:text-indigo-600 ${todo.completed ? 'text-slate-400 line-through' : 'text-slate-900'}`}>
          {todo.title}
        </h2>
        <p className="mt-1 line-clamp-1 text-sm leading-6 text-slate-500">
          {todo.description || `Đã tạo lúc ${formatDate(todo.createdAt)}`}
        </p>
      </div>

      <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center">
        <span className={todo.completed ? 'rounded-full bg-emerald-100 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-emerald-700' : 'rounded-full bg-indigo-100 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-indigo-700'}>
          {todo.completed ? 'Hoàn thành' : 'Đang làm'}
        </span>
        <button
          className="inline-flex h-10 w-10 items-center justify-center rounded-full text-slate-500 opacity-0 transition hover:bg-slate-100 hover:text-indigo-600 group-hover:opacity-100"
          onClick={(event) => {
            event.stopPropagation();
            onEdit(todo);
          }}
          type="button"
          aria-label="Edit todo"
        >
          <span className="material-symbols-outlined text-[20px]">edit</span>
        </button>
        <button
          className="inline-flex h-10 w-10 items-center justify-center rounded-full text-rose-500 opacity-0 transition hover:bg-rose-50 hover:text-rose-700 group-hover:opacity-100"
          onClick={(event) => {
            event.stopPropagation();
            onDelete(todo);
          }}
          type="button"
          aria-label="Delete todo"
        >
          <span className="material-symbols-outlined text-[20px]">delete</span>
        </button>
      </div>
    </li>
  );
}

export default TodoItem;
