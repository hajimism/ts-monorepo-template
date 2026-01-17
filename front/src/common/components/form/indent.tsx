import type { ComponentProps, FC, PropsWithChildren } from 'react'

export const Indent: FC<PropsWithChildren<ComponentProps<'div'>>> = ({
  children,
  ...props
}) => (
  <div className="pl-4 border-l border-gray-300" {...props}>
    {children}
  </div>
)
