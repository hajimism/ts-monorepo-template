'use client'

import { UploadIcon, XIcon } from 'lucide-react'
import type { FC } from 'react'
import { useRef } from 'react'

import { cn } from '@/common/lib/cn'

import { Button } from './button'
import { InputWrapper, type InputWrapperBaseProps } from './input-wrapper'

type Props = InputWrapperBaseProps & {
  value?: File | null
  onChange: (file: File | null) => void
  accept?: string
  className?: string
  disabled?: boolean
}

export const FileInput: FC<Props> = ({
  id,
  label,
  description,
  errors,
  value,
  onChange,
  accept,
  className,
  disabled,
}) => {
  const inputRef = useRef<HTMLInputElement>(null)

  const handleClick = () => {
    inputRef.current?.click()
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] ?? null
    onChange(file)
  }

  const handleClear = () => {
    onChange(null)
    if (inputRef.current) {
      inputRef.current.value = ''
    }
  }

  return (
    <InputWrapper
      description={description}
      errors={errors}
      id={id}
      label={label}
    >
      <input
        accept={accept}
        className="hidden"
        disabled={disabled}
        id={id}
        onChange={handleChange}
        ref={inputRef}
        type="file"
      />
      {value ? (
        <div
          className={cn(
            'border-input flex items-center justify-between gap-2 rounded-md border px-3 py-2',
            className,
          )}
        >
          <span className="truncate text-sm">{value.name}</span>
          <Button
            className="h-6 w-6 shrink-0"
            disabled={disabled}
            onClick={handleClear}
            size="icon"
            type="button"
            variant="ghost"
          >
            <XIcon className="h-4 w-4" />
          </Button>
        </div>
      ) : (
        <Button
          className={cn('w-full justify-start gap-2', className)}
          disabled={disabled}
          onClick={handleClick}
          type="button"
          variant="outline"
        >
          <UploadIcon className="h-4 w-4" />
          ファイルを選択
        </Button>
      )}
    </InputWrapper>
  )
}
