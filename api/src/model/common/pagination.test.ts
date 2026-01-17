import {
  calculatePaginationMeta,
  DEFAULT_PAGE_SIZE,
  paginateArray,
} from './pagination'
import { describe, expect, it } from 'bun:test'

describe.concurrent('calculatePaginationMeta', () => {
  it('calculates meta for first page', () => {
    const result = calculatePaginationMeta({ page: 1, totalCount: 25 })
    expect(result).toEqual({
      page: 1,
      showFrom: 1,
      showTo: 10,
      totalCount: 25,
      totalPages: 3,
    })
  })

  it('calculates meta for middle page', () => {
    const result = calculatePaginationMeta({ page: 2, totalCount: 25 })
    expect(result).toEqual({
      page: 2,
      showFrom: 11,
      showTo: 20,
      totalCount: 25,
      totalPages: 3,
    })
  })

  it('calculates meta for last page', () => {
    const result = calculatePaginationMeta({ page: 3, totalCount: 25 })
    expect(result).toEqual({
      page: 3,
      showFrom: 21,
      showTo: 25,
      totalCount: 25,
      totalPages: 3,
    })
  })

  it('handles custom pageSize', () => {
    const result = calculatePaginationMeta({
      page: 1,
      pageSize: 5,
      totalCount: 12,
    })
    expect(result).toEqual({
      page: 1,
      showFrom: 1,
      showTo: 5,
      totalCount: 12,
      totalPages: 3,
    })
  })

  it('handles empty result', () => {
    const result = calculatePaginationMeta({ page: 1, totalCount: 0 })
    expect(result).toEqual({
      page: 1,
      showFrom: 0,
      showTo: 0,
      totalCount: 0,
      totalPages: 0,
    })
  })

  it('handles exact page boundary', () => {
    const result = calculatePaginationMeta({ page: 2, totalCount: 20 })
    expect(result).toEqual({
      page: 2,
      showFrom: 11,
      showTo: 20,
      totalCount: 20,
      totalPages: 2,
    })
  })
})

describe.concurrent('paginateArray', () => {
  const items = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]

  it('returns first page with default pageSize', () => {
    const result = paginateArray(items, 1)
    expect(result).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10])
  })

  it('returns second page with default pageSize', () => {
    const result = paginateArray(items, 2)
    expect(result).toEqual([11, 12])
  })

  it('returns correct slice with custom pageSize', () => {
    const result = paginateArray(items, 2, 5)
    expect(result).toEqual([6, 7, 8, 9, 10])
  })

  it('returns empty array for page beyond range', () => {
    const result = paginateArray(items, 10, 5)
    expect(result).toEqual([])
  })

  it('handles empty array', () => {
    const result = paginateArray([], 1)
    expect(result).toEqual([])
  })
})

describe.concurrent('DEFAULT_PAGE_SIZE', () => {
  it('is 10', () => {
    expect(DEFAULT_PAGE_SIZE).toBe(10)
  })
})
