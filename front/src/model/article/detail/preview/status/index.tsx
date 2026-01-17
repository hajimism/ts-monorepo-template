'use client'

import { StatusPreviewView } from '@/model/article/preview/status'

import { useArticleFormStore } from '../../store/hook'

export const StatusPreview = () => {
  const status = useArticleFormStore((s) => s.status)
  return <StatusPreviewView value={status} />
}
