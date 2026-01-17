'use client'

import { createContext, type ReactNode, useRef } from 'react'

import { type ArticleSearchStoreApi, createArticleSearchStore } from '.'
import { useArticleSearchStoreInitialValue } from './use-initial-value'

export const ArticleSearchStoreContext =
  createContext<ArticleSearchStoreApi | null>(null)

type Props = {
  children: ReactNode
}

const ArticleSearchStoreProviderInner = ({ children }: Props) => {
  const initialValue = useArticleSearchStoreInitialValue()
  const storeRef = useRef<ArticleSearchStoreApi>(null)
  if (!storeRef.current) {
    storeRef.current = createArticleSearchStore(initialValue)
  }
  return (
    <ArticleSearchStoreContext value={storeRef.current}>
      {children}
    </ArticleSearchStoreContext>
  )
}

export const ArticleSearchStoreProvider = ({ children }: Props) => (
  <ArticleSearchStoreProviderInner>{children}</ArticleSearchStoreProviderInner>
)
