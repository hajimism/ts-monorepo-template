'use client'

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/common/components/form/select'

import { STATUS_OPTIONS } from './const'
import { useStatusInput } from './hook'

export const StatusInput = () => {
  const { value, onChange, errors } = useStatusInput()

  return (
    <Select
      errors={errors}
      id="status"
      label="ステータス"
      onValueChange={onChange}
      value={value}
    >
      <SelectTrigger id="status">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        {STATUS_OPTIONS.map((option) => (
          <SelectItem key={option.value} value={option.value}>
            {option.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}
