import React from 'react';

const NAV_ITEMS = [
  { value: 'all', label: 'Tất cả công việc', icon: 'format_list_bulleted', statKey: 'total' },
  { value: 'active', label: 'Cần làm', icon: 'radio_button_unchecked', statKey: 'active' },
  { value: 'completed', label: 'Đã hoàn thành', icon: 'task_alt', statKey: 'completed' }
];

function Sidebar({ dark, onStatusChange, onToggleDark, stats, status }) {
  return (
    <aside className="flex flex-col gap-6 bg-sidebar px-5 py-5 dark:bg-[#18201c] lg:sticky lg:top-0 lg:h-screen lg:w-[228px] lg:shrink-0 lg:gap-9 lg:pb-6 lg:pt-9">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <span className="flex h-[30px] w-[30px] items-center justify-center rounded-[9px] bg-brand-600 text-white">
            <span className="material-symbols-outlined text-[21px]">check</span>
          </span>
          <span className="text-2xl font-semibold text-strong">daylist</span>
        </div>
        <button
          aria-label={dark ? 'Chuyển sang giao diện sáng' : 'Chuyển sang giao diện tối'}
          className="icon-btn lg:hidden"
          onClick={onToggleDark}
          type="button"
        >
          <span className="material-symbols-outlined text-[20px]">{dark ? 'light_mode' : 'dark_mode'}</span>
        </button>
      </div>

      <nav aria-label="Lọc theo trạng thái" className="flex gap-1.5 overflow-x-auto lg:flex-col">
        {NAV_ITEMS.map((item) => {
          const active = status === item.value;
          return (
            <button
              key={item.value}
              aria-pressed={active}
              className={`${active ? 'nav-item-active' : 'nav-item'} shrink-0 !w-auto lg:!w-full`}
              onClick={() => onStatusChange(item.value)}
              type="button"
            >
              <span className="material-symbols-outlined text-[20px]">{item.icon}</span>
              <span className="flex-1 whitespace-nowrap">{item.label}</span>
              <span className={`text-xs font-medium ${active ? '' : 'text-muted'}`}>{stats[item.statKey] ?? '–'}</span>
            </button>
          );
        })}
      </nav>

      <div className="hidden flex-1 lg:block" />

      <div className="hidden flex-col gap-2 rounded-[10px] bg-[#ecefe7] px-3.5 py-4 dark:bg-white/5 lg:flex">
        <p className="text-xs font-semibold text-brand-600 dark:text-brand-300">Mỗi ngày tiến bộ một chút.</p>
        <p className="text-[11px] text-muted">Dành chỗ cho những điều quan trọng.</p>
      </div>

      <button
        className="hidden items-center gap-2.5 text-[13px] text-muted transition hover:text-brand-600 lg:flex"
        onClick={onToggleDark}
        type="button"
      >
        <span className="material-symbols-outlined text-[20px]">{dark ? 'light_mode' : 'dark_mode'}</span>
        {dark ? 'Giao diện sáng' : 'Giao diện tối'}
      </button>
    </aside>
  );
}

export default Sidebar;
