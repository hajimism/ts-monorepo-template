import type { FC } from 'react'

type Props = {
  value: string | null
}

export const ThumbnailPreviewView: FC<Props> = ({ value }) =>
  value ? (
    // biome-ignore lint: blob URLを扱うためimgを使用
    <img
      alt="サムネイル"
      className="h-auto w-full rounded-md object-cover"
      src={value}
    />
  ) : (
    <div className="flex h-32 w-full items-center justify-center rounded-md bg-muted text-muted-foreground">
      サムネイルなし
    </div>
  )
