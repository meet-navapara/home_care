import { Link, useSearchParams } from "react-router-dom";

export default function Pagination({
  handlePageChange,
  totalResults,
  listingData,
  totalPages,
  currentPage,
}) {
  console.log("currentPage", Number(currentPage));
  const [searchParams] = useSearchParams();
  const currentPagecheck =
    Number(currentPage) || Number(searchParams.get("Page")) || 1;
  console.log("currentPagecheck", currentPagecheck);
  const maxPagesToShow = 4;
  const getPageNumbers = () => {
    let pages = [];
    let startPage = Math.max(
      1,
      currentPagecheck - Math.floor(maxPagesToShow / 2)
    );
    let endPage = Math.min(totalPages, startPage + maxPagesToShow - 1);
    if (endPage - startPage < maxPagesToShow - 1) {
      startPage = Math.max(1, endPage - maxPagesToShow + 1);
    }

    for (let i = startPage; i <= endPage; i++) {
      pages.push(i);
    }

    return pages;
  };
  return (
    <>
      <div className="d-flex justify-content-between align-items-center my-3">
        {totalPages > 0 && totalPages > 1 && (
          <>
            <div className="text-muted">
              Showing <span className="fw-semibold">{listingData?.length}</span>{" "}
              of <span className="fw-semibold">{totalResults}</span> Results
            </div>
            <ul className="pagination pagination-sm mb-0">
              <li
                className={`page-item ${
                  currentPagecheck === 1 ? "disabled" : ""
                }`}
              >
                <Link
                  to={`?page=${currentPagecheck - 1}`}
                  className="page-link"
                  onClick={(e) => {
                    e.preventDefault();
                    if (currentPagecheck > 1)
                      handlePageChange(currentPagecheck - 1);
                  }}
                >
                  ←
                </Link>
              </li>
              {currentPagecheck > 3 && (
                <>
                  <li className="page-item">
                    <Link
                      to={`?page=1`}
                      className="page-link"
                      onClick={(e) => {
                        e.preventDefault();
                        handlePageChange(1);
                      }}
                    >
                      1
                    </Link>
                  </li>
                  <li className="page-item disabled">
                    <span className="page-link">...</span>
                  </li>
                </>
              )}
              {getPageNumbers().map((pageNumber) => (
                <li
                  key={pageNumber}
                  className={`page-item ${
                    currentPagecheck === pageNumber ? "active" : ""
                  }`}
                >
                  {currentPagecheck === pageNumber ? (
                    <span className="page-link">{pageNumber}</span>
                  ) : (
                    <Link
                      to={`?page=${pageNumber}`}
                      className="page-link"
                      onClick={(e) => {
                        e.preventDefault();
                        handlePageChange(pageNumber);
                      }}
                    >
                      {pageNumber}
                    </Link>
                  )}
                </li>
              ))}
              {currentPagecheck < totalPages - 2 && (
                <>
                  <li className="page-item disabled">
                    <span className="page-link">...</span>
                  </li>
                  <li className="page-item">
                    <Link
                      to={`?page=${totalPages}`}
                      className="page-link"
                      onClick={(e) => {
                        e.preventDefault();
                        handlePageChange(totalPages);
                      }}
                    >
                      {totalPages}
                    </Link>
                  </li>
                </>
              )}
              <li
                className={`page-item ${
                  currentPagecheck === totalPages ? "disabled" : ""
                }`}
              >
                <Link
                  to={`?page=${currentPagecheck + 1}`}
                  className="page-link"
                  onClick={(e) => {
                    e.preventDefault();
                    if (currentPagecheck < totalPages)
                      handlePageChange(currentPagecheck + 1);
                  }}
                >
                  →
                </Link>
              </li>
            </ul>
          </>
        )}
      </div>
    </>
  );
}
