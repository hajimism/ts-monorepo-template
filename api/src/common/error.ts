import { HTTPException } from 'hono/http-exception'

import {
  type ApiError,
  type ApiErrorCode,
  createApiError,
} from '@ckda-cms/core'

import { getModuleLogger } from '../logger'

const logger = getModuleLogger('error')

// HTTP ステータスからエラーコードへのマッピング
const statusToCode = (status: number): ApiErrorCode => {
  switch (status) {
    case 400:
      return 'VALIDATION_ERROR'
    case 401:
      return 'UNAUTHORIZED'
    case 403:
      return 'FORBIDDEN'
    case 404:
      return 'NOT_FOUND'
    case 409:
      return 'CONFLICT'
    default:
      return 'INTERNAL_ERROR'
  }
}

// グローバルエラーハンドラー
export const handleError = (
  err: Error,
): { error: ApiError; status: number } => {
  if (err instanceof HTTPException) {
    logger.warn`HTTP ${err.status}: ${err.message}`
    return {
      error: createApiError(statusToCode(err.status), err.message),
      status: err.status,
    }
  }

  // 予期しないエラー
  logger.error`Unexpected error: ${err.message}`
  logger.debug`Stack trace: ${err.stack}`
  return {
    error: createApiError('INTERNAL_ERROR', 'Internal server error'),
    status: 500,
  }
}

// 便利なエラー生成関数
export const notFoundError = (message = 'Not found') =>
  createApiError('NOT_FOUND', message)

export const validationError = (message: string, details?: unknown) =>
  createApiError('VALIDATION_ERROR', message, details)
