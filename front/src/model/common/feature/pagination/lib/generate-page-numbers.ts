export type PageItem = number | 'ellipsis-start' | 'ellipsis-end'

export const generatePageNumbers = (
  page: number,
  totalPages: number,
  showPages = 5,
): PageItem[] => {
  const pages: PageItem[] = []

  if (totalPages <= showPages) {
    for (let i = 1; i <= totalPages; i++) pages.push(i)
  } else {
    pages.push(1)
    if (page > 3) pages.push('ellipsis-start')
    for (
      let i = Math.max(2, page - 1);
      i <= Math.min(totalPages - 1, page + 1);
      i++
    ) {
      pages.push(i)
    }
    if (page < totalPages - 2) pages.push('ellipsis-end')
    pages.push(totalPages)
  }

  return pages
}
