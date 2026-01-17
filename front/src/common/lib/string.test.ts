import { capitalize, kebabToCamelCase } from './string'
import { describe, expect, test } from 'bun:test'

describe.concurrent('kebabToCamelCase', () => {
  test('単一単語はそのまま', () => {
    expect(kebabToCamelCase('title')).toBe('title')
  })

  test('2単語のkebab-case', () => {
    expect(kebabToCamelCase('notify-subscribers')).toBe('notifySubscribers')
  })

  test('3単語以上のkebab-case', () => {
    expect(kebabToCamelCase('sports-article-id')).toBe('sportsArticleId')
    expect(kebabToCamelCase('a-b-c-d')).toBe('aBCD')
  })

  test('空文字列', () => {
    expect(kebabToCamelCase('')).toBe('')
  })
})

describe.concurrent('capitalize', () => {
  test('先頭を大文字化', () => {
    expect(capitalize('title')).toBe('Title')
    expect(capitalize('notifySubscribers')).toBe('NotifySubscribers')
  })

  test('既に大文字の場合はそのまま', () => {
    expect(capitalize('Title')).toBe('Title')
  })

  test('空文字列', () => {
    expect(capitalize('')).toBe('')
  })
})
