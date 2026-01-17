import { useShallow } from 'zustand/react/shallow'

import type { ArticleCategory } from '@ckda-cms/core/model/article'

import { useArticleFormStore } from '../../../store/hook'

export const useCategoryInput = () => {
  const { category, setCategory, validationPhase, getCategoryErrorMessages } =
    useArticleFormStore(
      useShallow((s) => ({
        category: s.category,
        getCategoryErrorMessages: s.getCategoryErrorMessages,
        setCategory: s.setCategory,
        validationPhase: s.validationPhase,
      })),
    )

  const errors = getCategoryErrorMessages(validationPhase)
  const hasError = errors.length > 0

  return {
    errors,
    hasError,
    onChange: (v: string) => setCategory(v as ArticleCategory),
    value: category,
  }
}
