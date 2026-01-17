import { useShallow } from 'zustand/react/shallow'

import { useArticleFormStore } from '../../../store/hook'

export const useContentInput = () => {
  const { content, setContent, validationPhase, getContentErrorMessages } =
    useArticleFormStore(
      useShallow((s) => ({
        content: s.content,
        getContentErrorMessages: s.getContentErrorMessages,
        setContent: s.setContent,
        validationPhase: s.validationPhase,
      })),
    )

  const errors = getContentErrorMessages(validationPhase)
  const hasError = errors.length > 0

  return {
    errors,
    hasError,
    onChange: setContent,
    value: content,
  }
}
