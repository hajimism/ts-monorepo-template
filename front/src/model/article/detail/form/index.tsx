'use client'

import type { FC } from 'react'

import { CategoryInput } from './inputs/category'
import { ContentInput } from './inputs/content'
import { NotifySubscribersInput } from './inputs/notify-subscribers'
import { PriorityInput } from './inputs/priority'
import { PublishedAtInput } from './inputs/published-at'
import { StatusInput } from './inputs/status'
import { ThumbnailInput } from './inputs/thumbnail'
import { TitleInput } from './inputs/title'
import { ArticleFormWrapper } from './wrapper'

export const ArticleForm: FC = () => (
  <ArticleFormWrapper>
    <TitleInput />
    <ContentInput />
    <StatusInput />
    <CategoryInput />
    <PriorityInput />
    <ThumbnailInput />
    <PublishedAtInput />
    <NotifySubscribersInput />
  </ArticleFormWrapper>
)
