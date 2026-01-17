// ========== API エラー型 ==========

export const API_ERROR_CODES = [
  'NOT_FOUND',
  'VALIDATION_ERROR',
  'UNAUTHORIZED',
  'FORBIDDEN',
  'CONFLICT',
  'INTERNAL_ERROR',
] as const

export type ApiErrorCode = (typeof API_ERROR_CODES)[number]

export type ApiError = {
  code: ApiErrorCode
  message: string
  details?: unknown
}

export const createApiError = (
  code: ApiErrorCode,
  message: string,
  details?: unknown,
): ApiError => ({ code, message, details })
