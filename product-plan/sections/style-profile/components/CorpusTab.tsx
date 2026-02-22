import { useState, useEffect, useCallback, useRef } from 'react'
import {
  Search,
  Upload,
  Eye,
  Trash2,
  Pin,
  CheckCircle2,
  X,
  ChevronUp,
  ChevronDown,
  Video,
  Film,
  MessageCircle,
  FileText,
} from 'lucide-react'
import type { CorpusItem, CorpusStyleNotes, ContentFormat, Platform } from '../types'

interface CorpusTabProps {
  corpusItems: CorpusItem[]
  onDeleteCorpusItem?: (itemId: string) => void
  onEditStyleNotes?: (itemId: string, notes: CorpusStyleNotes) => void
  onUploadContent?: (file: File) => void
}

type SourceFilter = 'all' | 'auto' | 'manual'
type FormatFilter = ContentFormat | 'all'

const formatLabels: Record<ContentFormat, string> = {
  'short-form': 'Short-form',
  'long-form': 'Long-form',
  tweet: 'Tweet',
  article: 'Article',
}

const formatIcons: Record<ContentFormat, typeof Video> = {
  'short-form': Video,
  'long-form': Film,
  tweet: MessageCircle,
  article: FileText,
}

const platformLabels: Record<Platform, string> = {
  youtube: 'YouTube',
  instagram: 'Instagram',
  tiktok: 'TikTok',
  twitter: 'Twitter',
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

export function CorpusTab({
  corpusItems,
  onDeleteCorpusItem,
  onEditStyleNotes,
  onUploadContent,
}: CorpusTabProps) {
  const [search, setSearch] = useState('')
  const [sourceFilter, setSourceFilter] = useState<SourceFilter>('all')
  const [formatFilter, setFormatFilter] = useState<FormatFilter>('all')
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const panelRef = useRef<HTMLDivElement>(null)

  const filtered = corpusItems.filter((item) => {
    if (search && !item.title.toLowerCase().includes(search.toLowerCase()))
      return false
    if (sourceFilter !== 'all' && item.sourceType !== sourceFilter) return false
    if (formatFilter !== 'all' && item.format !== formatFilter) return false
    return true
  })

  const selectedItem = selectedId
    ? corpusItems.find((i) => i.id === selectedId)
    : null

  // Keyboard navigation
  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (!selectedId) return
      if (e.key === 'Escape') {
        setSelectedId(null)
        return
      }
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        e.preventDefault()
        const idx = filtered.findIndex((i) => i.id === selectedId)
        if (idx === -1) return
        const next =
          e.key === 'ArrowDown'
            ? Math.min(idx + 1, filtered.length - 1)
            : Math.max(idx - 1, 0)
        setSelectedId(filtered[next].id)
      }
    },
    [selectedId, filtered]
  )

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [handleKeyDown])

  return (
    <div className="relative flex min-h-0">
      {/* ── Table side ── */}
      <div
        className={`min-w-0 flex-1 transition-all duration-300 ${
          selectedItem ? 'md:pr-[380px]' : ''
        }`}
      >
        {/* Filters */}
        <div className="mb-4 flex flex-wrap items-center gap-2">
          <div className="relative flex-1 min-w-[200px]">
            <Search
              size={14}
              className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400 dark:text-zinc-500"
            />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search corpus..."
              className="w-full rounded-xl border border-zinc-200 bg-zinc-50 py-2.5 pl-9 pr-3 text-sm text-zinc-700 placeholder-zinc-400 outline-none transition-all focus:border-emerald-400 focus:bg-white focus:ring-2 focus:ring-emerald-500/10 dark:border-zinc-700 dark:bg-zinc-800/50 dark:text-zinc-300 dark:placeholder-zinc-500 dark:focus:border-emerald-600 dark:focus:bg-zinc-900"
            />
          </div>

          <select
            value={sourceFilter}
            onChange={(e) => setSourceFilter(e.target.value as SourceFilter)}
            className="rounded-xl border border-zinc-200 bg-zinc-50 px-3 py-2.5 text-xs font-medium text-zinc-600 outline-none transition-all focus:border-emerald-400 dark:border-zinc-700 dark:bg-zinc-800/50 dark:text-zinc-400"
          >
            <option value="all">All sources</option>
            <option value="auto">Auto-captured</option>
            <option value="manual">Manual uploads</option>
          </select>

          <select
            value={formatFilter}
            onChange={(e) => setFormatFilter(e.target.value as FormatFilter)}
            className="rounded-xl border border-zinc-200 bg-zinc-50 px-3 py-2.5 text-xs font-medium text-zinc-600 outline-none transition-all focus:border-emerald-400 dark:border-zinc-700 dark:bg-zinc-800/50 dark:text-zinc-400"
          >
            <option value="all">All formats</option>
            <option value="short-form">Short-form</option>
            <option value="long-form">Long-form</option>
            <option value="tweet">Tweets</option>
            <option value="article">Articles</option>
          </select>

          <button
            onClick={() => {
              const input = document.createElement('input')
              input.type = 'file'
              input.onchange = (e) => {
                const file = (e.target as HTMLInputElement).files?.[0]
                if (file) onUploadContent?.(file)
              }
              input.click()
            }}
            className="inline-flex items-center gap-1.5 rounded-xl border border-dashed border-zinc-300 bg-white px-3 py-2.5 text-xs font-medium text-zinc-500 transition-all hover:border-emerald-400 hover:text-emerald-600 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-400 dark:hover:border-emerald-600 dark:hover:text-emerald-400"
          >
            <Upload size={12} />
            Upload
          </button>
        </div>

        {/* Results count */}
        <p className="mb-3 text-xs text-zinc-400 dark:text-zinc-500">
          {filtered.length} item{filtered.length !== 1 ? 's' : ''}
        </p>

        {/* ── Desktop table ── */}
        <div className="hidden md:block">
          <div className="overflow-hidden rounded-xl border border-zinc-200 dark:border-zinc-800">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-zinc-100 bg-zinc-50/80 dark:border-zinc-800 dark:bg-zinc-900/80">
                  <th className="px-4 py-2.5 text-[11px] font-semibold uppercase tracking-wider text-zinc-400 dark:text-zinc-500">
                    Title
                  </th>
                  <th className="px-3 py-2.5 text-[11px] font-semibold uppercase tracking-wider text-zinc-400 dark:text-zinc-500">
                    Date
                  </th>
                  <th className="px-3 py-2.5 text-[11px] font-semibold uppercase tracking-wider text-zinc-400 dark:text-zinc-500">
                    Source
                  </th>
                  <th className="px-3 py-2.5 text-[11px] font-semibold uppercase tracking-wider text-zinc-400 dark:text-zinc-500">
                    Type
                  </th>
                  <th className="px-3 py-2.5 text-[11px] font-semibold uppercase tracking-wider text-zinc-400 dark:text-zinc-500">
                    Length
                  </th>
                  <th className="w-20 px-3 py-2.5" />
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800">
                {filtered.map((item) => {
                  const FormatIcon = formatIcons[item.format]
                  return (
                    <tr
                      key={item.id}
                      className={`cursor-pointer transition-colors ${
                        selectedId === item.id
                          ? 'bg-emerald-50/50 dark:bg-emerald-950/10'
                          : 'hover:bg-zinc-50 dark:hover:bg-zinc-800/30'
                      }`}
                      onClick={() =>
                        setSelectedId(
                          selectedId === item.id ? null : item.id
                        )
                      }
                    >
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          <FormatIcon
                            size={13}
                            className="shrink-0 text-zinc-400 dark:text-zinc-500"
                          />
                          <span className="truncate font-medium text-zinc-700 dark:text-zinc-300">
                            {item.title}
                          </span>
                        </div>
                      </td>
                      <td className="px-3 py-3 text-xs text-zinc-400 dark:text-zinc-500">
                        {timeAgo(item.publishedAt)}
                      </td>
                      <td className="px-3 py-3 text-xs text-zinc-500 dark:text-zinc-400">
                        {platformLabels[item.platform]}
                      </td>
                      <td className="px-3 py-3">
                        <span
                          className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-medium ${
                            item.sourceType === 'manual'
                              ? 'bg-amber-50 text-amber-600 dark:bg-amber-950/30 dark:text-amber-400'
                              : 'bg-zinc-100 text-zinc-500 dark:bg-zinc-800 dark:text-zinc-400'
                          }`}
                        >
                          {item.sourceType === 'manual' ? (
                            <Pin size={9} />
                          ) : (
                            <CheckCircle2 size={9} />
                          )}
                          {item.sourceType === 'manual' ? 'Manual' : 'Auto'}
                        </span>
                      </td>
                      <td className="px-3 py-3 text-xs tabular-nums text-zinc-400 dark:text-zinc-500">
                        {item.duration ?? '—'}
                      </td>
                      <td className="px-3 py-3">
                        <div className="flex items-center justify-end gap-1">
                          <button
                            onClick={(e) => {
                              e.stopPropagation()
                              setSelectedId(
                                selectedId === item.id ? null : item.id
                              )
                            }}
                            className={`flex h-7 w-7 items-center justify-center rounded-lg transition-colors ${
                              selectedId === item.id
                                ? 'bg-emerald-100 text-emerald-600 dark:bg-emerald-900/40 dark:text-emerald-400'
                                : 'text-zinc-300 hover:bg-zinc-100 hover:text-zinc-500 dark:text-zinc-600 dark:hover:bg-zinc-800 dark:hover:text-zinc-400'
                            }`}
                          >
                            <Eye size={13} />
                          </button>
                          <button
                            onClick={(e) => {
                              e.stopPropagation()
                              onDeleteCorpusItem?.(item.id)
                            }}
                            className="flex h-7 w-7 items-center justify-center rounded-lg text-zinc-300 transition-colors hover:bg-red-50 hover:text-red-500 dark:text-zinc-600 dark:hover:bg-red-950/30 dark:hover:text-red-400"
                          >
                            <Trash2 size={13} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* ── Mobile cards ── */}
        <div className="space-y-2 md:hidden">
          {filtered.map((item) => {
            const FormatIcon = formatIcons[item.format]
            return (
              <button
                key={item.id}
                onClick={() =>
                  setSelectedId(selectedId === item.id ? null : item.id)
                }
                className={`flex w-full items-center gap-3 rounded-xl border px-4 py-3 text-left transition-colors ${
                  selectedId === item.id
                    ? 'border-emerald-200 bg-emerald-50/50 dark:border-emerald-800/50 dark:bg-emerald-950/10'
                    : 'border-zinc-200 bg-white hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-900 dark:hover:bg-zinc-800/50'
                }`}
              >
                <FormatIcon
                  size={14}
                  className="shrink-0 text-zinc-400 dark:text-zinc-500"
                />
                <div className="flex-1 min-w-0">
                  <p className="truncate text-sm font-medium text-zinc-700 dark:text-zinc-300">
                    {item.title}
                  </p>
                  <div className="mt-0.5 flex items-center gap-2 text-xs text-zinc-400 dark:text-zinc-500">
                    <span>{platformLabels[item.platform]}</span>
                    <span>{timeAgo(item.publishedAt)}</span>
                    {item.duration && <span>{item.duration}</span>}
                  </div>
                </div>
                {item.sourceType === 'manual' && (
                  <Pin
                    size={12}
                    className="shrink-0 text-amber-500 dark:text-amber-400"
                  />
                )}
              </button>
            )
          })}
        </div>

        {filtered.length === 0 && (
          <div className="py-12 text-center">
            <p className="text-sm text-zinc-400 dark:text-zinc-500">
              No items match your filters.
            </p>
          </div>
        )}
      </div>

      {/* ── Side Panel (desktop) ── */}
      {selectedItem && (
        <div
          ref={panelRef}
          className="fixed inset-y-0 right-0 z-40 w-full max-w-sm border-l border-zinc-200 bg-white shadow-xl md:absolute md:inset-y-auto md:top-0 md:bottom-0 md:w-[370px] md:shadow-lg dark:border-zinc-800 dark:bg-zinc-950"
        >
          <div className="flex h-full flex-col overflow-hidden">
            {/* Panel header */}
            <div className="flex shrink-0 items-center justify-between border-b border-zinc-100 px-5 py-3 dark:border-zinc-800">
              <div className="flex items-center gap-2">
                {(() => {
                  const FormatIcon = formatIcons[selectedItem.format]
                  return (
                    <FormatIcon
                      size={13}
                      className="text-zinc-400 dark:text-zinc-500"
                    />
                  )
                })()}
                <span className="text-xs text-zinc-500 dark:text-zinc-400">
                  {formatLabels[selectedItem.format]} &middot;{' '}
                  {platformLabels[selectedItem.platform]}
                </span>
              </div>
              <div className="flex items-center gap-1">
                <button
                  onClick={() => {
                    const idx = filtered.findIndex(
                      (i) => i.id === selectedId
                    )
                    if (idx > 0) setSelectedId(filtered[idx - 1].id)
                  }}
                  className="flex h-7 w-7 items-center justify-center rounded-lg text-zinc-400 transition-colors hover:bg-zinc-100 hover:text-zinc-600 dark:text-zinc-500 dark:hover:bg-zinc-800 dark:hover:text-zinc-400"
                >
                  <ChevronUp size={14} />
                </button>
                <button
                  onClick={() => {
                    const idx = filtered.findIndex(
                      (i) => i.id === selectedId
                    )
                    if (idx < filtered.length - 1)
                      setSelectedId(filtered[idx + 1].id)
                  }}
                  className="flex h-7 w-7 items-center justify-center rounded-lg text-zinc-400 transition-colors hover:bg-zinc-100 hover:text-zinc-600 dark:text-zinc-500 dark:hover:bg-zinc-800 dark:hover:text-zinc-400"
                >
                  <ChevronDown size={14} />
                </button>
                <button
                  onClick={() => setSelectedId(null)}
                  className="flex h-7 w-7 items-center justify-center rounded-lg text-zinc-400 transition-colors hover:bg-zinc-100 hover:text-zinc-600 dark:text-zinc-500 dark:hover:bg-zinc-800 dark:hover:text-zinc-400"
                >
                  <X size={14} />
                </button>
              </div>
            </div>

            {/* Panel content */}
            <div className="flex-1 overflow-y-auto px-5 py-4">
              <h3 className="text-base font-semibold text-zinc-800 dark:text-zinc-200">
                {selectedItem.title}
              </h3>
              <div className="mt-1 flex items-center gap-2 text-xs text-zinc-400 dark:text-zinc-500">
                <span>{timeAgo(selectedItem.publishedAt)}</span>
                {selectedItem.duration && (
                  <span>{selectedItem.duration}</span>
                )}
                {selectedItem.sourceType === 'manual' && (
                  <span className="inline-flex items-center gap-0.5 text-amber-500">
                    <Pin size={9} />
                    Manual upload
                  </span>
                )}
              </div>

              {/* Transcript */}
              <div className="mt-5">
                <h4 className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-zinc-400 dark:text-zinc-500">
                  Transcript
                </h4>
                <p className="whitespace-pre-wrap text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                  {selectedItem.transcript}
                </p>
              </div>

              {/* Style Notes */}
              <div className="mt-5 rounded-xl border border-zinc-100 bg-zinc-50/50 p-4 dark:border-zinc-800 dark:bg-zinc-800/30">
                <h4 className="mb-3 text-[11px] font-semibold uppercase tracking-wider text-zinc-400 dark:text-zinc-500">
                  Style Notes
                </h4>

                <div className="space-y-2.5">
                  <div>
                    <span className="text-[10px] font-medium uppercase tracking-wider text-zinc-300 dark:text-zinc-600">
                      Hook
                    </span>
                    <p className="mt-0.5 text-sm text-zinc-600 dark:text-zinc-400">
                      <span className="mr-1.5 rounded bg-emerald-100 px-1.5 py-0.5 text-[10px] font-semibold text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-400">
                        {selectedItem.styleNotes.hookType}
                      </span>
                      &ldquo;{selectedItem.styleNotes.hookText}&rdquo;
                    </p>
                  </div>

                  <div>
                    <span className="text-[10px] font-medium uppercase tracking-wider text-zinc-300 dark:text-zinc-600">
                      Structure
                    </span>
                    <p className="mt-0.5 text-sm text-zinc-600 dark:text-zinc-400">
                      {selectedItem.styleNotes.structure}
                    </p>
                  </div>

                  <div>
                    <span className="text-[10px] font-medium uppercase tracking-wider text-zinc-300 dark:text-zinc-600">
                      Tone
                    </span>
                    <p className="mt-0.5 text-sm text-zinc-600 dark:text-zinc-400">
                      {selectedItem.styleNotes.tone}
                    </p>
                  </div>

                  {selectedItem.styleNotes.notablePatterns.length > 0 && (
                    <div>
                      <span className="text-[10px] font-medium uppercase tracking-wider text-zinc-300 dark:text-zinc-600">
                        Patterns
                      </span>
                      <div className="mt-1 flex flex-wrap gap-1">
                        {selectedItem.styleNotes.notablePatterns.map(
                          (pattern) => (
                            <span
                              key={pattern}
                              className="rounded-md bg-zinc-100 px-2 py-0.5 text-[11px] text-zinc-500 dark:bg-zinc-800 dark:text-zinc-400"
                            >
                              {pattern}
                            </span>
                          )
                        )}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Panel footer */}
            <div className="shrink-0 border-t border-zinc-100 px-5 py-3 dark:border-zinc-800">
              <div className="flex items-center justify-end gap-2">
                <button
                  onClick={() => onDeleteCorpusItem?.(selectedItem.id)}
                  className="inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium text-zinc-400 transition-colors hover:bg-red-50 hover:text-red-500 dark:text-zinc-500 dark:hover:bg-red-950/30 dark:hover:text-red-400"
                >
                  <Trash2 size={12} />
                  Delete
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
