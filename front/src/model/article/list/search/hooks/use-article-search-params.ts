'use client'

import { useQueryStates } from 'nuqs'

import { articleSearchParams } from '../params'

export const useArticleSearchParams = () => useQueryStates(articleSearchParams)
