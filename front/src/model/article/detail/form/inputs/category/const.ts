import type { ArticleCategory } from '@ckda-cms/core/model/article'

export const CATEGORY_OPTIONS: { value: ArticleCategory; label: string }[] = [
  { label: 'ニュース', value: 'news' },
  { label: 'テクノロジー', value: 'tech' },
  { label: 'ライフスタイル', value: 'life' },
  { label: 'その他', value: 'other' },
]
