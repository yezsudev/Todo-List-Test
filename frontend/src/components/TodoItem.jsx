import React from 'react';
import { motion } from 'framer-motion';

function TodoItem({ formatDate, onDelete, onEdit, onSelect, onToggle, selected, todo }) {
  return (
    <motion.li
      layout
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, x: -16 }}
      transition={{ duration: 0.18 }}
      className={`group flex cursor-pointer items-center gap-4 rounded-2xl border px-4 py-3.5 transition ${
        selected
          ? 'border-brand-400 bg-brand-50 shadow-md shadow-brand-600/10 dark:border-brand-500/60 dark:bg-brand-500/10'
          : 'border-slate-200/70 bg-white/70 hover:border-brand-300 hover:bg-white dark:border-slate-700/60 dark:bg-slate-800/50 dark:hover:bg-slate-800'
      }`}
      onClick={() => onSelect(todo)}
    >
      <input
        aria-label={todo.completed ? 'Đánh dấu chưa xong' : 'Đánh dấu hoàn thành'}
        className="h-5 w-5 shrink-0 cursor-pointer rounded-full border-slate-300 accent-brand-600"
        checked={todo.completed}
        onChange={() => onToggle(todo.id)}
        onClick={(event) => event.stopPropagation()}
        type="checkbox"
      />

      <div className="min-w-0 flex-1">
        <h3 className={`truncate text-base font-semibold ${todo.completed ? 'text-slate-400 line-through dark:text-slate-500' : 'text-strong'}`}>
          {todo.title}
        </h3>
        <p className="mt-0.5 line-clamp-1 text-sm text-muted">
          {todo.description || `Đã tạo lúc ${formatDate(todo.createdAt)}`}
        </p>
      </div>

      <span className={`hidden sm:inline-flex ${todo.completed ? 'badge-done' : 'badge-active'}`}>
        {todo.completed ? 'Hoàn thành' : 'Đang làm'}
      </span>
      <div className="flex shrink-0 gap-1 sm:opacity-0 sm:transition sm:group-hover:opacity-100 sm:focus-within:opacity-100">
        <button
          className="icon-btn"
          onClick={(event) => {
            event.stopPropagation();
            onEdit(todo);
          }}
          type="button"
          aria-label="Sửa công việc"
        >
          <span className="material-symbols-outlined text-[20px]">edit</span>
        </button>
        <button
          className="icon-btn hover:!text-rose-600"
          onClick={(event) => {
            event.stopPropagation();
            onDelete(todo);
          }}
          type="button"
          aria-label="Xóa công việc"
        >
          <span className="material-symbols-outlined text-[20px]">delete</span>
        </button>
      </div>
    </motion.li>
  );
}

export default TodoItem;
