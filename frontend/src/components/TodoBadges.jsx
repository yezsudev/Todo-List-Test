import React from 'react';

export const PRIORITY_OPTIONS = [
  { value: 'HIGH', label: 'Cao' },
  { value: 'MEDIUM', label: 'Trung bình' },
  { value: 'LOW', label: 'Thấp' }
];

const PRIORITY_STYLES = {
  HIGH: 'bg-rose-50 text-rose-700 dark:bg-rose-500/15 dark:text-rose-300',
  MEDIUM: 'bg-amber-50 text-amber-700 dark:bg-amber-500/15 dark:text-amber-300',
  LOW: 'bg-slate-100 text-slate-600 dark:bg-white/10 dark:text-slate-300'
};

export function priorityLabel(priority) {
  return PRIORITY_OPTIONS.find((option) => option.value === priority)?.label ?? 'Trung bình';
}

const dueDateFormatter = new Intl.DateTimeFormat('vi-VN', { day: '2-digit', month: '2-digit', year: 'numeric', timeZone: 'UTC' });

/** dueDate is a plain "yyyy-MM-dd" string; format it without shifting the day. */
export function formatDueDate(dueDate) {
  return dueDate ? dueDateFormatter.format(new Date(`${dueDate}T00:00:00Z`)) : '';
}

/** Today in Vietnam time as "yyyy-MM-dd", matching the backend's overdue rule. */
export function todayIso() {
  return new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Ho_Chi_Minh' }).format(new Date());
}

export function PriorityBadge({ priority }) {
  const value = priority ?? 'MEDIUM';
  return (
    <span className={`inline-flex items-center rounded px-1.5 py-0.5 text-[10px] font-semibold ${PRIORITY_STYLES[value]}`}>
      {priorityLabel(value)}
    </span>
  );
}

export function DueDateBadge({ todo }) {
  if (!todo.dueDate) {
    return null;
  }
  const dueToday = !todo.completed && todo.dueDate === todayIso();
  const tone = todo.overdue
    ? 'text-rose-600 dark:text-rose-300 font-semibold'
    : dueToday
      ? 'text-amber-700 dark:text-amber-300 font-semibold'
      : 'text-muted';
  return (
    <span className={`inline-flex items-center gap-0.5 text-[10px] ${tone}`}>
      <span className="material-symbols-outlined text-[12px]">event</span>
      {todo.overdue ? 'Quá hạn · ' : dueToday ? 'Hôm nay · ' : ''}
      {formatDueDate(todo.dueDate)}
    </span>
  );
}
