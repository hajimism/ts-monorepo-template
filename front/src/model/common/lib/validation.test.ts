import { type } from 'arktype'

import {
  getErrorMessagesFromValidations,
  getValidationErrorMessage,
  validateWithStandardSchema,
} from './validation'
import { describe, expect, test } from 'bun:test'

describe.concurrent('validateWithStandardSchema', () => {
  test('成功時は空配列を返す', () => {
    const schema = type('string >= 1')
    const result = validateWithStandardSchema(schema, 'hello')
    expect(result).toEqual([])
  })

  test('失敗時はValidationError配列を返す', () => {
    const schema = type('string.email')
    const result = validateWithStandardSchema(schema, 'invalid')
    expect(result).toHaveLength(1)
    expect(result[0]).toMatchObject({
      input: 'invalid',
    })
    expect(result[0]?.message).toContain('email')
  })
})

describe.concurrent('getErrorMessagesFromValidations', () => {
  test('エラーメッセージを抽出', () => {
    const errors = [
      { input: '', key: 'a', message: 'エラー1' },
      { input: '', key: 'b', message: 'エラー2' },
    ]
    expect(getErrorMessagesFromValidations(errors)).toEqual([
      'エラー1',
      'エラー2',
    ])
  })

  test('空配列の場合は空配列を返す', () => {
    expect(getErrorMessagesFromValidations([])).toEqual([])
  })
})

describe.concurrent('getValidationErrorMessage', () => {
  const validations = {
    onChange: [{ input: '', key: 'a', message: 'onChange error' }],
    onConfirmedSubmit: [{ input: '', key: 'c', message: 'confirmed error' }],
    onDraftSubmit: [{ input: '', key: 'b', message: 'draft error' }],
  }

  test('onChangeフェーズ', () => {
    const result = getValidationErrorMessage({ phase: 'onChange', validations })
    expect(result).toEqual(['onChange error'])
  })

  test('onDraftSubmitフェーズ（onChange + onDraftSubmit）', () => {
    const result = getValidationErrorMessage({
      phase: 'onDraftSubmit',
      validations,
    })
    expect(result).toEqual(['onChange error', 'draft error'])
  })

  test('onConfirmedSubmitフェーズ（全て）', () => {
    const result = getValidationErrorMessage({
      phase: 'onConfirmedSubmit',
      validations,
    })
    expect(result).toContain('onChange error')
    expect(result).toContain('draft error')
    expect(result).toContain('confirmed error')
  })
})
