import type { ArticleCategory } from '@ckda-cms/core/model/article'

import {
  createInputSlice,
  type InputSliceShape,
} from '@/model/common/lib/slice-factory'

export type CategorySlice = InputSliceShape<'category', ArticleCategory>

export const createCategorySlice = createInputSlice<
  'category',
  ArticleCategory
>('category')
