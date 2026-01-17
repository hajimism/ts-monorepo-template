import type * as React from 'react'

import { cn } from '@/common/lib/cn'

import { InputWrapper, type InputWrapperBaseProps } from './input-wrapper'

type TextareaProps = InputWrapperBaseProps & React.ComponentProps<'textarea'>

function Textarea({
  label,
  description,
  errors,
  className,
  id,
  ...props
}: TextareaProps) {
  const hasError = errors && errors.length > 0

  return (
    <InputWrapper
      description={description}
      errors={errors}
      id={id}
      label={label}
    >
      <textarea
        aria-invalid={hasError}
        className={cn(
          'border-input placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-ring/50 aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive dark:bg-input/30 flex field-sizing-content min-h-16 w-full rounded-md border bg-transparent px-3 py-2 text-base shadow-xs transition-[color,box-shadow] outline-none focus-visible:ring-[3px] disabled:cursor-not-allowed disabled:opacity-50 md:text-sm',
          className,
        )}
        data-slot="textarea"
        id={id}
        {...props}
      />
    </InputWrapper>
  )
}

export { Textarea }
