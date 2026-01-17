import { useShallow } from 'zustand/react/shallow'

import { useArticleFormStore } from '../../../store/hook'

export const useNotifySubscribersInput = () => {
  const {
    notifySubscribers,
    setNotifySubscribers,
    validationPhase,
    getNotifySubscribersErrorMessages,
  } = useArticleFormStore(
    useShallow((s) => ({
      getNotifySubscribersErrorMessages: s.getNotifySubscribersErrorMessages,
      notifySubscribers: s.notifySubscribers,
      setNotifySubscribers: s.setNotifySubscribers,
      validationPhase: s.validationPhase,
    })),
  )

  const errors = getNotifySubscribersErrorMessages(validationPhase)
  const hasError = errors.length > 0

  return {
    errors,
    hasError,
    onChange: setNotifySubscribers,
    value: notifySubscribers,
  }
}
