import Link from 'next/link'

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/common/components/table'
import { formatDate } from '@/common/lib/date'

import type { ArticleRecord } from '@ckda-cms/core/model/article'

import { PaginationInfo } from '@/model/common/feature/pagination/components/pagination-info'
import type { PaginationMeta } from '@/model/common/feature/pagination/types'

import { ArticleTablePagination } from './pagination'

const StatusBadge = ({ status }: { status: 'draft' | 'published' }) => (
  <span
    className={`px-2 py-1 text-xs rounded ${
      status === 'published'
        ? 'bg-green-100 text-green-800'
        : 'bg-yellow-100 text-yellow-800'
    }`}
  >
    {status === 'published' ? '公開' : '下書き'}
  </span>
)

const CategoryBadge = ({ category }: { category: string }) => (
  <span className="px-2 py-1 text-xs rounded bg-gray-100 text-gray-700">
    {category}
  </span>
)

type Props = {
  articles: ArticleRecord[]
} & PaginationMeta

export const ArticleTableView = ({ articles, ...pagination }: Props) => (
  <div className="space-y-4">
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead className="w-[40%]">タイトル</TableHead>
          <TableHead>ステータス</TableHead>
          <TableHead>カテゴリ</TableHead>
          <TableHead>優先度</TableHead>
          <TableHead>更新日</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {articles.map((article) => (
          <TableRow key={article.id}>
            <TableCell>
              <Link
                className="text-blue-600 hover:underline"
                href={`/articles/${article.id}`}
              >
                {article.title}
              </Link>
            </TableCell>
            <TableCell>
              <StatusBadge status={article.status} />
            </TableCell>
            <TableCell>
              <CategoryBadge category={article.category} />
            </TableCell>
            <TableCell>{article.priority}</TableCell>
            <TableCell>
              {formatDate(new Date(article.updatedAt), 'YYYY/MM/DD')}
            </TableCell>
          </TableRow>
        ))}
        {articles.length === 0 && (
          <TableRow>
            <TableCell
              className="text-center text-muted-foreground py-8"
              colSpan={5}
            >
              記事が見つかりません
            </TableCell>
          </TableRow>
        )}
      </TableBody>
    </Table>

    {pagination.totalPages > 1 && (
      <ArticleTablePagination
        page={pagination.page}
        totalPages={pagination.totalPages}
      />
    )}

    <PaginationInfo
      showFrom={pagination.showFrom}
      showTo={pagination.showTo}
      totalCount={pagination.totalCount}
    />
  </div>
)
