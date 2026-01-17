import { useShallow } from 'zustand/react/shallow'

import { useArticleSearchStore } from '../../store/hook'

export const useFreeWordInput = () => {
  const { freeWord, setFreeWord } = useArticleSearchStore(
    useShallow((s) => ({
      freeWord: s.freeWord,
      setFreeWord: s.setFreeWord,
    })),
  )

  return {
    onChange: setFreeWord,
    value: freeWord,
  }
}
