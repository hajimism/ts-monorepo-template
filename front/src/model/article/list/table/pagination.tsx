'use client'

import { useRouter } from 'next/navigation'
import { useQueryStates } from 'nuqs'

import { PaginationNav } from '@/model/common/feature/pagination/components/pagination-nav'

import { articleSearchParams } from '../search/params'

type Props = {
  page: number
  totalPages: number
}

export const ArticleTablePagination = ({ page, totalPages }: Props) => {
  const router = useRouter()
  const [, setParams] = useQueryStates(articleSearchParams)

  const handlePageChange = async (newPage: number) => {
    await setParams({ page: newPage })
    router.refresh()
  }

  return (
    <PaginationNav
      onPageChange={handlePageChange}
      page={page}
      totalPages={totalPages}
    />
  )
}
