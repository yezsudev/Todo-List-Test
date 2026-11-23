import React from 'react';

function TodoDetail({ todo, onAdd, onDelete, onEdit, onToggle, formatDate }) {
  if (!todo) {
    return (
      <aside className="card p-6 lg:sticky lg:top-6">
        <div className="flex h-full min-h-[420px] flex-col items-center justify-center rounded-3xl border border-dashed border-slate-300 dark:border-slate-700 subtle p-8 text-center">
          <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-brand-100 text-brand-700 dark:bg-brand-500/15 dark:text-brand-300">
            <span className="material-symbols-outlined text-[30px]">task_alt</span>
          </div>
          <h2 className="text-2xl font-bold tracking-tight text-strong">Chưa có công việc được chọn</h2>
          <p className="mt-3 max-w-sm text-sm leading-6 text-muted">
            Chọn một công việc trong danh sách để xem chi tiết hoặc tạo một công việc mới ngay bây giờ.
          </p>
          <button
            className="btn-primary mt-6"
            onClick={onAdd}
            type="button"
          >
            <span className="material-symbols-outlined text-[18px]">add</span>
            Thêm tác vụ mới
          </button>
        </div>
      </aside>
    );
  }

  const statusLabel = todo.completed ? 'Hoàn thành' : 'Đang làm';
  const statusClass = todo.completed
    ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300'
    : 'bg-amber-100 text-amber-700 dark:bg-amber-500/15 dark:text-amber-300';

  return (
    <aside className="card p-6 lg:sticky lg:top-6">
      <div className="flex items-start justify-between gap-4">
        <div className="space-y-3">
          <span className={`inline-flex rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wide ${statusClass}`}>
            {statusLabel}
          </span>
          <h2 className="text-3xl font-bold tracking-tight text-strong">{todo.title}</h2>
          <p className="text-sm leading-6 text-muted">Chi tiết công việc đang được chọn.</p>
        </div>

        <button
          className="icon-btn h-11 w-11 bg-slate-100 dark:bg-slate-800"
          onClick={() => onToggle(todo.id)}
          type="button"
          aria-label={todo.completed ? 'Đánh dấu chưa xong' : 'Đánh dấu hoàn thành'}
        >
          <span className="material-symbols-outlined">{todo.completed ? 'check_circle' : 'radio_button_unchecked'}</span>
        </button>
      </div>

      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        <div className="subtle p-4">
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">Trạng thái</p>
          <p className="mt-2 text-sm font-semibold text-strong">{statusLabel}</p>
        </div>
        <div className="subtle p-4">
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">Tạo lúc</p>
          <p className="mt-2 text-sm font-semibold text-strong">{formatDate(todo.createdAt)}</p>
        </div>
        <div className="subtle p-4">
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">Cập nhật</p>
          <p className="mt-2 text-sm font-semibold text-strong">{formatDate(todo.updatedAt)}</p>
        </div>
        <div className="subtle p-4">
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">Mã công việc</p>
          <p className="mt-2 text-sm font-semibold text-strong">#{todo.id}</p>
        </div>
      </div>

      <div className="mt-6">
        <h3 className="text-sm font-semibold uppercase tracking-wide text-muted">Mô tả công việc</h3>
        <div className="mt-3 subtle p-5">
          <p className="text-sm leading-7 text-slate-700 dark:text-slate-300">
            {todo.description || 'Chưa có mô tả cho công việc này.'}
          </p>
        </div>
      </div>

      <div className="mt-6 flex flex-col gap-3 border-t border-slate-200/80 dark:border-slate-700/60 pt-6 sm:flex-row">
        <button
          className="btn-primary flex-1"
          onClick={() => onEdit(todo)}
          type="button"
        >
          <span className="material-symbols-outlined text-[18px]">edit</span>
          Chỉnh sửa
        </button>
        <button
          className="btn-danger-soft flex-1"
          onClick={() => onDelete(todo)}
          type="button"
        >
          <span className="material-symbols-outlined text-[18px]">delete</span>
          Xóa công việc
        </button>
      </div>
    </aside>
  );
}

export default TodoDetail;
