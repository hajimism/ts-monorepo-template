import type { ComponentProps, FC, PropsWithChildren } from 'react'

import { cn } from '@/common/lib/cn'

type Props = {
  gap?: 0 | 1 | 2 | 3 | 4 | 5 | 6 | 8 | 10 | 12
  align?: 'start' | 'center' | 'end' | 'stretch' | 'baseline'
  justify?: 'start' | 'center' | 'end' | 'between' | 'around' | 'evenly'
  direction?: 'row' | 'row-reverse' | 'column' | 'column-reverse'
  wrap?: 'nowrap' | 'wrap' | 'wrap-reverse'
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
  baseline: 'items-baseline',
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

const directionMap = {
  column: 'flex-col',
  'column-reverse': 'flex-col-reverse',
  row: 'flex-row',
  'row-reverse': 'flex-row-reverse',
} as const

const wrapMap = {
  nowrap: 'flex-nowrap',
  wrap: 'flex-wrap',
  'wrap-reverse': 'flex-wrap-reverse',
} as const

export const Flex: FC<PropsWithChildren<Props>> = ({
  children,
  gap = 0,
  align,
  justify,
  direction = 'row',
  wrap = 'nowrap',
  className,
  ...props
}) => (
  <div
    className={cn(
      'flex',
      gapMap[gap],
      align && alignMap[align],
      justify && justifyMap[justify],
      directionMap[direction],
      wrapMap[wrap],
      className,
    )}
    {...props}
  >
    {children}
  </div>
)
