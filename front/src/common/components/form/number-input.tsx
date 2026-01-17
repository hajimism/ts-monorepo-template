'use client'

import { MinusIcon, PlusIcon } from 'lucide-react'
import type { FC } from 'react'

import { cn } from '@/common/lib/cn'

import { Button } from './button'
import { InputWrapper, type InputWrapperBaseProps } from './input-wrapper'

type Props = InputWrapperBaseProps & {
  value: number
  onChange: (value: number) => void
  min?: number
  max?: number
  step?: number
  className?: string
  disabled?: boolean
}

export const NumberInput: FC<Props> = ({
  id,
  label,
  description,
  errors,
  value,
  onChange,
  min,
  max,
  step = 1,
  className,
  disabled,
}) => {
  const hasError = errors && errors.length > 0

  const handleDecrement = () => {
    const newValue = value - step
    if (min === undefined || newValue >= min) {
      onChange(newValue)
    }
  }

  const handleIncrement = () => {
    const newValue = value + step
    if (max === undefined || newValue <= max) {
      onChange(newValue)
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = Number(e.target.value)
    if (Number.isNaN(newValue)) return
    if (min !== undefined && newValue < min) return
    if (max !== undefined && newValue > max) return
    onChange(newValue)
  }

  return (
    <InputWrapper
      description={description}
      errors={errors}
      id={id}
      label={label}
    >
      <div className={cn('flex items-center gap-2', className)}>
        <Button
          className="h-9 w-9 shrink-0"
          disabled={disabled || (min !== undefined && value <= min)}
          onClick={handleDecrement}
          size="icon"
          type="button"
          variant="outline"
        >
          <MinusIcon className="h-4 w-4" />
        </Button>
        <input
          aria-invalid={hasError}
          className={cn(
            'border-input h-9 w-20 rounded-md border bg-transparent px-3 py-1 text-center text-base shadow-xs outline-none md:text-sm',
            'focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px]',
            'aria-invalid:ring-destructive/20 aria-invalid:border-destructive',
            'disabled:cursor-not-allowed disabled:opacity-50',
            '[appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none',
          )}
          disabled={disabled}
          id={id}
          max={max}
          min={min}
          onChange={handleChange}
          step={step}
          type="number"
          value={value}
        />
        <Button
          className="h-9 w-9 shrink-0"
          disabled={disabled || (max !== undefined && value >= max)}
          onClick={handleIncrement}
          size="icon"
          type="button"
          variant="outline"
        >
          <PlusIcon className="h-4 w-4" />
        </Button>
      </div>
    </InputWrapper>
  )
}
