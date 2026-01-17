type Props = {
  value: boolean
}

export const NotifySubscribersPreviewView = ({ value }: Props) => (
  <p>{value ? 'Yes' : 'No'}</p>
)
