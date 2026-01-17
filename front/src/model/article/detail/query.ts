import { cacheTag } from 'next/cache'

import { Result } from '@/common/lib/result'

import type { ApiError } from '@ckda-cms/core'

import { apiClient } from '@/model/common/rpc-client'

export const getArticle = async (id: string) => {
  'use cache'
  cacheTag(`article-${id}`)
  const res = await apiClient.articles[':id'].$get({ param: { id } })

  if (!res.ok) {
    const error = (await res.json()) as ApiError
    return Result.fail(error)
  }

  return Result.succeed(await res.json())
}
