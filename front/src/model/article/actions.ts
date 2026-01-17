'use server'

import { revalidateTag, updateTag } from 'next/cache'

import { Result } from '@/common/lib/result'

import type { ApiError } from '@ckda-cms/core'
import type { UpdateArticleInput } from '@ckda-cms/core/model/article'

import { apiClient } from '@/model/common/rpc-client'

export const revalidateArticle = async (id: string) => {
  revalidateTag(`article-${id}`, 'max')
  updateTag('articles')
}

export const updateArticle = async (id: string, data: UpdateArticleInput) => {
  const res = await apiClient.articles[':id'].$put({
    json: data,
    param: { id },
  })

  if (!res.ok) {
    const error = (await res.json()) as ApiError
    return Result.fail(error)
  }

  revalidateTag(`article-${id}`, 'max')
  return Result.succeed(undefined)
}

export const revalidateArticles = async () => {
  updateTag('articles')
}
