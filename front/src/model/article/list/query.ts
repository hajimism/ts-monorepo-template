'use cache'

import { cacheTag } from 'next/cache'

import { Result } from '@/common/lib/result'

import type { ApiError } from '@ckda-cms/core'

import { apiClient } from '@/model/common/rpc-client'

type ListArticlesParams = {
  q?: string
  page?: number
}

export const getArticles = async (params: ListArticlesParams = {}) => {
  cacheTag('articles')
  const res = await apiClient.articles.$get({
    query: {
      page: String(params.page ?? 1),
      q: params.q ?? '',
    },
  })

  if (!res.ok) {
    const error = (await res.json()) as unknown as ApiError
    return Result.fail(error)
  }

  return Result.succeed(await res.json())
}
