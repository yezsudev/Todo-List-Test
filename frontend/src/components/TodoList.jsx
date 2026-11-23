import React from 'react';
import { AnimatePresence } from 'framer-motion';
import TodoItem from './TodoItem.jsx';

function TodoList({ loading, selectedTodoId, todos, onDelete, onEdit, onSelect, onToggle, formatDate }) {
  if (loading && todos.length === 0) {
    return (
      <div className="space-y-3 p-4 sm:p-5" aria-busy="true" aria-label="Đang tải">
        {[0, 1, 2].map((item) => (
          <div key={item} className="h-16 animate-pulse rounded-2xl bg-slate-200/70 dark:bg-slate-800" />
        ))}
      </div>
    );
  }

  if (todos.length === 0) {
    return (
      <div className="flex flex-col items-center gap-2 p-10 text-center text-muted">
        <span className="material-symbols-outlined text-[40px]">inbox</span>
        <p className="font-medium">Không tìm thấy công việc nào.</p>
      </div>
    );
  }

  return (
    <ul className={`space-y-3 p-4 transition-opacity sm:p-5 ${loading ? 'opacity-60' : ''}`}>
      <AnimatePresence initial={false}>
        {todos.map((todo) => (
          <TodoItem
            key={todo.id}
            formatDate={formatDate}
            onDelete={onDelete}
            onEdit={onEdit}
            onSelect={onSelect}
            onToggle={onToggle}
            selected={selectedTodoId === todo.id}
            todo={todo}
          />
        ))}
      </AnimatePresence>
    </ul>
  );
}

export default TodoList;
