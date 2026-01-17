import { calculatePaginationMeta, paginateArray } from '../common/pagination'
import { articleRepository } from './repository'

export type ListArticlesParams = {
  q?: string
  page?: number
}

export const listArticles = (params: ListArticlesParams = {}) => {
  const { q = '', page = 1 } = params
  const allArticles = articleRepository.findMany()

  const filteredArticles = allArticles.filter(
    (article) =>
      q === '' ||
      article.title.toLowerCase().includes(q.toLowerCase()) ||
      article.content.toLowerCase().includes(q.toLowerCase()),
  )

  return {
    items: paginateArray(filteredArticles, page),
    pagination: calculatePaginationMeta({
      page,
      totalCount: filteredArticles.length,
    }),
  }
}
