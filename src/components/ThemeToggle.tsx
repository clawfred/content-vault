'use client'

import { useSyncExternalStore } from 'react'
import { useTheme } from 'next-themes'
import { Sun, Moon, Monitor } from 'lucide-react'

const emptySubscribe = () => () => {}

const themes = ['system', 'light', 'dark'] as const

const themeIcon = {
  system: Monitor,
  light: Sun,
  dark: Moon,
} as const

const themeLabel = {
  system: 'System',
  light: 'Light',
  dark: 'Dark',
} as const

export function ThemeToggle({ iconOnly = false }: { iconOnly?: boolean }) {
  const { theme, setTheme } = useTheme()
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  )

  if (!mounted) {
    return (
      <button
        className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-zinc-400"
        disabled
      >
        <Monitor size={18} strokeWidth={1.5} />
        {!iconOnly && <span>Theme</span>}
      </button>
    )
  }

  const current = (theme as (typeof themes)[number]) ?? 'system'
  const Icon = themeIcon[current]

  function cycle() {
    const idx = themes.indexOf(current)
    setTheme(themes[(idx + 1) % themes.length])
  }

  return (
    <button
      onClick={cycle}
      className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-zinc-600 transition-colors hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-100"
      title={`Theme: ${themeLabel[current]}`}
    >
      <Icon size={18} strokeWidth={1.5} />
      {!iconOnly && <span>{themeLabel[current]}</span>}
    </button>
  )
}
