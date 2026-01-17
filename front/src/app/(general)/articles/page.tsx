import type { SearchParams } from 'nuqs/server'
import { Suspense } from 'react'

import { ArticleList } from '@/model/article/list'
import { ArticleListLoading } from '@/model/article/list/loading'
import { loadArticleSearchParams } from '@/model/article/list/search/params'
import { ArticleSearchStoreProvider } from '@/model/article/list/search/store/provider'

type Props = {
  searchParams: Promise<SearchParams>
}

export default async function ArticlesPage({ searchParams }: Props) {
  const params = await loadArticleSearchParams(searchParams)

  return (
    <Suspense fallback={<ArticleListLoading />}>
      <ArticleSearchStoreProvider>
        <main className="w-full min-h-screen p-6">
          <div className="max-w-5xl mx-auto">
            <ArticleList params={params} />
          </div>
        </main>
      </ArticleSearchStoreProvider>
    </Suspense>
  )
}
