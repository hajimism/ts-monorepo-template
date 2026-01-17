import { type ArticleStatus, statusSchema } from '@ckda-cms/core/model/article'

import {
  type InputValidation,
  validateWithStandardSchema,
  withValidationErrorMessages,
} from '@/model/common/lib/validation'

const statusWithMessages = withValidationErrorMessages(statusSchema, {
  otherwise: 'ステータスを選択してください',
})

// フォーム用バリデーション関数
export const statusValidation = (value: ArticleStatus): InputValidation => ({
  onChange: validateWithStandardSchema(statusWithMessages, value),
  onConfirmedSubmit: [],
  onDraftSubmit: [],
})
