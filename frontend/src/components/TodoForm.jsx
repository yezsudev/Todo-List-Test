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
    <form className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm" onSubmit={handleSubmit}>
      <div className="grid gap-4 md:grid-cols-2">
        <label className="flex flex-col gap-2">
          <span className="text-sm font-semibold text-slate-700">Title</span>
          <input
            className="rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-sky-500 focus:ring-4 focus:ring-sky-100"
            maxLength="120"
            name="title"
            onChange={handleChange}
            placeholder="Add a task"
            value={form.title}
          />
        </label>

        <label className="flex flex-col gap-2">
          <span className="text-sm font-semibold text-slate-700">Description</span>
          <input
            className="rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-sky-500 focus:ring-4 focus:ring-sky-100"
            maxLength="500"
            name="description"
            onChange={handleChange}
            placeholder="Optional details"
            value={form.description}
          />
        </label>
      </div>

      {validationError && (
        <p className="mt-3 rounded-xl bg-rose-50 px-4 py-3 text-sm font-medium text-rose-700">
          {validationError}
        </p>
      )}

      <div className="mt-5 flex flex-col gap-3 sm:flex-row">
        <button
          className="inline-flex items-center justify-center rounded-xl bg-sky-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-sky-700 focus:outline-none focus:ring-4 focus:ring-sky-200"
          type="submit"
        >
          {editingTodo ? 'Save changes' : 'Add todo'}
        </button>
        {editingTodo && (
          <button
            className="inline-flex items-center justify-center rounded-xl bg-slate-100 px-4 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-200 focus:outline-none focus:ring-4 focus:ring-slate-200"
            onClick={handleCancel}
            type="button"
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}

export default TodoForm;
