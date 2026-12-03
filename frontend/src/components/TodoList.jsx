import React, { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import TodoItem from './TodoItem.jsx';

function Group({ label, todos, collapsible, itemProps, footer }) {
  const [open, setOpen] = useState(true);

  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center gap-2">
        <button
          aria-expanded={open}
          className="flex items-center gap-2 text-xs font-semibold text-[#59685f] dark:text-slate-300"
          onClick={() => setOpen((value) => !value)}
          type="button"
        >
          <span className={`material-symbols-outlined text-[14px] transition-transform ${open ? '' : '-rotate-90'}`}>expand_more</span>
          {label}
          <span className="text-[11px] font-normal text-muted">{todos.length}</span>
        </button>
        {collapsible && (
          <button className="ml-auto text-[11px] text-muted hover:text-brand-600" onClick={() => setOpen((value) => !value)} type="button">
            {open ? 'Ẩn' : 'Hiện'}
          </button>
        )}
      </div>
      {open && (
        <ul className="flex flex-col">
          <AnimatePresence initial={false}>
            {todos.map((todo) => (
              <TodoItem key={todo.id} selected={itemProps.selectedTodoId === todo.id} todo={todo} {...itemProps} />
            ))}
          </AnimatePresence>
        </ul>
      )}
      {footer}
    </div>
  );
}

function TodoList({ loading, selectedTodoId, todos, onDelete, onEdit, onSelect, onToggle, quickAdd }) {
  if (loading && todos.length === 0) {
    return (
      <div className="space-y-3" aria-busy="true" aria-label="Đang tải">
        {[0, 1, 2].map((item) => (
          <div key={item} className="h-12 animate-pulse rounded-lg bg-brand-50 dark:bg-white/5" />
        ))}
      </div>
    );
  }

  const open = todos.filter((todo) => !todo.completed);
  const done = todos.filter((todo) => todo.completed);
  const itemProps = { onDelete, onEdit, onSelect, onToggle, selectedTodoId };

  return (
    <div className={`flex flex-col gap-3 transition-opacity ${loading ? 'opacity-60' : ''}`}>
      {todos.length === 0 && (
        <div className="flex flex-col items-center gap-2 py-8 text-center text-muted">
          <span className="material-symbols-outlined text-[36px]">inbox</span>
          <p className="text-sm font-medium">Không tìm thấy công việc nào.</p>
        </div>
      )}
      {(open.length > 0 || done.length === 0) && (
        <Group footer={quickAdd} itemProps={itemProps} label="Cần làm" todos={open} />
      )}
      {done.length > 0 && open.length === 0 && quickAdd}
      {done.length > 0 && <Group collapsible itemProps={itemProps} label="Đã hoàn thành" todos={done} />}
    </div>
  );
}

export default TodoList;
