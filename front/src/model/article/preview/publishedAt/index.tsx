type Props = {
  value: string | null
}

export const PublishedAtPreviewView = ({ value }: Props) => (
  <p>{value ?? '-'}</p>
)
