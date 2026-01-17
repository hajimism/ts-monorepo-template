'use client'

import { useContext } from 'react'
import { useStore } from 'zustand'

import type { ArticleFormStore } from '.'
import { ArticleFormStoreContext } from './provider'

export const useArticleFormStore = <T>(
  selector: (state: ArticleFormStore) => T,
): T => {
  const store = useContext(ArticleFormStoreContext)
  if (!store)
    throw new Error(
      'useArticleFormStore must be used within ArticleFormStoreProvider',
    )
  return useStore(store, selector)
}
