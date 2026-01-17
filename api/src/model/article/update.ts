import type { UpdateArticleInput } from '@ckda-cms/core/model/article'

import { articleRepository } from './repository'

export const updateArticle = (id: string, data: UpdateArticleInput) => {
  // Remove undefined values from data to satisfy exactOptionalPropertyTypes
  const cleanedData = Object.fromEntries(
    Object.entries(data).filter(([, v]) => v !== undefined),
  )
  return articleRepository.update(id, cleanedData)
}

export type UpdateArticleResponse = NonNullable<
  ReturnType<typeof updateArticle>
>
