import React from 'react';
import TodoItem from './TodoItem.jsx';

function TodoList({ loading, todos, onDelete, onEdit, onToggle }) {
  if (loading) {
    return <p className="empty-state">Loading todos...</p>;
  }

  if (todos.length === 0) {
    return <p className="empty-state">No todos found.</p>;
  }

  return (
    <ul className="todo-list">
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onDelete={onDelete}
          onEdit={onEdit}
          onToggle={onToggle}
        />
      ))}
    </ul>
  );
}

export default TodoList;
