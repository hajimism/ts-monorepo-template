'use client'

import type { FC } from 'react'

import { Flex } from '@/common/components/layout/flex'
import { Stack } from '@/common/components/layout/stack'

import { ArticleForm } from './form'
import { ArticleDetailPreview } from './preview'

export const ArticleDetail: FC = () => (
  <Flex className="h-screen">
    <Stack align="center" className="flex-1 bg-gray-50 p-8" justify="center">
      <ArticleDetailPreview />
      <p className="text-center text-sm text-gray-500">
        プレビューは実際の見た目とは異なる可能性があります
      </p>
    </Stack>

    <div className="flex-1">
      <ArticleForm />
    </div>
  </Flex>
)
