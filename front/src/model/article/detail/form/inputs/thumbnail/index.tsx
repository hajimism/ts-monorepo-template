'use client'

import { FileInput } from '@/common/components/form/file-input'

import { useThumbnailInput } from './hook'

export const ThumbnailInput = () => {
  const { onChange, errors } = useThumbnailInput()

  return (
    <FileInput
      accept="image/*"
      description="画像ファイルを選択してください"
      errors={errors}
      id="thumbnail"
      label="サムネイル"
      onChange={onChange}
    />
  )
}
