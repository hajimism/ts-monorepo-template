'use client'

import { PriorityPreviewView } from '@/model/article/preview/priority'

import { useArticleFormStore } from '../../store/hook'

export const PriorityPreview = () => {
  const priority = useArticleFormStore((s) => s.priority)
  return <PriorityPreviewView value={priority} />
}
