import { notifySubscribersSchema } from '@ckda-cms/core/model/article'

import {
  type InputValidation,
  validateWithStandardSchema,
} from '@/model/common/lib/validation'

export const notifySubscribersValidation = (
  value: boolean,
): InputValidation => ({
  onChange: validateWithStandardSchema(notifySubscribersSchema, value),
  onConfirmedSubmit: [],
  onDraftSubmit: [],
})
