'use client'

import * as RadioGroupPrimitive from '@radix-ui/react-radio-group'
import { CircleIcon } from 'lucide-react'
import type * as React from 'react'

import { cn } from '@/common/lib/cn'

import { InputWrapper, type InputWrapperBaseProps } from './input-wrapper'

type RadioGroupProps = InputWrapperBaseProps &
  React.ComponentProps<typeof RadioGroupPrimitive.Root>

function RadioGroup({
  id,
  label,
  description,
  errors,
  className,
  ...props
}: RadioGroupProps) {
  const hasWrapper = label || description || errors

  const radioGroupElement = (
    <RadioGroupPrimitive.Root
      className={cn('flex flex-wrap gap-3', className)}
      data-slot="radio-group"
      {...props}
    />
  )

  return hasWrapper ? (
    <InputWrapper
      description={description}
      errors={errors}
      id={id}
      label={label}
    >
      {radioGroupElement}
    </InputWrapper>
  ) : (
    radioGroupElement
  )
}

function RadioGroupItem({
  className,
  ...props
}: React.ComponentProps<typeof RadioGroupPrimitive.Item>) {
  return (
    <RadioGroupPrimitive.Item
      className={cn(
        'border-input text-primary focus-visible:border-ring focus-visible:ring-ring/50 aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive dark:bg-input/30 aspect-square size-4 shrink-0 rounded-full border shadow-xs transition-[color,box-shadow] outline-none focus-visible:ring-[3px] disabled:cursor-not-allowed disabled:opacity-50',
        className,
      )}
      data-slot="radio-group-item"
      {...props}
    >
      <RadioGroupPrimitive.Indicator
        className="relative flex items-center justify-center"
        data-slot="radio-group-indicator"
      >
        <CircleIcon className="fill-primary absolute top-1/2 left-1/2 size-2 -translate-x-1/2 -translate-y-1/2" />
      </RadioGroupPrimitive.Indicator>
    </RadioGroupPrimitive.Item>
  )
}

export { RadioGroup, RadioGroupItem }
