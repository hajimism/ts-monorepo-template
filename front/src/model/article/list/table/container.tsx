import { Result } from '@/common/lib/result'

import { getArticles } from '../query'
import type { ArticleSearchParams } from '../search/params'
import { ArticleTableView } from './view'

type Props = {
  params: ArticleSearchParams
}

export const ArticleTableContainer = async ({ params }: Props) => {
  const result = await getArticles(params)

  if (Result.isFailure(result)) {
    console.error('[ArticleTableContainer] 記事一覧の取得に失敗:', result.error)
    return (
      <div className="text-center py-8 text-muted-foreground">
        記事一覧の取得に失敗しました
      </div>
    )
  }

  const data = result.value
  return (
    <ArticleTableView
      articles={data.items}
      page={data.pagination.page}
      showFrom={data.pagination.showFrom}
      showTo={data.pagination.showTo}
      totalCount={data.pagination.totalCount}
      totalPages={data.pagination.totalPages}
    />
  )
}
