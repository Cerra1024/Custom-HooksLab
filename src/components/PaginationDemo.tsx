import usePagination from '../hooks/usePagination';

function PaginationDemo() {
  const items = Array.from({ length: 123 }, (_, index) => `Item ${index + 1}`);

  const {
    currentPage,
    totalPages,
    startIndex,
    endIndex,
    itemsOnCurrentPage,
    setPage,
    nextPage,
    prevPage,
    canNextPage,
    canPrevPage,
  } = usePagination({
    totalItems: items.length,
    itemsPerPage: 10,
    initialPage: 1,
  });

  const currentItems = items.slice(startIndex, endIndex + 1);

  return (
    <section>
      <h2>Pagination Demo</h2>

      <p>Total Items: {items.length}</p>

      <ul>
        {currentItems.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>

      <button onClick={prevPage} disabled={!canPrevPage}>
        Previous
      </button>

      <span>
        Page {currentPage} of {totalPages}
      </span>

      <button onClick={nextPage} disabled={!canNextPage}>
        Next
      </button>

      <p>
        Showing items {startIndex + 1} - {endIndex + 1}  
        {' '}
        (Total on this page: {itemsOnCurrentPage})
      </p>

      <div>
        {Array.from({ length: totalPages }, (_, index) => {
          const pageNumber = index + 1;

          return (
            <button
              key={pageNumber}
              onClick={() => setPage(pageNumber)}
              disabled={pageNumber === currentPage}
            >
              {pageNumber}
            </button>
          );
        })}
      </div>
    </section>
  );
}

export default PaginationDemo;