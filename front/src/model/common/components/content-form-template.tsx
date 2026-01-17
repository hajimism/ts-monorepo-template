import type { FC, PropsWithChildren, ReactNode } from 'react'

import { Flex } from '@/common/components/layout/flex'
import { Stack } from '@/common/components/layout/stack'

type Props = {
  header: ReactNode
  footer: ReactNode
}

export const ContentFormTemplate: FC<PropsWithChildren<Props>> = ({
  children,
  header,
  footer,
}) => {
  return (
    <Flex
      className="h-[calc(100vh-60px)] border-gray-4 border-l"
      direction="column"
    >
      <div className="grow overflow-y-scroll scroll-smooth">
        {header}
        <Stack className="relative px-6 py-8" gap={8}>
          {children}
        </Stack>
      </div>
      {footer}
    </Flex>
  )
}
