import { SidebarInset, SidebarProvider } from '@/common/components/sidebar'

import { AppSidebar } from './sidebar'

export function GeneralLayout({ children }: { children: React.ReactNode }) {
  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>{children}</SidebarInset>
    </SidebarProvider>
  )
}
