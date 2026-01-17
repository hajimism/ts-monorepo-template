import Link from 'next/link'
import { Suspense } from 'react'

import { Button } from '@/common/components/form/button'

import { ArticleSearchForm } from './search'
import type { ArticleSearchParams } from './search/params'
import { ArticleTableContainer } from './table/container'
import { ArticleTableLoading } from './table/loading'

type Props = {
  params: ArticleSearchParams
}

export const ArticleList = ({ params }: Props) => (
  <div className="space-y-6">
    <div className="flex justify-between items-center">
      <h1 className="text-2xl font-bold">記事一覧</h1>
      <Link href="/articles/new">
        <Button>新規作成</Button>
      </Link>
    </div>

    <ArticleSearchForm />
    <Suspense fallback={<ArticleTableLoading />}>
      <ArticleTableContainer params={params} />
    </Suspense>
  </div>
)
