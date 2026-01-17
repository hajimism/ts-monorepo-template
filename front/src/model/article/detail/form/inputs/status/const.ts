import type { ArticleStatus } from '@ckda-cms/core/model/article'

export const STATUS_OPTIONS: { value: ArticleStatus; label: string }[] = [
  { label: '下書き', value: 'draft' },
  { label: '公開', value: 'published' },
]
