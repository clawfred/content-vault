import { Star, Trash2, ExternalLink } from 'lucide-react'
import type { FavoriteCreator, Platform } from '../types'

interface CreatorsTabProps {
  favoriteCreators: FavoriteCreator[]
  onRemoveCreator?: (creatorId: string) => void
}

const platformLabels: Record<Platform, string> = {
  youtube: 'YouTube',
  instagram: 'Instagram',
  tiktok: 'TikTok',
  twitter: 'Twitter',
}

const platformColors: Record<Platform, string> = {
  youtube:
    'bg-red-50 text-red-600 dark:bg-red-950/30 dark:text-red-400',
  instagram:
    'bg-pink-50 text-pink-600 dark:bg-pink-950/30 dark:text-pink-400',
  tiktok:
    'bg-zinc-100 text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400',
  twitter:
    'bg-sky-50 text-sky-600 dark:bg-sky-950/30 dark:text-sky-400',
}

function timeAgo(dateStr: string): string {
  const diff = Date.now() - new Date(dateStr).getTime()
  const hours = Math.floor(diff / 3600000)
  if (hours < 1) return 'just now'
  if (hours < 24) return `${hours}h ago`
  const days = Math.floor(hours / 24)
  if (days < 30) return `${days}d ago`
  const months = Math.floor(days / 30)
  return `${months}mo ago`
}

export function CreatorsTab({
  favoriteCreators,
  onRemoveCreator,
}: CreatorsTabProps) {
  if (favoriteCreators.length === 0) {
    return (
      <div className="py-16 text-center">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-zinc-100 dark:bg-zinc-800">
          <Star size={20} className="text-zinc-400 dark:text-zinc-500" />
        </div>
        <p className="mt-3 text-sm font-medium text-zinc-400 dark:text-zinc-500">
          No favorite creators yet
        </p>
        <p className="mt-1 text-xs text-zinc-300 dark:text-zinc-600">
          Save inspirations from creators to see them here.
        </p>
      </div>
    )
  }

  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {favoriteCreators.map((creator) => (
        <div
          key={creator.id}
          className="group rounded-2xl border border-zinc-200 bg-white p-5 transition-colors hover:border-zinc-300 dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-zinc-700"
        >
          <div className="flex items-start justify-between">
            <div>
              <h3 className="text-sm font-semibold text-zinc-800 dark:text-zinc-200">
                {creator.name}
              </h3>
              <div className="mt-1 flex items-center gap-2">
                <span
                  className={`inline-flex rounded-full px-2 py-0.5 text-[10px] font-medium ${platformColors[creator.platform]}`}
                >
                  {platformLabels[creator.platform]}
                </span>
                <span className="text-xs text-zinc-400 dark:text-zinc-500">
                  {creator.inspirationCount} inspiration
                  {creator.inspirationCount !== 1 ? 's' : ''} saved
                </span>
              </div>
            </div>
            <button
              onClick={() => onRemoveCreator?.(creator.id)}
              className="flex h-7 w-7 items-center justify-center rounded-lg text-zinc-200 opacity-0 transition-all group-hover:opacity-100 hover:bg-red-50 hover:text-red-500 dark:text-zinc-700 dark:hover:bg-red-950/30 dark:hover:text-red-400"
            >
              <Trash2 size={13} />
            </button>
          </div>

          {/* Top patterns */}
          <div className="mt-4">
            <span className="text-[10px] font-semibold uppercase tracking-wider text-zinc-300 dark:text-zinc-600">
              Style Patterns
            </span>
            <ul className="mt-1.5 space-y-1">
              {creator.topPatterns.map((pattern) => (
                <li
                  key={pattern}
                  className="flex items-start gap-2 text-xs text-zinc-500 dark:text-zinc-400"
                >
                  <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-teal-400 dark:bg-teal-600" />
                  {pattern}
                </li>
              ))}
            </ul>
          </div>

          {/* Recent inspiration */}
          <div className="mt-4 flex items-center gap-2 rounded-lg bg-zinc-50 px-3 py-2 dark:bg-zinc-800/50">
            <ExternalLink
              size={11}
              className="shrink-0 text-zinc-400 dark:text-zinc-500"
            />
            <div className="min-w-0 flex-1">
              <p className="truncate text-xs font-medium text-zinc-600 dark:text-zinc-400">
                {creator.recentInspiration.title}
              </p>
              <p className="text-[10px] text-zinc-400 dark:text-zinc-500">
                Saved {timeAgo(creator.recentInspiration.savedAt)}
              </p>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}
