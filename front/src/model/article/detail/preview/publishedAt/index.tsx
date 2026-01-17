'use client'

import { PublishedAtPreviewView } from '@/model/article/preview/publishedAt'

import { useArticleFormStore } from '../../store/hook'

export const PublishedAtPreview = () => {
  const publishedAt = useArticleFormStore((s) => s.publishedAt)
  return <PublishedAtPreviewView value={publishedAt} />
}
