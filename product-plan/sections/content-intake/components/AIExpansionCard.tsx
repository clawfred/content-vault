import { useState } from 'react'
import { Sparkles, RefreshCw, Zap, FileText } from 'lucide-react'
import type { AIExpansion } from '../types'

interface AIExpansionCardProps {
  expansion: AIExpansion
  isLoading?: boolean
  onRegenerate?: (feedback: string) => void
}

export function AIExpansionCard({
  expansion,
  isLoading = false,
  onRegenerate,
}: AIExpansionCardProps) {
  const [feedback, setFeedback] = useState('')

  return (
    <div className="relative overflow-hidden rounded-2xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900">
      {/* Regeneration overlay */}
      {isLoading && (
        <div className="absolute inset-0 z-10 flex items-center justify-center bg-white/60 backdrop-blur-[2px] dark:bg-zinc-900/60">
          <div className="flex items-center gap-2.5 rounded-full bg-white px-4 py-2 shadow-sm ring-1 ring-zinc-200/80 dark:bg-zinc-800 dark:ring-zinc-700">
            <div className="h-4 w-4 animate-spin rounded-full border-2 border-emerald-500 border-t-transparent" />
            <span className="text-sm font-medium text-zinc-600 dark:text-zinc-400">
              Regenerating...
            </span>
          </div>
        </div>
      )}
      {/* Header */}
      <div className="flex items-center gap-2.5 border-b border-zinc-100 bg-zinc-50/80 px-5 py-3 dark:border-zinc-800 dark:bg-zinc-900/80">
        <div className="flex h-6 w-6 items-center justify-center rounded-md bg-emerald-100 dark:bg-emerald-900/40">
          <Sparkles
            size={12}
            className="text-emerald-600 dark:text-emerald-400"
          />
        </div>
        <span className="text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
          AI Expansion
        </span>
        <div className="ml-auto flex gap-1.5">
          {expansion.formatRecommendation && (
            <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-medium text-emerald-700 ring-1 ring-emerald-200/60 dark:bg-emerald-950/40 dark:text-emerald-400 dark:ring-emerald-800/40">
              {expansion.formatRecommendation}
            </span>
          )}
          {expansion.categoryRecommendation && (
            <span className="rounded-full bg-teal-50 px-2.5 py-0.5 text-[11px] font-medium text-teal-700 ring-1 ring-teal-200/60 dark:bg-teal-950/40 dark:text-teal-400 dark:ring-teal-800/40">
              {expansion.categoryRecommendation}
            </span>
          )}
        </div>
      </div>

      <div className="p-5 space-y-5">
        {/* Hooks */}
        <div>
          <div className="flex items-center gap-1.5 mb-3">
            <Zap
              size={12}
              className="text-zinc-400 dark:text-zinc-500"
            />
            <p className="text-[11px] font-semibold uppercase tracking-wider text-zinc-400 dark:text-zinc-500">
              Hook Variations
            </p>
          </div>
          <div className="space-y-2">
            {expansion.hooks.map((hook, i) => (
              <div
                key={i}
                className="flex items-start gap-3 rounded-xl border border-zinc-100 bg-zinc-50/50 p-3.5 transition-colors hover:border-emerald-200/60 dark:border-zinc-800 dark:bg-zinc-800/30 dark:hover:border-emerald-800/40"
              >
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-500 text-[10px] font-bold text-white mt-0.5">
                  {i + 1}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-[15px] leading-relaxed text-zinc-700 dark:text-zinc-300">
                    &ldquo;{hook.text}&rdquo;
                  </p>
                  <span className="mt-2 inline-block rounded-md bg-zinc-100 px-2 py-0.5 text-[10px] font-medium text-zinc-500 dark:bg-zinc-800 dark:text-zinc-400">
                    {hook.style}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Outline */}
        <div>
          <div className="flex items-center gap-1.5 mb-3">
            <FileText
              size={12}
              className="text-zinc-400 dark:text-zinc-500"
            />
            <p className="text-[11px] font-semibold uppercase tracking-wider text-zinc-400 dark:text-zinc-500">
              Script Outline
            </p>
          </div>
          <div className="rounded-xl border border-zinc-100 bg-zinc-50/50 p-4 dark:border-zinc-800 dark:bg-zinc-800/30">
            <p
              className="whitespace-pre-wrap text-sm leading-[1.8] text-zinc-500 dark:text-zinc-400"
              style={{
                fontFamily: "'JetBrains Mono', ui-monospace, monospace",
              }}
            >
              {expansion.outline}
            </p>
          </div>
        </div>

        {/* Divider */}
        <div className="h-px bg-zinc-100 dark:bg-zinc-800" />

        {/* Feedback + Regenerate */}
        <div className="flex gap-2">
          <input
            type="text"
            placeholder="Not quite right? Add feedback..."
            value={feedback}
            onChange={(e) => setFeedback(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && feedback.trim()) {
                onRegenerate?.(feedback)
                setFeedback('')
              }
            }}
            className="flex-1 rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-2.5 text-sm text-zinc-700 placeholder-zinc-400 outline-none transition-all focus:border-emerald-300 focus:bg-white focus:ring-2 focus:ring-emerald-500/10 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-300 dark:placeholder-zinc-500 dark:focus:border-emerald-700 dark:focus:bg-zinc-800 dark:focus:ring-emerald-500/10"
          />
          <button
            onClick={() => {
              if (!feedback.trim()) return
              onRegenerate?.(feedback)
              setFeedback('')
            }}
            disabled={!feedback.trim()}
            className="flex shrink-0 items-center gap-1.5 rounded-xl bg-zinc-900 px-4 py-2.5 text-sm font-medium text-white transition-all hover:bg-zinc-800 disabled:opacity-30 disabled:cursor-not-allowed dark:bg-zinc-700 dark:hover:bg-zinc-600"
          >
            <RefreshCw size={13} />
            Regenerate
          </button>
        </div>
      </div>
    </div>
  )
}
