'use client'

import Image from 'next/image'
import { LogOut } from 'lucide-react'

interface UserMenuProps {
  user?: {
    name: string
    avatarUrl?: string
  }
  collapsed?: boolean
  onLogout?: () => void
}

function getInitials(name: string): string {
  return name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .toUpperCase()
    .slice(0, 2)
}

export function UserMenu({ user, collapsed = false, onLogout }: UserMenuProps) {
  if (!user) return null

  return (
    <div className="px-3 pb-4">
      <div
        className={`flex items-center gap-3 rounded-lg px-3 py-2 ${
          collapsed ? 'justify-center px-2' : ''
        }`}
      >
        {/* Avatar */}
        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-400">
          {user.avatarUrl ? (
            <Image
              src={user.avatarUrl}
              alt={user.name}
              width={32}
              height={32}
              className="h-8 w-8 rounded-full object-cover"
              unoptimized
            />
          ) : (
            <span className="text-xs font-semibold">{getInitials(user.name)}</span>
          )}
        </div>

        {!collapsed && (
          <>
            <div className="flex-1 min-w-0">
              <p className="truncate text-sm font-medium text-zinc-900 dark:text-zinc-100">
                {user.name}
              </p>
            </div>
            <button
              onClick={onLogout}
              className="text-zinc-400 hover:text-zinc-600 dark:text-zinc-500 dark:hover:text-zinc-300 transition-colors"
              title="Log out"
            >
              <LogOut size={16} strokeWidth={1.5} />
            </button>
          </>
        )}
      </div>
    </div>
  )
}
