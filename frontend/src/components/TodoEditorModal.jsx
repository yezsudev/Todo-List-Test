import React, { useEffect, useRef, useState } from 'react';
import { PRIORITY_OPTIONS } from './TodoBadges.jsx';

const emptyForm = {
  title: '',
  description: '',
  priority: 'MEDIUM',
  dueDate: ''
};

function formFromTodo(todo) {
  return {
    title: todo.title,
    description: todo.description || '',
    priority: todo.priority || 'MEDIUM',
    dueDate: todo.dueDate || ''
  };
}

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

function TodoEditorModal({ mode, open, todo, onClose, onRequestDiscard, onSave }) {
  const [form, setForm] = useState(emptyForm);
  const [validationError, setValidationError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const handleCancelRef = useRef(() => {});

  useEffect(() => {
    if (!open) {
      return;
    }

    if (mode === 'edit' && todo) {
      setForm(formFromTodo(todo));
      setValidationError('');
      return;
    }

    setForm(emptyForm);
    setValidationError('');
  }, [mode, open, todo]);

  useEffect(() => {
    if (!open) {
      return undefined;
    }
    function onKey(event) {
      if (event.key === 'Escape') {
        handleCancelRef.current();
      }
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();

    if (!form.title.trim()) {
      setValidationError('Vui lòng nhập tiêu đề.');
      return;
    }

    if (!isCleanText(form.title)) {
      setValidationError('Tiêu đề chỉ được chứa chữ, số, khoảng trắng, dấu câu thông thường và không chứa từ cấm.');
      return;
    }

    if (form.description.trim() && !isCleanText(form.description)) {
      setValidationError('Mô tả chỉ được chứa chữ, số, khoảng trắng, dấu câu thông thường và không chứa từ cấm.');
      return;
    }

    setSubmitting(true);

    try {
      await onSave({
        title: form.title.trim(),
        description: form.description.trim(),
        priority: form.priority,
        dueDate: form.dueDate || null
      });
    } finally {
      setSubmitting(false);
    }
  }

  function handleCancel() {
    const initial = mode === 'edit' && todo ? formFromTodo(todo) : emptyForm;
    const hasUnsavedChanges = Object.keys(emptyForm).some((key) => form[key] !== initial[key]);

    if (hasUnsavedChanges) {
      onRequestDiscard();
      return;
    }

    onClose();
  }

  handleCancelRef.current = handleCancel;

  if (!open) {
    return null;
  }

  return (
    <div role="dialog" aria-modal="true" className="fixed inset-0 z-50 overflow-y-auto bg-[#25382f]/40 px-4 py-6 ">
      <div className="flex min-h-full items-center justify-center">
        <div className="relative w-full max-w-3xl overflow-hidden card shadow-2xl">

          <div className="relative p-6 sm:p-8">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase text-brand-600 dark:text-brand-300">
                  {mode === 'edit' ? 'Chỉnh sửa công việc' : 'Thêm công việc'}
                </p>
                <h2 className="mt-2 text-2xl font-semibold text-strong sm:text-3xl">
                  {mode === 'edit' ? 'Cập nhật chi tiết công việc' : 'Tạo một công việc mới'}
                </h2>
              </div>

              <button
                className="icon-btn"
                onClick={handleCancel}
                type="button"
                aria-label="Đóng"
              >
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>

            <form className="mt-6 space-y-5" onSubmit={handleSubmit}>
              <div className="grid gap-4 md:grid-cols-2">
                <label className="flex flex-col gap-2">
                  <span className="ml-1 text-sm font-semibold text-ink dark:text-slate-300">Tiêu đề</span>
                  <input
                    autoFocus
                    className="field"
                    maxLength="120"
                    name="title"
                    onChange={handleChange}
                    placeholder="Nhập tiêu đề công việc..."
                    value={form.title}
                  />
                </label>

                <label className="flex flex-col gap-2">
                  <span className="ml-1 text-sm font-semibold text-ink dark:text-slate-300">Mô tả</span>
                  <textarea
                    className="field min-h-28"
                    maxLength="500"
                    name="description"
                    onChange={handleChange}
                    placeholder="Thêm ghi chú chi tiết về công việc này..."
                    value={form.description}
                    rows="4"
                  />
                </label>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <label className="flex flex-col gap-2">
                  <span className="ml-1 text-sm font-semibold text-ink dark:text-slate-300">Mức ưu tiên</span>
                  <select className="field" name="priority" onChange={handleChange} value={form.priority}>
                    {PRIORITY_OPTIONS.map((option) => (
                      <option key={option.value} value={option.value}>{option.label}</option>
                    ))}
                  </select>
                </label>

                <label className="flex flex-col gap-2">
                  <span className="ml-1 text-sm font-semibold text-ink dark:text-slate-300">Hạn chót</span>
                  <input className="field" name="dueDate" onChange={handleChange} type="date" value={form.dueDate} />
                </label>
              </div>

              <p className="text-sm text-muted">
                Trạng thái công việc sẽ được quản lý trực tiếp từ danh sách hoặc trang chi tiết.
              </p>

              {validationError && (
                <p className="rounded-lg border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-medium text-rose-700 dark:border-rose-500/30 dark:bg-rose-500/10 dark:text-rose-300">
                  {validationError}
                </p>
              )}

              <div className="flex flex-col-reverse gap-3 border-t border-line dark:border-white/10 pt-5 sm:flex-row sm:items-center sm:justify-end">
                <button
                  className="btn-neutral"
                  onClick={handleCancel}
                  type="button"
                >
                  Hủy bỏ
                </button>
                <button
                  className="btn-primary !px-6"
                  disabled={submitting}
                  type="submit"
                >
                  <span className="material-symbols-outlined text-[18px]">
                    {submitting ? 'progress_activity' : 'check_circle'}
                  </span>
                  {submitting ? 'Đang lưu...' : mode === 'edit' ? 'Lưu thay đổi' : 'Thêm công việc'}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

export default TodoEditorModal;