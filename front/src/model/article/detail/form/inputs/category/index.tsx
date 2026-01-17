'use client'

import { Label } from '@/common/components/form/label'
import {
  RadioGroup,
  RadioGroupItem,
} from '@/common/components/form/radio-group'

import { CATEGORY_OPTIONS } from './const'
import { useCategoryInput } from './hook'

export const CategoryInput = () => {
  const { value, onChange, errors } = useCategoryInput()

  return (
    <RadioGroup
      errors={errors}
      label="カテゴリ"
      onValueChange={onChange}
      value={value}
    >
      {CATEGORY_OPTIONS.map((option) => (
        <div className="flex items-center space-x-2" key={option.value}>
          <RadioGroupItem
            id={`category-${option.value}`}
            value={option.value}
          />
          <Label className="font-normal" htmlFor={`category-${option.value}`}>
            {option.label}
          </Label>
        </div>
      ))}
    </RadioGroup>
  )
}
