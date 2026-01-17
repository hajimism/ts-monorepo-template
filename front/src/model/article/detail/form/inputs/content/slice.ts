import {
  createInputSlice,
  type InputSliceShape,
} from '@/model/common/lib/slice-factory'

import { contentValidation } from './validation'

export type ContentSlice = InputSliceShape<'content', string>

export const createContentSlice = createInputSlice('content', contentValidation)
