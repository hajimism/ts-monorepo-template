import {
  createInputSlice,
  type InputSliceShape,
} from '@/model/common/lib/slice-factory'

export type PublishedAtSlice = InputSliceShape<'publishedAt', string | null>

export const createPublishedAtSlice = createInputSlice<
  'publishedAt',
  string | null
>('publishedAt')
