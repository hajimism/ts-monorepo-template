'use client'

import { Input } from '@/common/components/form/input'

import { useTitleInput } from './hook'

export const TitleInput = () => {
  const { value, onChange, errors } = useTitleInput()

  return (
    <Input
      description="タイトルは100文字以内で入力してください。"
      errors={errors}
      id="title"
      label="タイトル"
      onChange={(e) => onChange(e.target.value)}
      type="text"
      value={value}
    />
  )
}
