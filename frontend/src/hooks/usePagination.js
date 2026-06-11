import { useState, useCallback, useMemo } from 'react'

export function usePagination({ total = 0, initialPage = 1, pageSize = 12 } = {}) {
  const [currentPage, setCurrentPage] = useState(initialPage)

  const totalPages = useMemo(() => Math.ceil(total / pageSize), [total, pageSize])

  const goToPage = useCallback((page) => {
    const validPage = Math.max(1, Math.min(page, totalPages))
    setCurrentPage(validPage)
  }, [totalPages])

  const goToNext = useCallback(() => {
    goToPage(currentPage + 1)
  }, [currentPage, goToPage])

  const goToPrev = useCallback(() => {
    goToPage(currentPage - 1)
  }, [currentPage, goToPage])

  const goToFirst = useCallback(() => setCurrentPage(1), [])
  const goToLast = useCallback(() => setCurrentPage(totalPages), [totalPages])

  const pageNumbers = useMemo(() => {
    const delta = 2
    const range = []
    const rangeWithDots = []

    for (let i = Math.max(2, currentPage - delta); i <= Math.min(totalPages - 1, currentPage + delta); i++) {
      range.push(i)
    }

    if (currentPage - delta > 2) range.unshift('...')
    if (currentPage + delta < totalPages - 1) range.push('...')

    range.unshift(1)
    if (totalPages > 1) range.push(totalPages)

    return range
  }, [currentPage, totalPages])

  const hasNext = currentPage < totalPages
  const hasPrev = currentPage > 1

  return {
    currentPage,
    totalPages,
    pageNumbers,
    hasNext,
    hasPrev,
    goToPage,
    goToNext,
    goToPrev,
    goToFirst,
    goToLast,
    pageSize,
    offset: (currentPage - 1) * pageSize,
  }
}

export default usePagination
