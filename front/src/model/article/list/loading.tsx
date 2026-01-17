import { Skeleton } from '@/common/components/skeleton'

export const ArticleListLoading = () => (
  <div className="space-y-6">
    <div className="flex justify-between items-center">
      <Skeleton className="h-8 w-32" />
      <Skeleton className="h-9 w-24" />
    </div>

    <Skeleton className="h-9 w-80" />

    <div className="border rounded-lg">
      <div className="grid grid-cols-5 gap-4 p-3 border-b">
        <Skeleton className="h-4 w-24" />
        <Skeleton className="h-4 w-16" />
        <Skeleton className="h-4 w-16" />
        <Skeleton className="h-4 w-12" />
        <Skeleton className="h-4 w-20" />
      </div>
      {[1, 2, 3, 4, 5].map((i) => (
        <div
          className="grid grid-cols-5 gap-4 p-3 border-b last:border-0"
          key={i}
        >
          <Skeleton className="h-4 w-48" />
          <Skeleton className="h-5 w-12" />
          <Skeleton className="h-5 w-14" />
          <Skeleton className="h-4 w-6" />
          <Skeleton className="h-4 w-24" />
        </div>
      ))}
    </div>
  </div>
)
