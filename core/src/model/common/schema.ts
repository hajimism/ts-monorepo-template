// ========== 共通スキーマ ==========

export type PaginationMeta = {
  page: number
  showFrom: number
  showTo: number
  totalCount: number
  totalPages: number
}

export type PaginatedResponse<T> = {
  items: T[]
  pagination: PaginationMeta
}
