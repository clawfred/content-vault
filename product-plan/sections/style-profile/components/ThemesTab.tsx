import { TrendingUp, Bookmark, Zap } from 'lucide-react'
import type { RecurringThemes } from '../types'

interface ThemesTabProps {
  recurringThemes: RecurringThemes
}

function ThemeBar({
  topic,
  percentage,
  color,
}: {
  topic: string
  percentage: number
  color: string
}) {
  return (
    <div className="flex items-center gap-3">
      <span className="w-28 shrink-0 truncate text-sm text-zinc-600 dark:text-zinc-400 sm:w-36">
        {topic}
      </span>
      <div className="h-2 flex-1 overflow-hidden rounded-full bg-zinc-100 dark:bg-zinc-800">
        <div
          className={`h-full rounded-full ${color}`}
          style={{ width: `${percentage}%` }}
        />
      </div>
      <span className="w-9 text-right text-xs tabular-nums font-medium text-zinc-400 dark:text-zinc-500">
        {percentage}%
      </span>
    </div>
  )
}

export function ThemesTab({ recurringThemes }: ThemesTabProps) {
  const hasData =
    recurringThemes.created.length > 0 ||
    recurringThemes.savedInspirations.length > 0

  if (!hasData) {
    return (
      <div className="py-16 text-center">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-zinc-100 dark:bg-zinc-800">
          <TrendingUp
            size={20}
            className="text-zinc-400 dark:text-zinc-500"
          />
        </div>
        <p className="mt-3 text-sm font-medium text-zinc-400 dark:text-zinc-500">
          No themes detected yet
        </p>
        <p className="mt-1 text-xs text-zinc-300 dark:text-zinc-600">
          Add more content and inspirations to uncover your content patterns.
        </p>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="grid gap-6 md:grid-cols-2">
        {/* What you create */}
        <div className="rounded-2xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900">
          <div className="mb-4 flex items-center gap-2">
            <div className="flex h-6 w-6 items-center justify-center rounded-md bg-emerald-100 dark:bg-emerald-900/40">
              <TrendingUp
                size={12}
                className="text-emerald-600 dark:text-emerald-400"
              />
            </div>
            <h3 className="text-sm font-semibold text-zinc-800 dark:text-zinc-200">
              Topics You Create About
            </h3>
          </div>
          <div className="space-y-3">
            {recurringThemes.created.map((theme) => (
              <ThemeBar
                key={theme.topic}
                topic={theme.topic}
                percentage={theme.percentage}
                color="bg-emerald-500/70 dark:bg-emerald-500/50"
              />
            ))}
          </div>
        </div>

        {/* What you save */}
        <div className="rounded-2xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900">
          <div className="mb-4 flex items-center gap-2">
            <div className="flex h-6 w-6 items-center justify-center rounded-md bg-teal-100 dark:bg-teal-900/40">
              <Bookmark
                size={12}
                className="text-teal-600 dark:text-teal-400"
              />
            </div>
            <h3 className="text-sm font-semibold text-zinc-800 dark:text-zinc-200">
              Topics You Save Inspiration About
            </h3>
          </div>
          <div className="space-y-3">
            {recurringThemes.savedInspirations.map((theme) => (
              <ThemeBar
                key={theme.topic}
                topic={theme.topic}
                percentage={theme.percentage}
                color="bg-teal-500/70 dark:bg-teal-500/50"
              />
            ))}
          </div>
        </div>
      </div>

      {/* Overlap */}
      {recurringThemes.overlap.length > 0 && (
        <div className="rounded-2xl border border-emerald-100 bg-emerald-50/30 p-5 dark:border-emerald-900/30 dark:bg-emerald-950/10">
          <div className="mb-3 flex items-center gap-2">
            <div className="flex h-6 w-6 items-center justify-center rounded-md bg-emerald-100 dark:bg-emerald-900/40">
              <Zap
                size={12}
                className="text-emerald-600 dark:text-emerald-400"
              />
            </div>
            <h3 className="text-sm font-semibold text-emerald-800 dark:text-emerald-300">
              Your Content Edge
            </h3>
          </div>
          <p className="mb-3 text-xs text-emerald-600/70 dark:text-emerald-400/60">
            Topics where your creation and inspiration overlap — your sweet
            spot.
          </p>
          <div className="flex flex-wrap gap-2">
            {recurringThemes.overlap.map((topic) => (
              <span
                key={topic}
                className="rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-sm font-medium text-emerald-700 dark:border-emerald-800/50 dark:bg-emerald-900/30 dark:text-emerald-400"
              >
                {topic}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
