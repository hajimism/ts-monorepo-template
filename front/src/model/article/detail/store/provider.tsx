'use client'

import { createContext, type ReactNode, useRef } from 'react'

import type { ArticleRecord } from '@ckda-cms/core/model/article'

import { type ArticleFormStoreApi, createArticleFormStore } from '.'

export const ArticleFormStoreContext =
  createContext<ArticleFormStoreApi | null>(null)

type Props = {
  initialData: ArticleRecord
  children: ReactNode
}

export const ArticleFormStoreProvider = ({ initialData, children }: Props) => {
  const storeRef = useRef<ArticleFormStoreApi>(null)
  if (!storeRef.current) {
    storeRef.current = createArticleFormStore(initialData)
  }
  return (
    <ArticleFormStoreContext value={storeRef.current}>
      {children}
    </ArticleFormStoreContext>
  )
}
