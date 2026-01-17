import type { ArticleCategory, ArticleStatus } from './constraints'

// ========== レコード型（DB/APIレスポンス用）==========

export type ArticleRecord = {
  id: string
  title: string
  content: string
  status: ArticleStatus
  priority: number
  category: ArticleCategory
  thumbnail: string | null
  publishedAt: string | null
  notifySubscribers: boolean
  createdAt: string
  updatedAt: string
}

// re-export
export type { ArticleCategory, ArticleStatus } from './constraints'
