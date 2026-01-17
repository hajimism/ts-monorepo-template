'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { memo, Suspense } from 'react'

import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from '@/common/components/sidebar'

type NavItem = {
  id: string
  label: string
  href: string
}

const NAV_ITEMS: NavItem[] = [
  {
    href: '/articles',
    id: 'articles',
    label: '記事',
  },
]

type NavigationItemProps = NavItem

const NavigationItem = memo(({ label, href }: NavigationItemProps) => {
  const pathname = usePathname()
  const isActive = pathname.startsWith(href)

  return (
    <SidebarMenuItem>
      <SidebarMenuButton asChild isActive={isActive}>
        <Link href={href}>
          <span>{label}</span>
        </Link>
      </SidebarMenuButton>
    </SidebarMenuItem>
  )
})

NavigationItem.displayName = 'NavigationItem'

const NavigationItems = memo(() => {
  return (
    <SidebarMenu>
      {NAV_ITEMS.map((item) => (
        <NavigationItem key={item.id} {...item} />
      ))}
    </SidebarMenu>
  )
})

NavigationItems.displayName = 'NavigationItems'

export function AppSidebar() {
  return (
    <Sidebar collapsible="none">
      <SidebarHeader>
        <div className="px-2 py-2">
          <h2 className="text-lg font-semibold">宅配アプリCMS</h2>
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupContent>
            <Suspense>
              <NavigationItems />
            </Suspense>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  )
}
