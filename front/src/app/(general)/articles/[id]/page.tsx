import { notFound } from 'next/navigation'

import { Result } from '@/common/lib/result'

import { ArticleDetail } from '@/model/article/detail'
import { getArticle } from '@/model/article/detail/query'
import { ArticleFormStoreProvider } from '@/model/article/detail/store/provider'

type Props = {
  params: Promise<{
    id: string
  }>
}

export default async function ArticleDetailPage({ params }: Props) {
  const { id } = await params
  const result = await getArticle(id)

  if (Result.isFailure(result)) {
    console.error('[ArticleDetailPage] 記事の取得に失敗:', result.error)
    notFound()
  }

  return (
    <div className="animate-in fade-in duration-300">
      <ArticleFormStoreProvider initialData={result.value}>
        <ArticleDetail />
      </ArticleFormStoreProvider>
    </div>
  )
}
