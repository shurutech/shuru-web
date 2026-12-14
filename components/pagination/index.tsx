"use client";
import styles from "./index.module.css";

type Props = {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  maxVisiblePages: number;
};

const Pagination = ({
  currentPage = 1,
  totalPages,
  onPageChange,
  maxVisiblePages = 5,
}: Props) => {
  // Generate page numbers to display
  const getVisiblePages = () => {
    const pages = [];
    const half = Math.floor(maxVisiblePages / 2);

    let start = Math.max(1, currentPage - half);
    let end = Math.min(totalPages, currentPage + half);

    // Adjust if we're near the beginning or end
    if (end - start + 1 < maxVisiblePages) {
      if (start === 1) {
        end = Math.min(totalPages, start + maxVisiblePages - 1);
      } else {
        start = Math.max(1, end - maxVisiblePages + 1);
      }
    }

    for (let i = start; i <= end; i++) {
      pages.push(i);
    }

    return pages;
  };

  const visiblePages = getVisiblePages();
  const showFirstPage = visiblePages[0] > 1;
  const showLastPage = visiblePages[visiblePages.length - 1] < totalPages;
  const showFirstEllipsis = visiblePages[0] > 2;
  const showLastEllipsis =
    visiblePages[visiblePages.length - 1] < totalPages - 1;

  return (
    <nav className={styles.pagination} aria-label="Pagination">
      <div className={styles.paginationInner}>
        {/* Previous Button */}
        <button
          className={`${styles.pageButton} ${styles.prevNext}`}
          onClick={() => onPageChange(currentPage - 1)}
          disabled={currentPage === 1}
          aria-label="Go to previous page"
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
          >
            <polyline points="15,18 9,12 15,6"></polyline>
          </svg>
          Previous
        </button>

        <div className={styles.pageNumbers}>
          {/* First Page */}
          {showFirstPage && (
            <>
              <button
                className={`${styles.pageButton} ${styles.pageNumber}`}
                onClick={() => onPageChange(1)}
              >
                1
              </button>
              {showFirstEllipsis && (
                <span className={styles.ellipsis}>...</span>
              )}
            </>
          )}

          {/* Visible Page Numbers */}
          {visiblePages.map((page) => (
            <button
              key={page}
              className={`${styles.pageButton} ${styles.pageNumber} ${
                page === currentPage ? styles.active : ""
              }`}
              onClick={() => onPageChange(page)}
              aria-current={page === currentPage ? "page" : undefined}
            >
              {page}
            </button>
          ))}

          {/* Last Page */}
          {showLastPage && (
            <>
              {showLastEllipsis && <span className={styles.ellipsis}>...</span>}
              <button
                className={`${styles.pageButton} ${styles.pageNumber}`}
                onClick={() => onPageChange(totalPages)}
              >
                {totalPages}
              </button>
            </>
          )}
        </div>

        {/* Next Button */}
        <button
          className={`${styles.pageButton} ${styles.prevNext}`}
          onClick={() => onPageChange(currentPage + 1)}
          disabled={currentPage === totalPages}
          aria-label="Go to next page"
        >
          Next
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
          >
            <polyline points="9,18 15,12 9,6"></polyline>
          </svg>
        </button>
      </div>
    </nav>
  );
};

export default Pagination;
