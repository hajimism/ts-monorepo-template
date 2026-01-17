import {
  createInputSlice,
  type InputSliceShape,
} from '@/model/common/lib/slice-factory'

import { titleValidation } from './validation'

export type TitleSlice = InputSliceShape<'title', string>

export const createTitleSlice = createInputSlice('title', titleValidation)
