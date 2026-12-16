import { DueDateBadge, PriorityBadge } from './TodoBadges.jsx';
import React from 'react';

function TodoDetail({ todo, onAdd, onDelete, onEdit, onToggle, formatDate }) {
  if (!todo) {
    return (
      <aside className="card p-6 xl:sticky xl:top-9">
        <div className="flex h-full min-h-[420px] flex-col items-center justify-center rounded-xl border border-dashed border-[#c6cfc6] dark:border-white/15 subtle p-8 text-center">
          <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-lg bg-brand-100 text-brand-700 dark:bg-brand-500/15 dark:text-brand-300">
            <span className="material-symbols-outlined text-[30px]">task_alt</span>
          </div>
          <h2 className="text-2xl font-semibold text-strong">Chưa có công việc được chọn</h2>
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
  const statusClass = todo.completed ? 'badge-done' : 'badge-active';

  return (
    <aside className="card p-6 xl:sticky xl:top-9">
      <div className="flex items-start justify-between gap-4">
        <div className="space-y-3">
          <span className={`inline-flex ${statusClass}`}>
            {statusLabel}
          </span>
          <h2 className="text-2xl font-semibold text-strong">{todo.title}</h2>
          <p className="text-sm leading-6 text-muted">Chi tiết công việc đang được chọn.</p>
        </div>

        <button
          className="icon-btn h-10 w-10 bg-brand-50 dark:bg-white/5"
          onClick={() => onToggle(todo.id)}
          type="button"
          aria-label={todo.completed ? 'Đánh dấu chưa xong' : 'Đánh dấu hoàn thành'}
        >
          <span className="material-symbols-outlined">{todo.completed ? 'check_circle' : 'radio_button_unchecked'}</span>
        </button>
      </div>

      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        <div className="subtle p-4">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[10px] text-sage-light">Trạng thái</p>
          <p className="mt-2 text-sm font-semibold text-strong">{statusLabel}</p>
        </div>
        <div className="subtle p-4">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[10px] text-sage-light">Ưu tiên</p>
          <p className="mt-2"><PriorityBadge priority={todo.priority} /></p>
        </div>
        <div className="subtle p-4">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[10px] text-sage-light">Hạn chót</p>
          <p className="mt-2 text-sm font-semibold text-strong">
            {todo.dueDate ? <DueDateBadge todo={todo} /> : 'Không có'}
          </p>
        </div>
        <div className="subtle p-4">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[10px] text-sage-light">Tạo lúc</p>
          <p className="mt-2 text-sm font-semibold text-strong">{formatDate(todo.createdAt)}</p>
        </div>
        <div className="subtle p-4">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[10px] text-sage-light">Cập nhật</p>
          <p className="mt-2 text-sm font-semibold text-strong">{formatDate(todo.updatedAt)}</p>
        </div>
        <div className="subtle p-4">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[10px] text-sage-light">Mã công việc</p>
          <p className="mt-2 text-sm font-semibold text-strong">#{todo.id}</p>
        </div>
      </div>

      <div className="mt-6">
        <h3 className="text-sm font-semibold uppercase tracking-wide text-muted">Mô tả công việc</h3>
        <div className="mt-3 subtle p-5">
          <p className="text-sm leading-7 text-ink dark:text-slate-300">
            {todo.description || 'Chưa có mô tả cho công việc này.'}
          </p>
        </div>
      </div>

      <div className="mt-6 flex flex-col gap-3 border-t border-line dark:border-white/10 pt-6 sm:flex-row">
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
