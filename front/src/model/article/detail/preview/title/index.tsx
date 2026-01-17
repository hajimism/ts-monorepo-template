'use client'

import { TitlePreviewView } from '@/model/article/preview/title'

import { useArticleFormStore } from '../../store/hook'

export const TitlePreview = () => {
  const title = useArticleFormStore((s) => s.title)
  return <TitlePreviewView value={title} />
}
