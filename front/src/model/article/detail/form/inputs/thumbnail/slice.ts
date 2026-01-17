import {
  createInputSlice,
  type InputSliceShape,
} from '@/model/common/lib/slice-factory'

import { type ThumbnailValue, thumbnailValidation } from './validation'

export type ThumbnailSlice = InputSliceShape<'thumbnail', ThumbnailValue>

export const createThumbnailSlice = createInputSlice(
  'thumbnail',
  thumbnailValidation,
)
