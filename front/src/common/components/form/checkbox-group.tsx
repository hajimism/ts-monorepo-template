'use client'

import * as CheckboxPrimitive from '@radix-ui/react-checkbox'
import { CheckIcon } from 'lucide-react'
import type * as React from 'react'
import type { FC, PropsWithChildren } from 'react'

import { cn } from '@/common/lib/cn'

import { InputWrapper, type InputWrapperBaseProps } from './input-wrapper'

type CheckboxGroupProps = InputWrapperBaseProps & {
  className?: string
}

export const CheckboxGroup: FC<PropsWithChildren<CheckboxGroupProps>> = ({
  id,
  label,
  description,
  errors,
  className,
  children,
}) => {
  const hasWrapper = label || description || errors

  const groupElement = (
    <div
      className={cn('flex flex-wrap gap-3', className)}
      data-slot="checkbox-group"
    >
      {children}
    </div>
  )

  return hasWrapper ? (
    <InputWrapper
      description={description}
      errors={errors}
      id={id}
      label={label}
    >
      {groupElement}
    </InputWrapper>
  ) : (
    groupElement
  )
}

type CheckboxProps = InputWrapperBaseProps &
  React.ComponentProps<typeof CheckboxPrimitive.Root>

export const Checkbox: FC<CheckboxProps> = ({
  label,
  description,
  errors,
  className,
  id,
  ...props
}) => {
  const hasWrapper = label || description || errors

  const checkboxElement = (
    <CheckboxPrimitive.Root
      className={cn(
        'peer border-input dark:bg-input/30 data-[state=checked]:bg-primary data-[state=checked]:text-primary-foreground dark:data-[state=checked]:bg-primary data-[state=checked]:border-primary focus-visible:border-ring focus-visible:ring-ring/50 aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive size-4 shrink-0 rounded-[4px] border shadow-xs transition-shadow outline-none focus-visible:ring-[3px] disabled:cursor-not-allowed disabled:opacity-50',
        className,
      )}
      data-slot="checkbox"
      id={id}
      {...props}
    >
      <CheckboxPrimitive.Indicator
        className="grid place-content-center text-current transition-none"
        data-slot="checkbox-indicator"
      >
        <CheckIcon className="size-3.5" />
      </CheckboxPrimitive.Indicator>
    </CheckboxPrimitive.Root>
  )

  return hasWrapper ? (
    <InputWrapper
      description={description}
      errors={errors}
      id={id}
      label={label}
    >
      {checkboxElement}
    </InputWrapper>
  ) : (
    checkboxElement
  )
}

type CheckboxItemProps = React.ComponentProps<typeof CheckboxPrimitive.Root>

export const CheckboxItem: FC<CheckboxItemProps> = ({
  className,
  ...props
}) => (
  <CheckboxPrimitive.Root
    className={cn(
      'peer border-input dark:bg-input/30 data-[state=checked]:bg-primary data-[state=checked]:text-primary-foreground dark:data-[state=checked]:bg-primary data-[state=checked]:border-primary focus-visible:border-ring focus-visible:ring-ring/50 aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive size-4 shrink-0 rounded-[4px] border shadow-xs transition-shadow outline-none focus-visible:ring-[3px] disabled:cursor-not-allowed disabled:opacity-50',
      className,
    )}
    data-slot="checkbox-item"
    {...props}
  >
    <CheckboxPrimitive.Indicator
      className="grid place-content-center text-current transition-none"
      data-slot="checkbox-indicator"
    >
      <CheckIcon className="size-3.5" />
    </CheckboxPrimitive.Indicator>
  </CheckboxPrimitive.Root>
)
