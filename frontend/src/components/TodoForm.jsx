import React from 'react';
import { useEffect, useState } from 'react';

const emptyForm = {
  title: '',
  description: ''
};

const invalidTextPattern = /^[\p{L}\p{N}\s.,!?;:'"()\-_/&#+]+$/u;
const bannedWords = ['fuck', 'shit', 'damn'];

function isCleanText(value) {
  if (!value.trim()) {
    return true;
  }

  if (!invalidTextPattern.test(value.trim())) {
    return false;
  }

  const normalized = value.toLowerCase();
  return !bannedWords.some((word) => normalized.includes(word));
}

function TodoForm({ editingTodo, onCancel, onCancelRequest, onSave }) {
  const [form, setForm] = useState(emptyForm);
  const [validationError, setValidationError] = useState('');

  useEffect(() => {
    if (editingTodo) {
      setForm({
        title: editingTodo.title,
        description: editingTodo.description || ''
      });
      return;
    }

    setForm(emptyForm);
  }, [editingTodo]);

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();

    if (!form.title.trim()) {
      setValidationError('Title is required.');
      return;
    }

    if (!isCleanText(form.title)) {
      setValidationError('Title can only contain letters, numbers, spaces, and common punctuation, and cannot include blocked language.');
      return;
    }

    if (form.description.trim() && !isCleanText(form.description)) {
      setValidationError('Description can only contain letters, numbers, spaces, and common punctuation, and cannot include blocked language.');
      return;
    }

    setValidationError('');
    await onSave({
      title: form.title.trim(),
      description: form.description.trim()
    });

    if (!editingTodo) {
      setForm(emptyForm);
    }
  }

  function handleCancel() {
    const currentTitle = editingTodo?.title || '';
    const currentDescription = editingTodo?.description || '';
    const hasUnsavedChanges =
      form.title !== currentTitle || form.description !== currentDescription;

    if (hasUnsavedChanges) {
      onCancelRequest();
      return;
    }

    setValidationError('');
    setForm(emptyForm);
    onCancel();
  }

  return (
    <form className="todo-form" onSubmit={handleSubmit}>
      <div className="form-grid">
        <label>
          <span>Title</span>
          <input
            maxLength="120"
            name="title"
            onChange={handleChange}
            placeholder="Add a task"
            value={form.title}
          />
        </label>

        <label>
          <span>Description</span>
          <input
            maxLength="500"
            name="description"
            onChange={handleChange}
            placeholder="Optional details"
            value={form.description}
          />
        </label>
      </div>

      {validationError && <p className="field-error">{validationError}</p>}

      <div className="form-actions">
        <button type="submit">{editingTodo ? 'Save changes' : 'Add todo'}</button>
        {editingTodo && (
          <button className="secondary" onClick={handleCancel} type="button">
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}

export default TodoForm;
