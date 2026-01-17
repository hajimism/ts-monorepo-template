'use client'

import { IPhoneSEMock } from '@/common/components/device/iphone-se-mock'

import { ArticlePreviewTemplate } from '@/model/article/preview/template'

import { CategoryPreview } from './category'
import { ContentPreview } from './content'
import { NotifySubscribersPreview } from './notifySubscribers'
import { PriorityPreview } from './priority'
import { PublishedAtPreview } from './publishedAt'
import { StatusPreview } from './status'
import { ThumbnailPreview } from './thumbnail'
import { TitlePreview } from './title'

export const ArticleDetailPreview = () => (
  <IPhoneSEMock>
    <ArticlePreviewTemplate
      category={<CategoryPreview />}
      content={<ContentPreview />}
      notifySubscribers={<NotifySubscribersPreview />}
      priority={<PriorityPreview />}
      publishedAt={<PublishedAtPreview />}
      status={<StatusPreview />}
      thumbnail={<ThumbnailPreview />}
      title={<TitlePreview />}
    />
  </IPhoneSEMock>
)
