import React from 'react';

function TodoItem({ todo, onDelete, onEdit, onToggle }) {
  return (
    <li className={`todo-item ${todo.completed ? 'completed' : ''}`}>
      <label className="todo-check">
        <input
          checked={todo.completed}
          onChange={() => onToggle(todo.id)}
          type="checkbox"
        />
        <span>{todo.completed ? 'Completed' : 'Active'}</span>
      </label>

      <div className="todo-content">
        <h2>{todo.title}</h2>
        {todo.description && <p>{todo.description}</p>}
      </div>

      <div className="todo-actions">
        <button className="secondary" onClick={() => onEdit(todo)} type="button">
          Edit
        </button>
        <button className="danger" onClick={() => onDelete(todo.id)} type="button">
          Delete
        </button>
      </div>
    </li>
  );
}

export default TodoItem;
