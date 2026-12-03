import React from 'react';

function ProgressCard({ completed, total }) {
  const done = completed ?? 0;
  const all = total ?? 0;
  const percent = all > 0 ? Math.round((done / all) * 100) : 0;

  return (
    <section aria-label="Tiến độ" className="flex flex-col gap-3.5 rounded-xl bg-brand-50 px-[22px] py-[19px] dark:bg-white/5">
      <div className="flex items-center gap-4">
        <div className="flex-1 space-y-[3px]">
          <p className="text-sm font-semibold text-strong">Từng bước nhỏ, tiến bộ thật</p>
          <p className="text-xs text-muted">
            {all > 0 ? `Bạn đã hoàn thành ${done} / ${all} công việc. Cố lên nhé.` : 'Chưa có công việc nào. Hãy thêm việc đầu tiên.'}
          </p>
        </div>
        <p className="flex items-baseline gap-[3px] text-brand-600 dark:text-brand-300">
          <span className="text-[27px] font-semibold leading-none">{percent}</span>
          <span className="text-[13px] font-medium">%</span>
        </p>
      </div>
      <div
        aria-valuemax={100}
        aria-valuemin={0}
        aria-valuenow={percent}
        className="h-[5px] overflow-hidden rounded-lg bg-brand-200 dark:bg-white/10"
        role="progressbar"
      >
        <div className="h-full rounded-lg bg-brand-600 transition-[width] duration-500 dark:bg-brand-400" style={{ width: `${percent}%` }} />
      </div>
    </section>
  );
}

export default ProgressCard;
