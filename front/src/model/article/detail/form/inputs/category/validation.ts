import {
  type ArticleCategory,
  categorySchema,
} from '@ckda-cms/core/model/article'

import {
  type InputValidation,
  validateWithStandardSchema,
  withValidationErrorMessages,
} from '@/model/common/lib/validation'

const categoryWithMessages = withValidationErrorMessages(categorySchema, {
  otherwise: 'カテゴリを選択してください',
})

// フォーム用バリデーション関数
export const categoryValidation = (
  value: ArticleCategory,
): InputValidation => ({
  onChange: validateWithStandardSchema(categoryWithMessages, value),
  onConfirmedSubmit: [],
  onDraftSubmit: [],
})
