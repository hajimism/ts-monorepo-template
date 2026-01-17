import type { ArticleStatus } from '@ckda-cms/core/model/article'

type Props = {
  value: ArticleStatus
}

export const StatusPreviewView = ({ value }: Props) => <p>{value}</p>
