import { prioritySchema } from '@ckda-cms/core/model/article'

import {
  type InputValidation,
  validateWithStandardSchema,
  withValidationErrorMessages,
} from '@/model/common/lib/validation'

const priorityWithMessages = withValidationErrorMessages(prioritySchema, {
  max: '優先度は10以下です',
  min: '優先度は1以上です',
})

// フォーム用バリデーション関数
export const priorityValidation = (value: number): InputValidation => ({
  onChange: validateWithStandardSchema(priorityWithMessages, value),
  onConfirmedSubmit: [],
  onDraftSubmit: [],
})
