import type { FC, PropsWithChildren, ReactNode } from 'react'

import { Label } from './label'

export type InputWrapperBaseProps = {
  id?: string | undefined
  label?: ReactNode
  description?: ReactNode
  errors?: string[] | undefined
}

export const InputWrapper: FC<PropsWithChildren<InputWrapperBaseProps>> = ({
  id,
  label,
  description,
  errors,
  children,
}) => {
  const hasError = errors && errors.length > 0

  return (
    <div className="space-y-2">
      {label && (
        <Label className="text-base font-bold" htmlFor={id}>
          {label}
        </Label>
      )}
      {description && (
        <p className="text-muted-foreground text-sm">{description}</p>
      )}
      {children}
      {hasError &&
        errors.map((error) => (
          <p className="text-destructive text-sm" key={error}>
            {error}
          </p>
        ))}
    </div>
  )
}
