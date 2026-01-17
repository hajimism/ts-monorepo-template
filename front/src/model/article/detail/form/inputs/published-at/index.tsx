'use client'

import { CalendarIcon } from 'lucide-react'

import { Button } from '@/common/components/form/button'
import { Calendar } from '@/common/components/form/calendar'
import { InputWrapper } from '@/common/components/form/input-wrapper'
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/common/components/form/popover'
import { cn } from '@/common/lib/cn'
import { formatDate } from '@/common/lib/date'

import { usePublishedAtInput } from './hook'

export const PublishedAtInput = () => {
  const { value, onChange, errors } = usePublishedAtInput()

  const date = value ? new Date(value) : undefined

  const handleSelect = (selected: Date | undefined) => {
    onChange(selected ? selected.toISOString() : null)
  }

  return (
    <InputWrapper errors={errors} label="公開日">
      <Popover>
        <PopoverTrigger asChild>
          <Button
            className={cn(
              'w-full justify-start text-left font-normal',
              !date && 'text-muted-foreground',
            )}
            variant="outline"
          >
            <CalendarIcon className="mr-2 h-4 w-4" />
            {date ? formatDate(date, 'YYYY年M月D日') : '日付を選択'}
          </Button>
        </PopoverTrigger>
        <PopoverContent align="start" className="w-auto p-0">
          <Calendar mode="single" onSelect={handleSelect} selected={date} />
        </PopoverContent>
      </Popover>
    </InputWrapper>
  )
}
