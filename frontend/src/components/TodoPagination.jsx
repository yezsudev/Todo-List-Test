import React from 'react';

function TodoPagination({ currentPage, hasNext, hasPrevious, onPageChange, totalPages }) {
  if (totalPages <= 1) {
    return null;
  }

  const pageNumbers = Array.from({ length: totalPages }, (_, index) => index);

  return (
    <div className="pagination">
      <button
        className="secondary"
        disabled={!hasPrevious}
        onClick={() => onPageChange(currentPage - 1)}
        type="button"
      >
        Previous
      </button>

      <div className="pagination-pages" aria-label="Pagination pages">
        {pageNumbers.map((pageNumber) => (
          <button
            key={pageNumber}
            className={pageNumber === currentPage ? 'pagination-page active' : 'pagination-page'}
            onClick={() => onPageChange(pageNumber)}
            type="button"
          >
            {pageNumber + 1}
          </button>
        ))}
      </div>

      <button
        className="secondary"
        disabled={!hasNext}
        onClick={() => onPageChange(currentPage + 1)}
        type="button"
      >
        Next
      </button>
    </div>
  );
}

export default TodoPagination;