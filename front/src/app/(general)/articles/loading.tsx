import { Spinner } from '@/common/components/spinner'

export default function Loading() {
  return (
    <div className="flex h-screen w-full items-center justify-center">
      <Spinner className="size-8" />
    </div>
  )
}
