'use client'

import { ThumbnailPreviewView } from '@/model/article/preview/thumbnail'

import { useArticleFormStore } from '../../store/hook'

export const ThumbnailPreview = () => {
  const thumbnail = useArticleFormStore((s) => s.thumbnail)
  return <ThumbnailPreviewView value={thumbnail} />
}
