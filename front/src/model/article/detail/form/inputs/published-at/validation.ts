import { publishedAtSchema } from '@ckda-cms/core/model/article'

import {
  type InputValidation,
  validateWithStandardSchema,
} from '@/model/common/lib/validation'

export const publishedAtValidation = (
  value: string | null,
): InputValidation => ({
  onChange: validateWithStandardSchema(publishedAtSchema, value),
  onConfirmedSubmit: [],
  onDraftSubmit: [],
})
