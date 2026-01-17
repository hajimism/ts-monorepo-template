import { createStore } from 'zustand'

import type {
  ArticleRecord,
  UpdateArticleInput,
} from '@ckda-cms/core/model/article'

import type { ValidationPhase } from '@/model/common/lib/validation'

import {
  type CategorySlice,
  createCategorySlice,
} from '../form/inputs/category/slice'
import {
  type ContentSlice,
  createContentSlice,
} from '../form/inputs/content/slice'
import {
  createNotifySubscribersSlice,
  type NotifySubscribersSlice,
} from '../form/inputs/notify-subscribers/slice'
import {
  createPrioritySlice,
  type PrioritySlice,
} from '../form/inputs/priority/slice'
import {
  createPublishedAtSlice,
  type PublishedAtSlice,
} from '../form/inputs/published-at/slice'
import {
  createStatusSlice,
  type StatusSlice,
} from '../form/inputs/status/slice'
import {
  createThumbnailSlice,
  type ThumbnailSlice,
} from '../form/inputs/thumbnail/slice'
import { createTitleSlice, type TitleSlice } from '../form/inputs/title/slice'

type MetaSlice = {
  id: string
  createdAt: string
  updatedAt: string
  validationPhase: ValidationPhase
  setValidationPhase: (phase: ValidationPhase) => void
  getFormIsValid: () => boolean
  getFormValues: () => UpdateArticleInput
}

export type ArticleFormStore = TitleSlice &
  ContentSlice &
  StatusSlice &
  PrioritySlice &
  CategorySlice &
  ThumbnailSlice &
  PublishedAtSlice &
  NotifySubscribersSlice &
  MetaSlice

export const createArticleFormStore = (initialData: ArticleRecord) =>
  createStore<ArticleFormStore>((...args) => {
    const [set, get] = args
    return {
      createdAt: initialData.createdAt,
      getFormIsValid: () => {
        const phase = get().validationPhase
        return (
          get().getTitleIsValid(phase) &&
          get().getContentIsValid(phase) &&
          get().getStatusIsValid(phase) &&
          get().getPriorityIsValid(phase) &&
          get().getCategoryIsValid(phase) &&
          get().getThumbnailIsValid(phase) &&
          get().getPublishedAtIsValid(phase) &&
          get().getNotifySubscribersIsValid(phase)
        )
      },
      getFormValues: () => ({
        category: get().category,
        content: get().content,
        notifySubscribers: get().notifySubscribers,
        priority: get().priority,
        publishedAt: get().publishedAt,
        status: get().status,
        thumbnail: get().thumbnail,
        title: get().title,
      }),
      // Meta
      id: initialData.id,
      setValidationPhase: (phase) => set({ validationPhase: phase }),
      updatedAt: initialData.updatedAt,
      validationPhase: 'onChange' as ValidationPhase,

      // Input slices
      ...createTitleSlice(initialData.title)(...args),
      ...createContentSlice(initialData.content)(...args),
      ...createStatusSlice(initialData.status)(...args),
      ...createPrioritySlice(initialData.priority)(...args),
      ...createCategorySlice(initialData.category)(...args),
      ...createThumbnailSlice(initialData.thumbnail)(...args),
      ...createPublishedAtSlice(initialData.publishedAt)(...args),
      ...createNotifySubscribersSlice(initialData.notifySubscribers)(...args),
    }
  })

export type ArticleFormStoreApi = ReturnType<typeof createArticleFormStore>
