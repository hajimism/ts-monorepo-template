import {
  createInputSlice,
  type InputSliceShape,
} from '@/model/common/lib/slice-factory'

import { priorityValidation } from './validation'

export type PrioritySlice = InputSliceShape<'priority', number>

export const createPrioritySlice = createInputSlice(
  'priority',
  priorityValidation,
)
