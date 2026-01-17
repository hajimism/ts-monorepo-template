import { type } from 'arktype'

import { articleConstraints, contentSchema } from '@ckda-cms/core/model/article'

import {
  type InputValidation,
  validateWithStandardSchema,
  withValidationErrorMessages,
} from '@/model/common/lib/validation'

const c = articleConstraints.content

// 入力時: coreのスキーマ（文字数制限のみ）にメッセージを追加
const contentOnChangeSchema = withValidationErrorMessages(contentSchema, {
  maxLength: `${c.maxLength}文字以内で入力してください`,
  otherwise: '本文が不正です',
})

// 確定submit時: 必須チェックを追加
const contentOnConfirmedSubmitSchema = withValidationErrorMessages(
  type(`1 <= string <= ${c.maxLength}`),
  {
    maxLength: `${c.maxLength}文字以内で入力してください`,
    minLength: '本文は必須です',
    otherwise: '本文が不正です',
  },
)

// フォーム用バリデーション関数
export const contentValidation = (value: string): InputValidation => ({
  onChange: validateWithStandardSchema(contentOnChangeSchema, value),
  onConfirmedSubmit: validateWithStandardSchema(
    contentOnConfirmedSubmitSchema,
    value,
  ),
  onDraftSubmit: [],
})
