import { useState } from 'react';

interface UsePaginationProps {
  totalItems: number;
  itemsPerPage?: number;
  initialPage?: number;
}

function usePagination({
  totalItems,
  itemsPerPage = 10,
  initialPage = 1,
}: UsePaginationProps) {
  const [currentPage, setCurrentPage] = useState(initialPage);

  const totalPages = Math.ceil(totalItems / itemsPerPage);

  const startIndex = (currentPage - 1) * itemsPerPage;

  const endIndex = Math.min(
    startIndex + itemsPerPage - 1,
    totalItems - 1
  );

  const itemsOnCurrentPage =
    totalItems === 0
      ? 0
      : endIndex - startIndex + 1;

  const canNextPage = currentPage < totalPages;

  const canPrevPage = currentPage > 1;

  function setPage(pageNumber: number) {
    const validPage = Math.min(
      Math.max(pageNumber, 1),
      totalPages
    );

    setCurrentPage(validPage);
  }

  function nextPage() {
    if (canNextPage) {
      setCurrentPage((prev) => prev + 1);
    }
  }

  function prevPage() {
    if (canPrevPage) {
      setCurrentPage((prev) => prev - 1);
    }
  }

  return {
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
  };
}

export default usePagination;