import { useState } from 'react'
import {
  Video,
  Film,
  MessageCircle,
  FileText,
  CheckCircle2,
  AlertCircle,
  Pause,
  Link2,
  ChevronDown,
  ChevronUp,
  ToggleLeft,
  ToggleRight,
  Trash2,
  RefreshCw,
  Quote,
  Layers,
  Clock,
  Mic2,
} from 'lucide-react'
import type {
  LinkedAccount,
  CorpusStats,
  StyleFingerprint,
  SyncStatus,
  ContentFormat,
} from '../types'

interface OverviewTabProps {
  linkedAccounts: LinkedAccount[]
  corpusStats: CorpusStats
  styleFingerprints: StyleFingerprint[]
  onLinkAccount?: (profileUrl: string) => void
  onToggleAutoCapture?: (accountId: string, enabled: boolean) => void
  onRemoveAccount?: (accountId: string) => void
  onUpdatePatternWeight?: (
    format: ContentFormat,
    pattern: string,
    action: 'emphasize' | 'ignore' | 'default'
  ) => void
}

const formatLabels: Record<ContentFormat, string> = {
  'short-form': 'Short-form',
  'long-form': 'Long-form',
  tweet: 'Tweets',
  article: 'Articles',
}

const formatIcons: Record<ContentFormat, typeof Video> = {
  'short-form': Video,
  'long-form': Film,
  tweet: MessageCircle,
  article: FileText,
}

const platformLabels: Record<string, string> = {
  youtube: 'YouTube',
  instagram: 'Instagram',
  tiktok: 'TikTok',
  twitter: 'Twitter',
}

const syncStatusConfig: Record<
  SyncStatus,
  { label: string; icon: typeof CheckCircle2; color: string }
> = {
  active: {
    label: 'Active',
    icon: CheckCircle2,
    color:
      'text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/40',
  },
  paused: {
    label: 'Paused',
    icon: Pause,
    color:
      'text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-950/40',
  },
  error: {
    label: 'Error',
    icon: AlertCircle,
    color: 'text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-950/40',
  },
}

function timeAgo(dateStr: string): string {
  const diff = Date.now() - new Date(dateStr).getTime()
  const hours = Math.floor(diff / 3600000)
  if (hours < 1) return 'just now'
  if (hours < 24) return `${hours}h ago`
  const days = Math.floor(hours / 24)
  return `${days}d ago`
}

