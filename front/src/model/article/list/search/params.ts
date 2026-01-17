import { createLoader, parseAsInteger, parseAsString } from 'nuqs/server'

import type { ArticleSearchFormValue } from './store'

export const articleSearchParams = {
  page: parseAsInteger.withDefault(1),
  q: parseAsString.withDefault(''),
}

export const loadArticleSearchParams = createLoader(articleSearchParams)

export type ArticleSearchParams = Awaited<
  ReturnType<typeof loadArticleSearchParams>
>

export const articleSearchParamToForm = (
  params: ArticleSearchParams,
): ArticleSearchFormValue => ({
  freeWord: params.q,
})
