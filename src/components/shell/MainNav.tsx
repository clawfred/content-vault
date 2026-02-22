'use client'

import { Library, PlusCircle, Sparkles, Settings, type LucideIcon } from 'lucide-react'

const iconMap: Record<string, LucideIcon> = {
  Library,
  'Content Intake': PlusCircle,
  'Style Profile': Sparkles,
  Settings,
}

export interface NavigationItem {
  label: string
  href: string
  isActive?: boolean
}

interface MainNavProps {
  items: NavigationItem[]
  collapsed?: boolean
  onNavigate?: (href: string) => void
}

export function MainNav({ items, collapsed = false, onNavigate }: MainNavProps) {
  return (
    <nav className="flex flex-col gap-1 px-3">
      {items.map((item) => {
        const Icon = iconMap[item.label] || Library
        return (
          <button
            key={item.href}
            onClick={() => onNavigate?.(item.href)}
            className={`flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
              item.isActive
                ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-400'
                : 'text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-100'
            } ${collapsed ? 'justify-center px-2' : ''}`}
            title={collapsed ? item.label : undefined}
          >
            <Icon
              className={`shrink-0 ${
                item.isActive
                  ? 'text-emerald-600 dark:text-emerald-400'
                  : 'text-zinc-400 dark:text-zinc-500'
              }`}
              size={20}
              strokeWidth={1.5}
            />
            {!collapsed && <span>{item.label}</span>}
          </button>
        )
      })}
    </nav>
  )
}

interface BottomTabBarProps {
  items: NavigationItem[]
  onNavigate?: (href: string) => void
}

export function BottomTabBar({ items, onNavigate }: BottomTabBarProps) {
  return (
    <nav className="fixed inset-x-0 bottom-0 z-40 flex items-stretch border-t border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900 md:hidden">
      {items.map((item) => {
        const Icon = iconMap[item.label] || Library
        return (
          <button
            key={item.href}
            onClick={() => onNavigate?.(item.href)}
            className={`flex flex-1 flex-col items-center justify-center gap-0.5 py-2 transition-colors ${
              item.isActive
                ? 'text-emerald-600 dark:text-emerald-400'
                : 'text-zinc-400 dark:text-zinc-500'
            }`}
          >
            <Icon size={20} strokeWidth={item.isActive ? 2 : 1.5} />
            <span className="text-[10px] font-medium">{item.label}</span>
          </button>
        )
      })}
    </nav>
  )
}