export function OverviewTab({
  linkedAccounts,
  corpusStats,
  styleFingerprints,
  onLinkAccount,
  onToggleAutoCapture,
  onRemoveAccount,
  onUpdatePatternWeight,
}: OverviewTabProps) {
  const [linkUrl, setLinkUrl] = useState('')
  const [activeFormat, setActiveFormat] = useState<ContentFormat>(
    styleFingerprints.find((f) => f.itemsAnalyzed > 0)?.format ?? 'short-form'
  )
  const [expandedSummary, setExpandedSummary] = useState(false)
  const [expandedAccount, setExpandedAccount] = useState<string | null>(null)

  const activeFingerprint = styleFingerprints.find(
    (f) => f.format === activeFormat
  )

  const handleLinkAccount = () => {
    if (!linkUrl.trim()) return
    onLinkAccount?.(linkUrl)
    setLinkUrl('')
  }

  return (
    <div className="space-y-6">
      {/* ── Stats Dashboard ── */}
      <div className="rounded-2xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900">
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-sm font-semibold text-zinc-800 dark:text-zinc-200">
            Content Corpus
          </h3>
          <div className="flex items-center gap-2 text-xs text-zinc-400 dark:text-zinc-500">
            <RefreshCw size={11} />
            Last sync: {timeAgo(corpusStats.lastSyncAt)}
          </div>
        </div>

        <div className="mb-4 flex items-baseline gap-2">
          <span className="text-3xl font-bold tabular-nums text-zinc-900 dark:text-zinc-100">
            {corpusStats.total}
          </span>
          <span className="text-sm text-zinc-500 dark:text-zinc-400">
            pieces transcribed
          </span>
        </div>

        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          {(
            Object.entries(corpusStats.byFormat) as [ContentFormat, number][]
          ).map(([format, count]) => {
            const Icon = formatIcons[format]
            return (
              <div
                key={format}
                className="flex items-center gap-2.5 rounded-xl bg-zinc-50 px-3 py-2.5 dark:bg-zinc-800/50"
              >
                <Icon
                  size={14}
                  className="shrink-0 text-zinc-400 dark:text-zinc-500"
                />
                <div className="min-w-0">
                  <p className="text-lg font-semibold tabular-nums leading-tight text-zinc-800 dark:text-zinc-200">
                    {count}
                  </p>
                  <p className="truncate text-[11px] text-zinc-400 dark:text-zinc-500">
                    {formatLabels[format]}
                  </p>
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* ── Linked Accounts ── */}
      <div className="rounded-2xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900">
        <h3 className="mb-4 text-sm font-semibold text-zinc-800 dark:text-zinc-200">
          Linked Accounts
        </h3>

        <div className="space-y-2">
          {linkedAccounts.map((account) => {
            const status = syncStatusConfig[account.syncStatus]
            const StatusIcon = status.icon
            const isExpanded = expandedAccount === account.id

            return (
              <div
                key={account.id}
                className="rounded-xl border border-zinc-100 dark:border-zinc-800"
              >
                <button
                  onClick={() =>
                    setExpandedAccount(isExpanded ? null : account.id)
                  }
                  className="flex w-full items-center gap-3 px-4 py-3 text-left transition-colors hover:bg-zinc-50 dark:hover:bg-zinc-800/50"
                >
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
                        {platformLabels[account.platform]}
                      </span>
                      <span className="text-xs text-zinc-400 dark:text-zinc-500">
                        @{account.displayName}
                      </span>
                    </div>
                    <div className="mt-0.5 flex items-center gap-3 text-xs text-zinc-400 dark:text-zinc-500">
                      <span>
                        {account.contentFormats
                          .map((f) => formatLabels[f])
                          .join(', ')}
                      </span>
                      <span>{account.totalTranscribed} items</span>
                    </div>
                  </div>
                  <span
                    className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-medium ${status.color}`}
                  >
                    <StatusIcon size={10} />
                    {status.label}
                  </span>
                  {isExpanded ? (
                    <ChevronUp
                      size={14}
                      className="text-zinc-300 dark:text-zinc-600"
                    />
                  ) : (
                    <ChevronDown
                      size={14}
                      className="text-zinc-300 dark:text-zinc-600"
                    />
                  )}
                </button>

                {isExpanded && (
                  <div className="border-t border-zinc-100 px-4 py-3 dark:border-zinc-800">
                    {account.note && (
                      <p className="mb-3 text-xs text-zinc-400 dark:text-zinc-500">
                        {account.note}
                      </p>
                    )}
                    <div className="flex items-center gap-3">
                      <button
                        onClick={() =>
                          onToggleAutoCapture?.(
                            account.id,
                            !account.autoCaptureEnabled
                          )
                        }
                        className="inline-flex items-center gap-1.5 text-xs text-zinc-500 transition-colors hover:text-zinc-700 dark:text-zinc-400 dark:hover:text-zinc-300"
                      >
                        {account.autoCaptureEnabled ? (
                          <ToggleRight
                            size={16}
                            className="text-emerald-500"
                          />
                        ) : (
                          <ToggleLeft size={16} />
                        )}
                        Auto-capture{' '}
                        {account.autoCaptureEnabled ? 'on' : 'off'}
                      </button>
                      <button
                        onClick={() => onRemoveAccount?.(account.id)}
                        className="inline-flex items-center gap-1.5 text-xs text-zinc-400 transition-colors hover:text-red-500 dark:text-zinc-500 dark:hover:text-red-400"
                      >
                        <Trash2 size={12} />
                        Remove
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )
          })}
        </div>

        {/* Link new account */}
        <div className="mt-4 flex gap-2">
          <div className="relative flex-1">
            <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
              <Link2
                size={14}
                className="text-zinc-400 dark:text-zinc-500"
              />
            </div>
            <input
              type="url"
              value={linkUrl}
              onChange={(e) => setLinkUrl(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleLinkAccount()}
              placeholder="Paste profile URL to link..."
              className="w-full rounded-xl border border-zinc-200 bg-zinc-50 py-2.5 pl-9 pr-3 text-sm text-zinc-700 placeholder-zinc-400 outline-none transition-all focus:border-emerald-400 focus:bg-white focus:ring-2 focus:ring-emerald-500/10 dark:border-zinc-700 dark:bg-zinc-800/50 dark:text-zinc-300 dark:placeholder-zinc-500 dark:focus:border-emerald-600 dark:focus:bg-zinc-900"
            />
          </div>
          <button
            onClick={handleLinkAccount}
            disabled={!linkUrl.trim()}
            className="shrink-0 rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-medium text-white transition-all hover:bg-emerald-500 disabled:opacity-30 disabled:cursor-not-allowed"
          >
            Link
          </button>
        </div>
      </div>

      {/* ── Style Fingerprint ── */}
      <div className="rounded-2xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900">
        <div className="border-b border-zinc-100 px-5 py-4 dark:border-zinc-800">
          <h3 className="text-sm font-semibold text-zinc-800 dark:text-zinc-200">
            Style Fingerprint
          </h3>
          <p className="mt-0.5 text-xs text-zinc-400 dark:text-zinc-500">
            Patterns extracted from your content
          </p>
        </div>

        {/* Format tabs */}
        <div className="flex gap-1 border-b border-zinc-100 px-5 dark:border-zinc-800">
          {styleFingerprints.map((fp) => (
            <button
              key={fp.format}
              onClick={() => setActiveFormat(fp.format)}
              className={`relative px-3 py-2.5 text-xs font-medium transition-colors ${
                activeFormat === fp.format
                  ? 'text-emerald-700 dark:text-emerald-400'
                  : 'text-zinc-400 hover:text-zinc-600 dark:text-zinc-500 dark:hover:text-zinc-400'
              }`}
            >
              {formatLabels[fp.format]}
              {fp.itemsAnalyzed > 0 && (
                <span className="ml-1 text-[10px] tabular-nums text-zinc-300 dark:text-zinc-600">
                  {fp.itemsAnalyzed}
                </span>
              )}
              {activeFormat === fp.format && (
                <div className="absolute inset-x-0 bottom-0 h-0.5 rounded-full bg-emerald-500" />
              )}
            </button>
          ))}
        </div>

        {/* Fingerprint content */}
        <div className="p-5">
          {!activeFingerprint || activeFingerprint.itemsAnalyzed === 0 ? (
            <div className="py-8 text-center">
              <p className="text-sm text-zinc-400 dark:text-zinc-500">
                No {formatLabels[activeFormat].toLowerCase()} content analyzed
                yet.
              </p>
              <p className="mt-1 text-xs text-zinc-300 dark:text-zinc-600">
                Link an account or upload content to start building your
                fingerprint.
              </p>
            </div>
          ) : (
            <div className="space-y-5">
              {/* Opening patterns */}
              <div>
                <div className="mb-2.5 flex items-center gap-1.5">
                  <Mic2
                    size={12}
                    className="text-zinc-400 dark:text-zinc-500"
                  />
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-zinc-400 dark:text-zinc-500">
                    Opening Patterns
                  </span>
                </div>
                <div className="space-y-2">
                  {activeFingerprint.openingPatterns.map((p) => (
                    <div key={p.pattern} className="flex items-center gap-3">
                      <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-zinc-100 dark:bg-zinc-800">
                        <div
                          className="h-full rounded-full bg-emerald-500/70 dark:bg-emerald-500/50"
                          style={{ width: `${p.percentage}%` }}
                        />
                      </div>
                      <span className="w-20 text-right text-xs text-zinc-600 dark:text-zinc-400">
                        {p.pattern}
                      </span>
                      <span className="w-8 text-right text-xs tabular-nums font-medium text-zinc-400 dark:text-zinc-500">
                        {p.percentage}%
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Quick stats row */}
              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-xl bg-zinc-50 px-3.5 py-3 dark:bg-zinc-800/50">
                  <div className="flex items-center gap-1.5 mb-1">
                    <Clock
                      size={11}
                      className="text-zinc-400 dark:text-zinc-500"
                    />
                    <span className="text-[10px] font-semibold uppercase tracking-wider text-zinc-400 dark:text-zinc-500">
                      Avg Length
                    </span>
                  </div>
                  <p className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
                    {activeFingerprint.averageLength}
                  </p>
                </div>
                <div className="rounded-xl bg-zinc-50 px-3.5 py-3 dark:bg-zinc-800/50">
                  <div className="flex items-center gap-1.5 mb-1">
                    <Layers
                      size={11}
                      className="text-zinc-400 dark:text-zinc-500"
                    />
                    <span className="text-[10px] font-semibold uppercase tracking-wider text-zinc-400 dark:text-zinc-500">
                      Structure
                    </span>
                  </div>
                  <p className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
                    {activeFingerprint.structure}
                  </p>
                </div>
              </div>

              {/* Top phrases */}
              {activeFingerprint.topPhrases.length > 0 && (
                <div>
                  <div className="mb-2.5 flex items-center gap-1.5">
                    <Quote
                      size={12}
                      className="text-zinc-400 dark:text-zinc-500"
                    />
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-zinc-400 dark:text-zinc-500">
                      Signature Phrases
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {activeFingerprint.topPhrases.map((phrase) => (
                      <span
                        key={phrase}
                        className="rounded-lg border border-zinc-100 bg-zinc-50 px-2.5 py-1 text-xs text-zinc-600 dark:border-zinc-800 dark:bg-zinc-800/50 dark:text-zinc-400"
                      >
                        &ldquo;{phrase}&rdquo;
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Tone */}
              {activeFingerprint.tone && (
                <div className="rounded-xl bg-teal-50/50 px-4 py-3 dark:bg-teal-950/20">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-teal-600/70 dark:text-teal-400/60">
                    Tone
                  </span>
                  <p className="mt-0.5 text-sm font-medium text-teal-800 dark:text-teal-300">
                    {activeFingerprint.tone}
                  </p>
                </div>
              )}

              {/* Expanded notes */}
              {activeFingerprint.notes.length > 0 && (
                <div>
                  <button
                    onClick={() => setExpandedSummary(!expandedSummary)}
                    className="flex items-center gap-1.5 text-xs font-medium text-zinc-400 transition-colors hover:text-zinc-600 dark:text-zinc-500 dark:hover:text-zinc-400"
                  >
                    {expandedSummary ? (
                      <ChevronUp size={12} />
                    ) : (
                      <ChevronDown size={12} />
                    )}
                    {expandedSummary ? 'Hide details' : 'View full summary'}
                  </button>

                  {expandedSummary && (
                    <ul className="mt-2.5 space-y-1.5">
                      {activeFingerprint.notes.map((note) => (
                        <li
                          key={note}
                          className="flex items-start gap-2 text-xs text-zinc-500 dark:text-zinc-400"
                        >
                          <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-zinc-300 dark:bg-zinc-600" />
                          {note}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
