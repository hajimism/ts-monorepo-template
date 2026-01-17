import type { CreateArticleInput } from '@ckda-cms/core/model/article'

import { articleRepository } from './repository'

export const createArticle = (data: CreateArticleInput) =>
  articleRepository.create(data)

export type CreateArticleResponse = ReturnType<typeof createArticle>
