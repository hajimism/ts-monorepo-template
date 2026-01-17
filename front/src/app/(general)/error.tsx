'use client'

import { useEffect } from 'react'

import { Button } from '@/common/components/form/button'

type Props = {
  error: Error & { digest?: string }
  reset: () => void
}

export default function ErrorPage({ error, reset }: Props) {
  useEffect(() => {
    console.error('Page error:', error)
  }, [error])

  return (
    <div className="flex min-h-[50vh] flex-col items-center justify-center gap-4">
      <h2 className="text-xl font-semibold">エラーが発生しました</h2>
      <p className="text-muted-foreground">
        {error.message || '予期しないエラーが発生しました'}
      </p>
      <Button onClick={reset}>再試行</Button>
    </div>
  )
}
