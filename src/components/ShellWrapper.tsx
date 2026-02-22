'use client'

import { useRouter, usePathname } from 'next/navigation'
import { AppShell } from '@/components/shell'
import type { NavigationItem } from '@/components/shell'

const navItems = [
  { label: 'Library', href: '/library' },
  { label: 'Content Intake', href: '/intake' },
  { label: 'Style Profile', href: '/style-profile' },
  { label: 'Settings', href: '/settings' },
]

export function ShellWrapper({ children }: { children: React.ReactNode }) {
  const router = useRouter()
  const pathname = usePathname()

  const navigationItems: NavigationItem[] = navItems.map((item) => ({
    ...item,
    isActive: pathname === item.href || pathname.startsWith(item.href + '/'),
  }))

  return (
    <AppShell
      navigationItems={navigationItems}
      user={{ name: 'Kerem Gurel' }}
      onNavigate={(href) => router.push(href)}
      onLogout={() => {}}
    >
      {children}
    </AppShell>
  )
}
