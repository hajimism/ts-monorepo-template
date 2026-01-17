import type { FC, ReactNode } from 'react'

import { Stack } from '@/common/components/layout/stack'

type Props = {
  title: ReactNode
  content: ReactNode
  status: ReactNode
  priority: ReactNode
  category: ReactNode
  thumbnail: ReactNode
  publishedAt: ReactNode
  notifySubscribers: ReactNode
}

export const ArticlePreviewTemplate: FC<Props> = ({
  title,
  content,
  status,
  priority,
  category,
  thumbnail,
  publishedAt,
  notifySubscribers,
}) => (
  <Stack gap={4}>
    {title}
    {thumbnail}
    {content}
    {status}
    {priority}
    {category}
    {publishedAt}
    {notifySubscribers}
  </Stack>
)
