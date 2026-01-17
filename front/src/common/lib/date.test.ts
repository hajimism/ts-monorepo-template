import { formatDate } from './date'
import { describe, expect, it } from 'bun:test'

describe.concurrent('formatDate', () => {
  const date = new Date(2024, 3, 8, 9, 5, 45) // 2024-04-08 09:05:45

  it('formats YYYY-MM-DD', () => {
    expect(formatDate(date, 'YYYY-MM-DD')).toBe('2024-04-08')
  })

  it('formats YYYY/MM/DD', () => {
    expect(formatDate(date, 'YYYY/MM/DD')).toBe('2024/04/08')
  })

  it('formats YYYY/MM/DD HH:mm', () => {
    expect(formatDate(date, 'YYYY/MM/DD HH:mm')).toBe('2024/04/08 09:05')
  })

  it('formats YYYY/MM/DD HH:mm:ss', () => {
    expect(formatDate(date, 'YYYY/MM/DD HH:mm:ss')).toBe('2024/04/08 09:05:45')
  })

  it('formats MM/DD', () => {
    expect(formatDate(date, 'MM/DD')).toBe('04/08')
  })

  it('formats HH:mm', () => {
    expect(formatDate(date, 'HH:mm')).toBe('09:05')
  })

  it('formats HH:mm:ss', () => {
    expect(formatDate(date, 'HH:mm:ss')).toBe('09:05:45')
  })

  it('pads single digits', () => {
    const singleDigit = new Date(2024, 0, 5, 3, 7, 2) // 2024-01-05 03:07:02
    expect(formatDate(singleDigit, 'YYYY/MM/DD HH:mm:ss')).toBe(
      '2024/01/05 03:07:02',
    )
  })
})
