'use client'

import { useArticleSearchParams } from '../hooks/use-article-search-params'
import { articleSearchParamToForm } from '../params'

export const useArticleSearchStoreInitialValue = () => {
  const [params] = useArticleSearchParams()
  return articleSearchParamToForm(params)
}
