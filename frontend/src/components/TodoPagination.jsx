import React from 'react';

function TodoPagination({ currentPage, hasNext, hasPrevious, onPageChange, totalElements, totalPages, visibleCount }) {
  if (totalPages <= 1) {
    return null;
  }

  const pageNumbers = Array.from({ length: totalPages }, (_, index) => index);

  return (
    <div className="flex flex-col items-center justify-between gap-4 rounded-[28px] border border-white/70 bg-white/75 px-5 py-4 shadow-[0_18px_50px_rgba(79,70,229,0.08)] backdrop-blur-2xl sm:flex-row">
      <p className="text-sm text-slate-500">
        Hiển thị <span className="font-semibold text-slate-900">{visibleCount}</span> trên{' '}
        <span className="font-semibold text-slate-900">{totalElements}</span> công việc
      </p>

      <button
        className="inline-flex items-center justify-center rounded-xl bg-slate-100 px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-200 disabled:cursor-not-allowed disabled:opacity-50"
        disabled={!hasPrevious}
        onClick={() => onPageChange(currentPage - 1)}
        type="button"
      >
        <span className="material-symbols-outlined text-[18px]">chevron_left</span>
      </button>

      <div className="flex flex-wrap justify-center gap-2" aria-label="Pagination pages">
        {pageNumbers.map((pageNumber) => (
          <button
            key={pageNumber}
            className={
              pageNumber === currentPage
                ? 'inline-flex min-w-10 items-center justify-center rounded-xl bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-800'
                : 'inline-flex min-w-10 items-center justify-center rounded-xl bg-slate-100 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-200'
            }
            onClick={() => onPageChange(pageNumber)}
            type="button"
          >
            {pageNumber + 1}
          </button>
        ))}
      </div>

      <button
        className="inline-flex items-center justify-center rounded-xl bg-slate-100 px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-200 disabled:cursor-not-allowed disabled:opacity-50"
        disabled={!hasNext}
        onClick={() => onPageChange(currentPage + 1)}
        type="button"
      >
        <span className="material-symbols-outlined text-[18px]">chevron_right</span>
      </button>
    </div>
  );
}

export default TodoPagination;