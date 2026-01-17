'use client'

import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from '@/common/components/pagination'

import { generatePageNumbers } from '../lib/generate-page-numbers'

type Props = {
  page: number
  totalPages: number
  onPageChange: (page: number) => void
}

export const PaginationNav = ({ page, totalPages, onPageChange }: Props) => {
  const pages = generatePageNumbers(page, totalPages)

  return (
    <Pagination>
      <PaginationContent>
        <PaginationItem>
          <PaginationPrevious
            aria-disabled={page === 1}
            className={
              page === 1 ? 'pointer-events-none opacity-50' : 'cursor-pointer'
            }
            onClick={() => onPageChange(Math.max(1, page - 1))}
          />
        </PaginationItem>

        {pages.map((p) =>
          typeof p === 'string' ? (
            <PaginationItem key={p}>
              <PaginationEllipsis />
            </PaginationItem>
          ) : (
            <PaginationItem key={p}>
              <PaginationLink
                className="cursor-pointer"
                isActive={page === p}
                onClick={() => onPageChange(p)}
              >
                {p}
              </PaginationLink>
            </PaginationItem>
          ),
        )}

        <PaginationItem>
          <PaginationNext
            aria-disabled={page === totalPages}
            className={
              page === totalPages
                ? 'pointer-events-none opacity-50'
                : 'cursor-pointer'
            }
            onClick={() => onPageChange(Math.min(totalPages, page + 1))}
          />
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  )
}
