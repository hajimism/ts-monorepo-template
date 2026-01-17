'use client'

import { NumberInput } from '@/common/components/form/number-input'

import { usePriorityInput } from './hook'

export const PriorityInput = () => {
  const { value, onChange, errors } = usePriorityInput()

  return (
    <NumberInput
      errors={errors}
      id="priority"
      label="優先度"
      max={10}
      min={1}
      onChange={onChange}
      step={1}
      value={value}
    />
  )
}
