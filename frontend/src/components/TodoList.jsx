import React from 'react';
import TodoItem from './TodoItem.jsx';

function TodoList({ loading, selectedTodoId, todos, onDelete, onEdit, onSelect, onToggle, formatDate }) {
  if (loading) {
    return (
      <div className="rounded-[28px] border border-white/70 bg-white/75 p-6 text-center text-slate-500 shadow-[0_18px_50px_rgba(79,70,229,0.08)] backdrop-blur-2xl">
        Loading todos...
      </div>
    );
  }

  if (todos.length === 0) {
    return (
      <div className="rounded-[28px] border border-white/70 bg-white/75 p-6 text-center text-slate-500 shadow-[0_18px_50px_rgba(79,70,229,0.08)] backdrop-blur-2xl">
        No todos found.
      </div>
    );
  }

  return (
    <ul className="overflow-hidden rounded-b-[28px] bg-slate-100/50">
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
    </ul>
  );
}

export default TodoList;
