import React from 'react';

function TodoDetail({ todo, onAdd, onDelete, onEdit, onToggle, formatDate }) {
  if (!todo) {
    return (
      <aside className="rounded-[28px] border border-white/70 bg-white/75 p-6 shadow-[0_18px_50px_rgba(79,70,229,0.08)] backdrop-blur-2xl lg:sticky lg:top-6">
        <div className="flex h-full min-h-[420px] flex-col items-center justify-center rounded-[24px] border border-dashed border-slate-200 bg-slate-50/80 p-8 text-center">
          <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-indigo-100 text-indigo-600">
            <span className="material-symbols-outlined text-[30px]">task_alt</span>
          </div>
          <h2 className="text-2xl font-bold tracking-tight text-slate-900">Chưa có công việc được chọn</h2>
          <p className="mt-3 max-w-sm text-sm leading-6 text-slate-500">
            Chọn một công việc trong danh sách để xem chi tiết hoặc tạo một công việc mới ngay bây giờ.
          </p>
          <button
            className="mt-6 inline-flex items-center justify-center gap-2 rounded-2xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-500/20 transition hover:bg-indigo-700 focus:outline-none focus:ring-4 focus:ring-indigo-200"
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
    ? 'bg-emerald-100 text-emerald-700'
    : 'bg-amber-100 text-amber-700';

  return (
    <aside className="rounded-[28px] border border-white/70 bg-white/75 p-6 shadow-[0_18px_50px_rgba(79,70,229,0.08)] backdrop-blur-2xl lg:sticky lg:top-6">
      <div className="flex items-start justify-between gap-4">
        <div className="space-y-3">
          <span className={`inline-flex rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wide ${statusClass}`}>
            {statusLabel}
          </span>
          <h2 className="text-3xl font-bold tracking-tight text-slate-900">{todo.title}</h2>
          <p className="text-sm leading-6 text-slate-500">Chi tiết công việc đang được chọn.</p>
        </div>

        <button
          className="flex h-11 w-11 items-center justify-center rounded-full bg-slate-100 text-slate-600 transition hover:bg-slate-200 hover:text-indigo-600"
          onClick={() => onToggle(todo.id)}
          type="button"
          aria-label={todo.completed ? 'Mark as incomplete' : 'Mark as completed'}
        >
          <span className="material-symbols-outlined">{todo.completed ? 'check_circle' : 'radio_button_unchecked'}</span>
        </button>
      </div>

      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        <div className="rounded-2xl border border-white/70 bg-white/55 p-4">
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">Trạng thái</p>
          <p className="mt-2 text-sm font-semibold text-slate-900">{statusLabel}</p>
        </div>
        <div className="rounded-2xl border border-white/70 bg-white/55 p-4">
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">Tạo lúc</p>
          <p className="mt-2 text-sm font-semibold text-slate-900">{formatDate(todo.createdAt)}</p>
        </div>
        <div className="rounded-2xl border border-white/70 bg-white/55 p-4">
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">Cập nhật</p>
          <p className="mt-2 text-sm font-semibold text-slate-900">{formatDate(todo.updatedAt)}</p>
        </div>
        <div className="rounded-2xl border border-white/70 bg-white/55 p-4">
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">Mã công việc</p>
          <p className="mt-2 text-sm font-semibold text-slate-900">#{todo.id}</p>
        </div>
      </div>

      <div className="mt-6">
        <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-500">Mô tả công việc</h3>
        <div className="mt-3 rounded-2xl border border-white/70 bg-slate-50/80 p-5">
          <p className="text-sm leading-7 text-slate-700">
            {todo.description || 'Chưa có mô tả cho công việc này.'}
          </p>
        </div>
      </div>

      <div className="mt-6 flex flex-col gap-3 border-t border-slate-200/80 pt-6 sm:flex-row">
        <button
          className="inline-flex flex-1 items-center justify-center gap-2 rounded-2xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-500/20 transition hover:bg-indigo-700 focus:outline-none focus:ring-4 focus:ring-indigo-200"
          onClick={() => onEdit(todo)}
          type="button"
        >
          <span className="material-symbols-outlined text-[18px]">edit</span>
          Chỉnh sửa
        </button>
        <button
          className="inline-flex flex-1 items-center justify-center gap-2 rounded-2xl bg-rose-50 px-5 py-3 text-sm font-semibold text-rose-700 transition hover:bg-rose-100 focus:outline-none focus:ring-4 focus:ring-rose-200"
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
