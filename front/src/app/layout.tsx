import type { Metadata } from 'next'
import { NuqsAdapter } from 'nuqs/adapters/next/app'

import { Toaster } from '@/common/components/sonner'

import './globals.css'

export const metadata: Metadata = {
  description: 'Full-stack TypeScript monorepo with Hono and Next.js',
  title: 'Monorepo Sample',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ja">
      <body>
        <NuqsAdapter>{children}</NuqsAdapter>
        <Toaster />
      </body>
    </html>
  )
}
