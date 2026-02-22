'use client'

import { Vault } from 'lucide-react'
import { MainNav, BottomTabBar, type NavigationItem } from './MainNav'
import { UserMenu } from './UserMenu'
import { ThemeToggle } from '@/components/ThemeToggle'

interface AppShellProps {
  children: React.ReactNode
  navigationItems: NavigationItem[]
  user?: { name: string; avatarUrl?: string }
  onNavigate?: (href: string) => void
  onLogout?: () => void
}

export default function AppShell({
  children,
  navigationItems,
  user,
  onNavigate,
  onLogout,
}: AppShellProps) {
  return (
    <div className="flex h-screen bg-zinc-50 dark:bg-zinc-950">
      {/* Desktop sidebar */}
      <aside className="hidden md:flex md:w-64 md:flex-col border-r border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900">
        {/* Logo */}
        <div className="flex items-center gap-2.5 px-6 py-5">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-600 dark:bg-emerald-500">
            <Vault className="h-4 w-4 text-white dark:text-zinc-950" strokeWidth={2} />
          </div>
          <span className="text-base font-semibold text-zinc-900 dark:text-zinc-100 tracking-tight">
            ContentVault
          </span>
        </div>

        {/* Navigation */}
        <div className="flex-1 py-2 overflow-y-auto">
          <MainNav items={navigationItems} onNavigate={onNavigate} />
        </div>

        {/* Theme toggle */}
        <div className="px-3 pb-1">
          <ThemeToggle />
        </div>

        {/* User menu */}
        <div className="border-t border-zinc-200 dark:border-zinc-800 pt-2">
          <UserMenu user={user} onLogout={onLogout} />
        </div>
      </aside>

      {/* Mobile top bar */}
      <div className="fixed inset-x-0 top-0 z-40 flex h-14 items-center justify-between px-4 border-b border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900 md:hidden">
        <div className="flex items-center gap-2">
          <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-emerald-600 dark:bg-emerald-500">
            <Vault className="h-3.5 w-3.5 text-white dark:text-zinc-950" strokeWidth={2} />
          </div>
          <span className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
            ContentVault
          </span>
        </div>
        <ThemeToggle iconOnly />
      </div>

      {/* Main content */}
      <main className="flex-1 overflow-y-auto pt-14 pb-16 md:pt-0 md:pb-0">
        {children}
      </main>

      {/* Mobile bottom tab bar */}
      <BottomTabBar items={navigationItems} onNavigate={onNavigate} />
    </div>
  )
}
