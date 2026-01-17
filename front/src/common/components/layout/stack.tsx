import type { ComponentProps, FC, PropsWithChildren } from 'react'

import { cn } from '@/common/lib/cn'

type Props = {
  gap?: 0 | 1 | 2 | 3 | 4 | 5 | 6 | 8 | 10 | 12
  align?: 'start' | 'center' | 'end' | 'stretch'
  justify?: 'start' | 'center' | 'end' | 'between' | 'around' | 'evenly'
  className?: string
} & Omit<ComponentProps<'div'>, 'className'>

const gapMap = {
  0: 'gap-0',
  1: 'gap-1',
  2: 'gap-2',
  3: 'gap-3',
  4: 'gap-4',
  5: 'gap-5',
  6: 'gap-6',
  8: 'gap-8',
  10: 'gap-10',
  12: 'gap-12',
} as const

const alignMap = {
  center: 'items-center',
  end: 'items-end',
  start: 'items-start',
  stretch: 'items-stretch',
} as const

const justifyMap = {
  around: 'justify-around',
  between: 'justify-between',
  center: 'justify-center',
  end: 'justify-end',
  evenly: 'justify-evenly',
  start: 'justify-start',
} as const

export const Stack: FC<PropsWithChildren<Props>> = ({
  children,
  gap = 4,
  align,
  justify,
  className,
  ...props
}) => (
  <div
    className={cn(
      'flex flex-col',
      gapMap[gap],
      align && alignMap[align],
      justify && justifyMap[justify],
      className,
    )}
    {...props}
  >
    {children}
  </div>
)
