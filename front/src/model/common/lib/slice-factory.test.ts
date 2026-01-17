import { createStore } from 'zustand'

import { createInputSlice } from './slice-factory'
import type { ValidationPhase } from './validation'
import { describe, expect, test } from 'bun:test'

describe.concurrent('createInputSlice', () => {
  test('バリデーションなし: 値の取得と設定ができる', () => {
    const createNameSlice = createInputSlice<'name', string>('name')

    type Store = ReturnType<ReturnType<typeof createNameSlice>> & {
      validationPhase: ValidationPhase
    }
    const store = createStore<Store>((...args) => ({
      validationPhase: 'onChange',
      ...createNameSlice('initial')(...args),
    }))

    expect(store.getState().name).toBe('initial')
    store.getState().setName('updated')
    expect(store.getState().name).toBe('updated')
  })

  test('バリデーションなし: エラーは常に空、IsValidは常にtrue', () => {
    const createNameSlice = createInputSlice<'name', string>('name')

    type Store = ReturnType<ReturnType<typeof createNameSlice>> & {
      validationPhase: ValidationPhase
    }
    const store = createStore<Store>((...args) => ({
      validationPhase: 'onChange',
      ...createNameSlice('')(...args),
    }))

    expect(store.getState().getNameErrorMessages('onChange')).toEqual([])
    expect(store.getState().getNameErrorMessages('onConfirmedSubmit')).toEqual(
      [],
    )
    expect(store.getState().getNameIsValid('onChange')).toBe(true)
    expect(store.getState().getNameIsValid('onConfirmedSubmit')).toBe(true)
  })

  test('バリデーションあり: エラーメッセージを返す', () => {
    const createAgeSlice = createInputSlice<'age', number>('age', (value) => ({
      onChange: [],
      onConfirmedSubmit:
        value < 0 ? [{ input: value, key: 'age', message: '0以上' }] : [],
      onDraftSubmit: [],
    }))

    type Store = ReturnType<ReturnType<typeof createAgeSlice>> & {
      validationPhase: ValidationPhase
    }
    const store = createStore<Store>((...args) => ({
      validationPhase: 'onChange',
      ...createAgeSlice(-1)(...args),
    }))

    expect(store.getState().getAgeErrorMessages('onChange')).toEqual([])
    expect(store.getState().getAgeErrorMessages('onConfirmedSubmit')).toEqual([
      '0以上',
    ])
    expect(store.getState().getAgeIsValid('onChange')).toBe(true)
    expect(store.getState().getAgeIsValid('onConfirmedSubmit')).toBe(false)

    store.getState().setAge(10)
    expect(store.getState().getAgeIsValid('onConfirmedSubmit')).toBe(true)
  })

  test('kebab-case入力: camelCaseに変換される', () => {
    const createNotifySubscribersSlice = createInputSlice<
      'notify-subscribers',
      boolean
    >('notify-subscribers')

    type Store = ReturnType<ReturnType<typeof createNotifySubscribersSlice>> & {
      validationPhase: ValidationPhase
    }
    const store = createStore<Store>((...args) => ({
      validationPhase: 'onChange',
      ...createNotifySubscribersSlice(false)(...args),
    }))

    // キー名がcamelCaseに変換されている
    expect(store.getState().notifySubscribers).toBe(false)
    store.getState().setNotifySubscribers(true)
    expect(store.getState().notifySubscribers).toBe(true)

    // メソッド名もcamelCase
    expect(
      store.getState().getNotifySubscribersErrorMessages('onChange'),
    ).toEqual([])
    expect(store.getState().getNotifySubscribersIsValid('onChange')).toBe(true)
  })

  test('複数ハイフン: sports-article-id → sportsArticleId', () => {
    const createSlice = createInputSlice<'sports-article-id', string>(
      'sports-article-id',
    )

    type Store = ReturnType<ReturnType<typeof createSlice>> & {
      validationPhase: ValidationPhase
    }
    const store = createStore<Store>((...args) => ({
      validationPhase: 'onChange',
      ...createSlice('123')(...args),
    }))

    expect(store.getState().sportsArticleId).toBe('123')
    store.getState().setSportsArticleId('456')
    expect(store.getState().sportsArticleId).toBe('456')
  })
})
