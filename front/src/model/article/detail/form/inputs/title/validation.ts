import { type } from 'arktype'

import { articleConstraints, titleSchema } from '@ckda-cms/core/model/article'

import {
  type InputValidation,
  validateWithStandardSchema,
  withValidationErrorMessages,
} from '@/model/common/lib/validation'

const c = articleConstraints.title

// フロント固有: 入力時は必須チェックなし
const titleOnChangeSchema = withValidationErrorMessages(
  type(`string <= ${c.maxLength}`),
  {
    maxLength: `${c.maxLength}文字以内で入力してください`,
    otherwise: 'タイトルが不正です',
  },
)

// 確定submit時は必須チェックも（coreのスキーマにメッセージを追加）
const titleOnSubmitSchema = withValidationErrorMessages(titleSchema, {
  maxLength: `${c.maxLength}文字以内で入力してください`,
  minLength: 'タイトルは必須です',
  otherwise: 'タイトルが不正です',
})

// フォーム用バリデーション関数
export const titleValidation = (value: string): InputValidation => ({
  onChange: validateWithStandardSchema(titleOnChangeSchema, value),
  onConfirmedSubmit: validateWithStandardSchema(titleOnSubmitSchema, value),
  onDraftSubmit: [],
})
