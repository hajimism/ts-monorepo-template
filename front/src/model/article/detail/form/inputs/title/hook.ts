import { useShallow } from 'zustand/react/shallow'

import { useArticleFormStore } from '../../../store/hook'

export const useTitleInput = () => {
  const { title, setTitle, validationPhase, getTitleErrorMessages } =
    useArticleFormStore(
      useShallow((s) => ({
        getTitleErrorMessages: s.getTitleErrorMessages,
        setTitle: s.setTitle,
        title: s.title,
        validationPhase: s.validationPhase,
      })),
    )

  const errors = getTitleErrorMessages(validationPhase)
  const hasError = errors.length > 0

  return {
    errors,
    hasError,
    onChange: setTitle,
    value: title,
  }
}
