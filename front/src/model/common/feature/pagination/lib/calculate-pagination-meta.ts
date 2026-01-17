import { DEFAULT_PAGE_SIZE } from '../const'
import type { PaginationMeta } from '../types'

type Options = {
  page: number
  pageSize?: number
  totalCount: number
}

export const calculatePaginationMeta = ({
  page,
  pageSize = DEFAULT_PAGE_SIZE,
  totalCount,
}: Options): PaginationMeta => {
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
