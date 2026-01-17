import type { StandardSchemaV1 } from '@standard-schema/spec'

import type { ValidationError } from './validation'

const pathSegmentToString = (
  segment: PropertyKey | StandardSchemaV1.PathSegment,
): string =>
  typeof segment === 'object' && 'key' in segment
    ? String(segment.key)
    : String(segment)

/**
 * Standard Schema対応スキーマからValidation配列を生成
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
