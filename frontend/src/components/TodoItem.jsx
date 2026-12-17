import React from 'react';
import { motion } from 'framer-motion';
import { DueDateBadge, PriorityBadge } from './TodoBadges.jsx';

const timeFormatter = new Intl.DateTimeFormat('vi-VN', {
  hour: '2-digit',
  minute: '2-digit',
  timeZone: 'Asia/Ho_Chi_Minh'
});

function TodoItem({ onDelete, onEdit, onSelect, onToggle, selected, todo }) {
  return (
    <motion.li
      layout
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, x: -16 }}
      transition={{ duration: 0.18 }}
      className={`group -mx-2 flex cursor-pointer items-center gap-[13px] border-b border-line px-2 py-[15px] transition dark:border-white/10 ${
        selected ? 'bg-brand-50 dark:bg-white/5' : 'hover:bg-[#fafbf8] dark:hover:bg-white/[0.03]'
      }`}
      onClick={() => onSelect(todo)}
    >
      <button
        aria-label={todo.completed ? 'Đánh dấu chưa xong' : 'Đánh dấu hoàn thành'}
        aria-pressed={todo.completed}
        className={`flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-[5px] border transition focus:outline-none focus-visible:ring-4 focus-visible:ring-brand-200 ${
          todo.completed
            ? 'border-brand-400 bg-brand-400 text-white'
            : 'border-[#c6cfc6] bg-white hover:border-brand-400 dark:border-white/25 dark:bg-transparent'
        }`}
        onClick={(event) => {
          event.stopPropagation();
          onToggle(todo.id);
        }}
        type="button"
      >
        {todo.completed && <span className="material-symbols-outlined text-[14px]">check</span>}
      </button>

      <div className="min-w-0 flex-1">
        <p className={`truncate text-[13px] ${todo.completed ? 'text-sage-light line-through' : 'font-medium text-strong'}`}>
          {todo.title}
        </p>
        {todo.description && <p className="truncate text-[11px] text-muted">{todo.description}</p>}
        <div className="mt-1 flex flex-wrap items-center gap-2">
          <PriorityBadge priority={todo.priority} />
          <DueDateBadge todo={todo} />
        </div>
      </div>

      <div className="flex shrink-0 gap-0.5 sm:opacity-0 sm:transition sm:group-hover:opacity-100 sm:focus-within:opacity-100">
        <button
          aria-label="Sửa công việc"
          className="icon-btn"
          onClick={(event) => {
            event.stopPropagation();
            onEdit(todo);
          }}
          type="button"
        >
          <span className="material-symbols-outlined text-[18px]">edit</span>
        </button>
        <button
          aria-label="Xóa công việc"
          className="icon-btn hover:!text-[#a45c3f]"
          onClick={(event) => {
            event.stopPropagation();
            onDelete(todo);
          }}
          type="button"
        >
          <span className="material-symbols-outlined text-[18px]">delete</span>
        </button>
      </div>

      <span className={`hidden w-[60px] shrink-0 text-right text-[11px] sm:block ${todo.completed ? 'text-sage-light' : 'text-muted'}`}>
        {todo.createdAt ? timeFormatter.format(new Date(todo.createdAt)) : ''}
      </span>
    </motion.li>
  );
}

export default TodoItem;
