'use client'

import { Input } from '@/common/components/form/input'

import { useFreeWordInput } from './hook'

export const FreeWordInput = () => {
  const { value, onChange } = useFreeWordInput()

  return (
    <Input
      id="free-word"
      label="フリーワード"
      onChange={(e) => onChange(e.target.value)}
      placeholder="タイトル・本文で検索"
      type="text"
      value={value}
    />
  )
}
