import { DEFAULT_PAGE_SIZE } from '../const'

export const paginateArray = <T>(
  items: T[],
  page: number,
  pageSize = DEFAULT_PAGE_SIZE,
): T[] => items.slice((page - 1) * pageSize, page * pageSize)
