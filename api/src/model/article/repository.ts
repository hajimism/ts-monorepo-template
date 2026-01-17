import type {
  ArticleCategory,
  ArticleRecord,
} from '@ckda-cms/core/model/article'

import { createRepository } from '../common/repository'

const categories: ArticleCategory[] = ['news', 'tech', 'life', 'other']

const generateArticles = (): Map<string, ArticleRecord> => {
  const articles = new Map<string, ArticleRecord>()

  for (let i = 1; i <= 50; i++) {
    const id = String(i)
    const status = i % 3 === 0 ? 'draft' : 'published'
    const category = categories[i % 4] ?? 'other'
    const date = new Date(2024, 0, i)

    articles.set(id, {
      id,
      title: `記事タイトル ${i}`,
      content: `これは記事 ${i} の本文です。サンプルコンテンツが入っています。`,
      status,
      priority: (i % 10) + 1,
      category,
      thumbnail:
        i % 2 === 0 ? `https://picsum.photos/400/300?random=${i}` : null,
      publishedAt: status === 'published' ? date.toISOString() : null,
      notifySubscribers: i % 5 === 0,
      createdAt: date.toISOString(),
      updatedAt: date.toISOString(),
    })
  }

  return articles
}

export const articleRepository = createRepository<ArticleRecord>({
  initialData: generateArticles(),
  nextId: 51,
})
