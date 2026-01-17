import type { ArticleStatus } from '@ckda-cms/core/model/article'

import {
  createInputSlice,
  type InputSliceShape,
} from '@/model/common/lib/slice-factory'

import { statusValidation } from './validation'

export type StatusSlice = InputSliceShape<'status', ArticleStatus>

export const createStatusSlice = createInputSlice('status', statusValidation)
