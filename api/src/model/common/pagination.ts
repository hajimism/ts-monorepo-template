export const DEFAULT_PAGE_SIZE = 10

export type PaginationMeta = {
  page: number
  showFrom: number
  showTo: number
  totalCount: number
  totalPages: number
}

type CalculateOptions = {
  page: number
  pageSize?: number
  totalCount: number
}

export const calculatePaginationMeta = ({
  page,
  pageSize = DEFAULT_PAGE_SIZE,
  totalCount,
}: CalculateOptions): PaginationMeta => {
  const totalPages = Math.ceil(totalCount / pageSize)
  const showFrom = totalCount === 0 ? 0 : (page - 1) * pageSize + 1
  const showTo = Math.min(page * pageSize, totalCount)

  return {
    page,
    showFrom,
    showTo,
    totalCount,
    totalPages,
  }
}

export const paginateArray = <T>(
  items: T[],
  page: number,
  pageSize = DEFAULT_PAGE_SIZE,
): T[] => items.slice((page - 1) * pageSize, page * pageSize)
