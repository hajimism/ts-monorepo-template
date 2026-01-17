import { thumbnailSchema } from '@ckda-cms/core/model/article'

import {
  type InputValidation,
  validateWithStandardSchema,
} from '@/model/common/lib/validation'

export type ThumbnailValue = string | null

// フォーム用バリデーション関数
export const thumbnailValidation = (
  value: ThumbnailValue,
): InputValidation => ({
  onChange: validateWithStandardSchema(thumbnailSchema, value),
  onConfirmedSubmit: [],
  onDraftSubmit: [],
})
