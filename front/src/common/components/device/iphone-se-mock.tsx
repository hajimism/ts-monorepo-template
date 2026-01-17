import type { FC, PropsWithChildren } from 'react'

import { cn } from '@/common/lib/cn'

type Props = {
  className?: string
}

// iPhone SE (2nd/3rd gen): 375 x 667px
const SCREEN_WIDTH = 375
const SCREEN_HEIGHT = 667
const BEZEL = 12

export const IPhoneSEMock: FC<PropsWithChildren<Props>> = ({
  children,
  className,
}) => (
  <div
    className={cn('relative rounded-[40px] bg-black p-3 shadow-xl', className)}
    style={{
      height: SCREEN_HEIGHT + BEZEL * 2,
      width: SCREEN_WIDTH + BEZEL * 2,
    }}
  >
    {/* Screen */}
    <div
      className="overflow-y-auto rounded-[28px] bg-white"
      style={{
        height: SCREEN_HEIGHT,
        width: SCREEN_WIDTH,
      }}
    >
      {children}
    </div>
  </div>
)
