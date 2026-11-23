import React from 'react';

function TodoPagination({ currentPage, hasNext, hasPrevious, onPageChange, totalElements, totalPages, visibleCount }) {
  if (totalPages <= 1) {
    return null;
  }

  const pageNumbers = Array.from({ length: totalPages }, (_, index) => index);

  return (
    <div className="flex flex-col items-center justify-between gap-4 card px-5 py-4 sm:flex-row">
      <p className="text-sm text-muted">
        Hiển thị <span className="font-semibold text-strong">{visibleCount}</span> trên{' '}
        <span className="font-semibold text-strong">{totalElements}</span> công việc
      </p>

      <button
        className="btn-neutral !px-3 !py-2.5"
        disabled={!hasPrevious}
        onClick={() => onPageChange(currentPage - 1)}
        type="button"
      >
        <span className="material-symbols-outlined text-[18px]">chevron_left</span>
      </button>

      <div className="flex flex-wrap justify-center gap-2" aria-label="Các trang">
        {pageNumbers.map((pageNumber) => (
          <button
            key={pageNumber}
            className={
              pageNumber === currentPage
                ? 'btn-primary min-w-10 !px-3 !py-2'
                : 'btn-neutral min-w-10 !px-3 !py-2'
            }
            onClick={() => onPageChange(pageNumber)}
            type="button"
          >
            {pageNumber + 1}
          </button>
        ))}
      </div>

      <button
        className="btn-neutral !px-3 !py-2.5"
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