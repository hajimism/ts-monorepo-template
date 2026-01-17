import { useShallow } from 'zustand/react/shallow'

import { useArticleFormStore } from '../../../store/hook'

export const usePublishedAtInput = () => {
  const {
    publishedAt,
    setPublishedAt,
    validationPhase,
    getPublishedAtErrorMessages,
  } = useArticleFormStore(
    useShallow((s) => ({
      getPublishedAtErrorMessages: s.getPublishedAtErrorMessages,
      publishedAt: s.publishedAt,
      setPublishedAt: s.setPublishedAt,
      validationPhase: s.validationPhase,
    })),
  )

  const errors = getPublishedAtErrorMessages(validationPhase)
  const hasError = errors.length > 0

  return {
    errors,
    hasError,
    onChange: setPublishedAt,
    value: publishedAt,
  }
}
