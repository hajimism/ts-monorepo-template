import type { StateCreator } from 'zustand'

import {
  capitalize,
  type KebabToCamelCase,
  kebabToCamelCase,
} from '@/common/lib/string'

import {
  getValidationErrorMessage,
  type InputValidation,
  type ValidationPhase,
} from './validation'

// ========== 型ユーティリティ ==========

type InputSliceShape<K extends string, T> = {
  [key in KebabToCamelCase<K>]: T
} & {
  [key in `set${Capitalize<KebabToCamelCase<K>>}`]: (value: T) => void
} & {
  [key in `get${Capitalize<KebabToCamelCase<K>>}ErrorMessages`]: (
    phase: ValidationPhase,
  ) => string[]
} & {
  [key in `get${Capitalize<KebabToCamelCase<K>>}IsValid`]: (
    phase: ValidationPhase,
  ) => boolean
}

type SliceState<K extends string, T> = InputSliceShape<K, T> & {
  validationPhase: ValidationPhase
}

// ========== ファクトリ関数 ==========

/**
 * 入力フィールド用のZustand sliceを生成
 *
 * キー名はkebab-caseで入力可能。自動的にcamelCaseに変換される。
 *
 * @example
 * // kebab-case入力 → camelCase出力
 * const createNotifySubscribersSlice = createInputSlice('notify-subscribers', validation)
 * // → { notifySubscribers, setNotifySubscribers, getNotifySubscribersErrorMessages, ... }
 *
 * // 単語1つの場合はそのまま
 * const createTitleSlice = createInputSlice('title', titleValidation)
 * // → { title, setTitle, getTitleErrorMessages, getTitleIsValid }
 *
 * // バリデーションなし（enumなど）
 * const createCategorySlice = createInputSlice('category')
 * // → { category, setCategory, getCategoryErrorMessages: () => [], getCategoryIsValid: () => true }
 */
export const createInputSlice = <K extends string, T>(
  key: K,
  validation?: (value: T) => InputValidation,
): ((
  initialValue: T,
) => StateCreator<SliceState<K, T>, [], [], InputSliceShape<K, T>>) => {
  const camelKey = kebabToCamelCase(key) as KebabToCamelCase<K>
  const capitalizedKey = capitalize(camelKey) as Capitalize<KebabToCamelCase<K>>

  return (initialValue: T) => (set, get) => {
    const getErrorMessages = (phase: ValidationPhase): string[] =>
      validation
        ? getValidationErrorMessage({
            phase,
            validations: validation(
              (get() as Record<KebabToCamelCase<K>, T>)[camelKey],
            ),
          })
        : []

    return {
      [camelKey]: initialValue,
      [`set${capitalizedKey}`]: (value: T) =>
        set({ [camelKey]: value } as object),
      [`get${capitalizedKey}ErrorMessages`]: getErrorMessages,
      [`get${capitalizedKey}IsValid`]: (phase: ValidationPhase) =>
        getErrorMessages(phase).length === 0,
    } as InputSliceShape<K, T>
  }
}

// ========== 型エクスポート ==========

export type { InputSliceShape }
