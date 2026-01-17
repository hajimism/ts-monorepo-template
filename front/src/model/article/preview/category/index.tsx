import type { ArticleCategory } from '@ckda-cms/core/model/article'

type Props = {
  value: ArticleCategory
}

export const CategoryPreviewView = ({ value }: Props) => <p>{value}</p>
