import type { StandardSchemaV1 } from '@standard-schema/spec'
import type { Type } from 'arktype'
import { match } from 'ts-pattern'

// ========== ArkType スキーマユーティリティ ==========

type ValidationErrorMessages = {
  [code: string]: string
  otherwise?: string
}

const DEFAULT_ERROR_MESSAGE = '不正な値です'

/**
 * ArkTypeスキーマにエラーメッセージを設定
 *
 * @example
 * const schema = withValidationErrorMessages(titleSchema, {
 *   minLength: 'タイトルは必須です',
 *   maxLength: '100文字以内で入力してください',
 * })
 */
export const withValidationErrorMessages = <T extends Type>(
  schema: T,
  messages: ValidationErrorMessages = {},
): T =>
  schema.configure({
    problem: (ctx) =>
      messages[ctx.code] ?? messages.otherwise ?? DEFAULT_ERROR_MESSAGE,
  }) as T

// ========== バリデーション型 ==========

// バリデーションエラー型（エラー時のみ生成されるため isOk は不要）
export type ValidationError<T = unknown> = {
  key: string
  input: T
  message: string
}

const pathSegmentToString = (
  segment: PropertyKey | StandardSchemaV1.PathSegment,
): string =>
  typeof segment === 'object' && 'key' in segment
    ? String(segment.key)
    : String(segment)

/**
 * Standard Schema対応スキーマからValidationError配列を生成
 *
 * スキーマには事前に.configure()でエラーメッセージを設定しておくこと
 *
 * @param schema Standard Schema対応スキーマ（ArkType, Zod, Valibot等）
 * @param value バリデーション対象の値
 */
export const validateWithStandardSchema = <T>(
  schema: StandardSchemaV1<unknown, T>,
  value: unknown,
): ValidationError<T>[] => {
  const result = schema['~standard'].validate(value)

  // 同期結果の場合
  if ('issues' in result) {
    if (result.issues) {
      return result.issues.map((issue) => ({
        input: value as T,
        key: issue.path?.map(pathSegmentToString).join('.') ?? 'root',
        message: issue.message,
      }))
    }
    return []
  }

  // Promise（非同期）の場合は空配列を返す（同期バリデーション想定）
  return []
}

export type ValidationPhase = 'onChange' | 'onDraftSubmit' | 'onConfirmedSubmit'

export type InputValidation = {
  onChange?: ValidationError[]
  onDraftSubmit?: ValidationError[]
  onConfirmedSubmit?: ValidationError[]
}

type Props = {
  phase: ValidationPhase
  validations: InputValidation
}

export const getErrorMessagesFromValidations = (
  errors: ValidationError[],
): string[] => errors.map((e) => e.message)

export const getValidationErrorMessage = ({
  phase,
  validations = {
    onChange: [],
    onConfirmedSubmit: [],
    onDraftSubmit: [],
  },
}: Props) => {
  const validationsOnPhase = match(phase)
    .with('onChange', () => validations.onChange ?? [])
    .with('onDraftSubmit', () => [
      ...(validations.onChange ?? []),
      ...(validations.onDraftSubmit ?? []),
    ])
    .with('onConfirmedSubmit', () => [
      ...(validations.onChange ?? []),
      ...(validations.onDraftSubmit ?? []),
      ...(validations.onConfirmedSubmit ?? []),
    ])
    .exhaustive()

  return getErrorMessagesFromValidations(validationsOnPhase)
}
