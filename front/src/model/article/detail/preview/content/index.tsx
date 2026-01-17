'use client'

import { ContentPreviewView } from '@/model/article/preview/content'

import { useArticleFormStore } from '../../store/hook'

export const ContentPreview = () => {
  const content = useArticleFormStore((s) => s.content)
  return <ContentPreviewView value={content} />
}
