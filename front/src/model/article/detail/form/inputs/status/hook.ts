import { useShallow } from 'zustand/react/shallow'

import type { ArticleStatus } from '@ckda-cms/core/model/article'

import { useArticleFormStore } from '../../../store/hook'

export const useStatusInput = () => {
  const { status, setStatus, validationPhase, getStatusErrorMessages } =
    useArticleFormStore(
      useShallow((s) => ({
        getStatusErrorMessages: s.getStatusErrorMessages,
        setStatus: s.setStatus,
        status: s.status,
        validationPhase: s.validationPhase,
      })),
    )

  const errors = getStatusErrorMessages(validationPhase)
  const hasError = errors.length > 0

  return {
    errors,
    hasError,
    onChange: (v: string) => setStatus(v as ArticleStatus),
    value: status,
  }
}
