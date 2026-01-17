'use client'

import { useContext } from 'react'
import { useStore } from 'zustand'

import type { ArticleSearchStore } from '.'
import { ArticleSearchStoreContext } from './provider'

export const useArticleSearchStore = <T>(
  selector: (state: ArticleSearchStore) => T,
): T => {
  const store = useContext(ArticleSearchStoreContext)
  if (!store) {
    throw new Error(
      'useArticleSearchStore must be used within ArticleSearchStoreProvider',
    )
  }
  return useStore(store, selector)
}
