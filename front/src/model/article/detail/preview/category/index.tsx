'use client'

import { CategoryPreviewView } from '@/model/article/preview/category'

import { useArticleFormStore } from '../../store/hook'

export const CategoryPreview = () => {
  const category = useArticleFormStore((s) => s.category)
  return <CategoryPreviewView value={category} />
}
