import { articleRepository } from './repository'

export const getArticle = (id: string) => articleRepository.findUnique(id)

export type GetArticleResponse = NonNullable<ReturnType<typeof getArticle>>
