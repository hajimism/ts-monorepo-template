type Props = {
  totalCount: number
  showFrom: number
  showTo: number
}

export const PaginationInfo = ({ totalCount, showFrom, showTo }: Props) => (
  <p className="text-sm text-muted-foreground text-center">
    {totalCount} 件中 {showFrom}〜{showTo} 件を表示
  </p>
)
