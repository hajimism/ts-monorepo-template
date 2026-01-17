import { createStore } from 'zustand'

import {
  createFreeWordSlice,
  type FreeWordSlice,
} from '../inputs/free-word/slice'

export type ArticleSearchFormValue = {
  freeWord: string
}

type MetaSlice = {
  getSearchFormValue: () => ArticleSearchFormValue
}

export type ArticleSearchStore = FreeWordSlice & MetaSlice

export const createArticleSearchStore = (
  initialValue: ArticleSearchFormValue,
) =>
  createStore<ArticleSearchStore>((...args) => {
    const [, get] = args
    return {
      ...createFreeWordSlice(initialValue.freeWord)(...args),
      getSearchFormValue: () => ({
        freeWord: get().freeWord,
      }),
    }
  })

export type ArticleSearchStoreApi = ReturnType<typeof createArticleSearchStore>

export const articleSearchFormToParams = (value: ArticleSearchFormValue) => ({
  q: value.freeWord || null,
})
