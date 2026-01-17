'use client'

import { Textarea } from '@/common/components/form/textarea'

import { useContentInput } from './hook'

export const ContentInput = () => {
  const { value, onChange, errors } = useContentInput()

  return (
    <Textarea
      errors={errors}
      id="content"
      label="本文"
      onChange={(e) => onChange(e.target.value)}
      rows={10}
      value={value}
    />
  )
}
