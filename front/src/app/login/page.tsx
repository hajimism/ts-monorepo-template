import { Button } from '@/common/components/form/button'
import { Input } from '@/common/components/form/input'
import { Stack } from '@/common/components/layout/stack'

export default function LoginPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50 px-4 py-12 dark:bg-gray-900">
      <div className="w-full max-w-md">
        <Stack gap={6}>
          <div className="text-center">
            <h1 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-gray-100">
              ログイン
            </h1>
            <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
              宅配アプリCMSへようこそ
            </p>
          </div>

          <form className="rounded-lg border bg-white p-8 shadow-sm dark:border-gray-800 dark:bg-gray-950">
            <Stack gap={4}>
              <Input
                autoComplete="email"
                id="email"
                label="メールアドレス"
                placeholder="your@email.com"
                type="email"
              />

              <Input
                autoComplete="current-password"
                id="password"
                label="パスワード"
                placeholder="••••••••"
                type="password"
              />

              <Button className="w-full" type="submit">
                ログイン
              </Button>
            </Stack>
          </form>
        </Stack>
      </div>
    </div>
  )
}
