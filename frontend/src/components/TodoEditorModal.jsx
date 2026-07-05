import React, { useEffect, useState } from 'react';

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

function TodoEditorModal({ mode, open, todo, onClose, onRequestDiscard, onSave }) {
  const [form, setForm] = useState(emptyForm);
  const [validationError, setValidationError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!open) {
      return;
    }

    if (mode === 'edit' && todo) {
      setForm({
        title: todo.title,
        description: todo.description || ''
      });
      setValidationError('');
      return;
    }

    setForm(emptyForm);
    setValidationError('');
  }, [mode, open, todo]);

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

    setSubmitting(true);

    try {
      await onSave({
        title: form.title.trim(),
        description: form.description.trim()
      });
    } finally {
      setSubmitting(false);
    }
  }

  function handleCancel() {
    const initialTitle = mode === 'edit' && todo ? todo.title : '';
    const initialDescription = mode === 'edit' && todo ? todo.description || '' : '';
    const hasUnsavedChanges = form.title !== initialTitle || form.description !== initialDescription;

    if (hasUnsavedChanges) {
      onRequestDiscard();
      return;
    }

    onClose();
  }

  if (!open) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/60 px-4 py-6 backdrop-blur-sm">
      <div className="flex min-h-full items-center justify-center">
        <div className="relative w-full max-w-3xl overflow-hidden rounded-[28px] border border-white/70 bg-white/80 shadow-2xl backdrop-blur-2xl">
          <div className="absolute -left-20 -top-20 h-52 w-52 rounded-full bg-indigo-500/10 blur-3xl" />
          <div className="absolute -bottom-20 -right-20 h-52 w-52 rounded-full bg-sky-400/10 blur-3xl" />

          <div className="relative p-6 sm:p-8">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.35em] text-indigo-600">
                  {mode === 'edit' ? 'Chỉnh sửa công việc' : 'Thêm công việc'}
                </p>
                <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                  {mode === 'edit' ? 'Cập nhật chi tiết tác vụ' : 'Tạo một tác vụ mới'}
                </h2>
                <p className="mt-2 text-sm leading-6 text-slate-500">
                  Tập trung vào tiêu đề và mô tả ngắn gọn để giữ danh sách rõ ràng, dễ quét và đúng trọng tâm.
                </p>
              </div>

              <button
                className="flex h-10 w-10 items-center justify-center rounded-full text-slate-500 transition hover:bg-white/70 hover:text-indigo-600"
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
                  <span className="ml-1 text-sm font-semibold text-slate-700">Tiêu đề</span>
                  <input
                    className="rounded-2xl border border-slate-200 bg-white/70 px-4 py-3 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100"
                    maxLength="120"
                    name="title"
                    onChange={handleChange}
                    placeholder="Nhập tiêu đề công việc..."
                    value={form.title}
                  />
                </label>

                <label className="flex flex-col gap-2">
                  <span className="ml-1 text-sm font-semibold text-slate-700">Mô tả</span>
                  <textarea
                    className="min-h-28 rounded-2xl border border-slate-200 bg-white/70 px-4 py-3 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100"
                    maxLength="500"
                    name="description"
                    onChange={handleChange}
                    placeholder="Thêm ghi chú chi tiết về công việc này..."
                    value={form.description}
                    rows="4"
                  />
                </label>
              </div>

              <p className="text-sm text-slate-500">
                Trạng thái công việc sẽ được quản lý trực tiếp từ danh sách hoặc trang chi tiết.
              </p>

              {validationError && (
                <p className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-medium text-rose-700">
                  {validationError}
                </p>
              )}

              <div className="flex flex-col-reverse gap-3 border-t border-slate-200/80 pt-5 sm:flex-row sm:items-center sm:justify-end">
                <button
                  className="inline-flex items-center justify-center rounded-2xl bg-slate-100 px-5 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-200 focus:outline-none focus:ring-4 focus:ring-slate-200"
                  onClick={handleCancel}
                  type="button"
                >
                  Hủy bỏ
                </button>
                <button
                  className="inline-flex items-center justify-center gap-2 rounded-2xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-500/20 transition hover:bg-indigo-700 focus:outline-none focus:ring-4 focus:ring-indigo-200 disabled:cursor-not-allowed disabled:opacity-70"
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