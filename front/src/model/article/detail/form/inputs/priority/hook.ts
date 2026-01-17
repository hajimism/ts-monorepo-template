import { useShallow } from 'zustand/react/shallow'

import { useArticleFormStore } from '../../../store/hook'

export const usePriorityInput = () => {
  const { priority, setPriority, validationPhase, getPriorityErrorMessages } =
    useArticleFormStore(
      useShallow((s) => ({
        getPriorityErrorMessages: s.getPriorityErrorMessages,
        priority: s.priority,
        setPriority: s.setPriority,
        validationPhase: s.validationPhase,
      })),
    )

  const errors = getPriorityErrorMessages(validationPhase)
  const hasError = errors.length > 0

  return {
    errors,
    hasError,
    onChange: setPriority,
    value: priority,
  }
}
