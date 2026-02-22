import { useState, useEffect, useCallback } from 'react'
import {
  Lightbulb,
  Link2,
  Sparkles,
  ArrowRight,
  MessageSquare,
  ChevronDown,
  Zap,
  FileText,
  Expand,
} from 'lucide-react'
import type {
  IntakeMode,
  AIExpansion,
  InspirationEmbed,
  ContentIntakeProps,
  Platform,
} from '../types'
import { VoiceRecorder } from './VoiceRecorder'
import { AIExpansionCard } from './AIExpansionCard'
import { FullscreenEditor } from './FullscreenEditor'

/* ── Expansion loading skeleton ── */

function ExpansionSkeleton() {
  return (
    <div className="overflow-hidden rounded-2xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900">
      <div className="flex items-center gap-2.5 border-b border-zinc-100 bg-zinc-50/80 px-5 py-3 dark:border-zinc-800 dark:bg-zinc-900/80">
        <div className="flex h-6 w-6 items-center justify-center rounded-md bg-emerald-100 dark:bg-emerald-900/40">
          <Sparkles size={12} className="text-emerald-600 dark:text-emerald-400" />
        </div>
        <span className="text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
          AI Expansion
        </span>
        <div className="ml-auto flex items-center gap-2">
          <div className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-emerald-500 border-t-transparent" />
          <span className="text-xs text-zinc-400 dark:text-zinc-500">Generating...</span>
        </div>
      </div>
      <div className="p-5 space-y-5">
        <div>
          <div className="flex items-center gap-1.5 mb-3">
            <Zap size={12} className="text-zinc-300 dark:text-zinc-600" />
            <p className="text-[11px] font-semibold uppercase tracking-wider text-zinc-300 dark:text-zinc-600">
              Hook Variations
            </p>
          </div>
          <div className="space-y-2">
            {[0.85, 0.7, 0.55].map((w, i) => (
              <div key={i} className="rounded-xl border border-zinc-100 bg-zinc-50/50 p-3.5 dark:border-zinc-800 dark:bg-zinc-800/30">
                <div className="flex items-start gap-3">
                  <div className="h-5 w-5 shrink-0 rounded-full bg-zinc-200 animate-pulse dark:bg-zinc-700" />
                  <div className="flex-1 space-y-2">
                    <div className="h-4 rounded-md bg-zinc-200 animate-pulse dark:bg-zinc-700" style={{ width: `${w * 100}%` }} />
                    <div className="h-3 w-16 rounded-md bg-zinc-100 animate-pulse dark:bg-zinc-800" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div>
          <div className="flex items-center gap-1.5 mb-3">
            <FileText size={12} className="text-zinc-300 dark:text-zinc-600" />
            <p className="text-[11px] font-semibold uppercase tracking-wider text-zinc-300 dark:text-zinc-600">
              Script Outline
            </p>
          </div>
          <div className="rounded-xl border border-zinc-100 bg-zinc-50/50 p-4 dark:border-zinc-800 dark:bg-zinc-800/30">
            <div className="space-y-2.5">
              {[1, 0.9, 0.95, 0.75, 0.6].map((w, i) => (
                <div key={i} className="h-3.5 rounded-md bg-zinc-200 animate-pulse dark:bg-zinc-700" style={{ width: `${w * 100}%` }} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

/* ── Right-pane empty hint ── */

function PaneHint({
  icon: Icon,
  title,
  description,
}: {
  icon: typeof Sparkles
  title: string
  description: string
}) {
  return (
    <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-zinc-200 bg-zinc-50/50 px-6 py-12 text-center dark:border-zinc-800 dark:bg-zinc-900/30">
      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-zinc-100 dark:bg-zinc-800">
        <Icon size={18} className="text-zinc-400 dark:text-zinc-500" />
      </div>
      <p className="mt-3 text-sm font-medium text-zinc-400 dark:text-zinc-500">
        {title}
      </p>
      <p className="mt-1 max-w-[220px] text-xs leading-relaxed text-zinc-400/80 dark:text-zinc-500/80">
        {description}
      </p>
    </div>
  )
}

/* ── Main component ── */

const platformLabels: Record<Platform, string> = {
  instagram: 'Instagram',
  youtube: 'YouTube',
  tiktok: 'TikTok',
  twitter: 'Twitter',
}

export function ContentIntake({
  initialTranscript = '',
  sampleExpansion,
  sampleEmbed,
  onStartRecording,
  onStopRecording,
  onTranscribe,
  onExpandIdea,
  onRegenerateExpansion,
  onSubmitIdea,
  onResolveLink,
  onSubmitInspiration,
}: ContentIntakeProps) {
  const [mode, setMode] = useState<IntakeMode>('idea')

  // Idea mode state
  const [isRecording, setIsRecording] = useState(false)
  const [elapsedTime, setElapsedTime] = useState(0)
  const [transcript, setTranscript] = useState(initialTranscript)
  const [expansion, setExpansion] = useState<AIExpansion | null>(
    sampleExpansion ?? null
  )
  const [isExpanding, setIsExpanding] = useState(false)

  // Inspiration mode state
  const [url, setUrl] = useState(sampleEmbed?.url ?? '')
  const [embed, setEmbed] = useState<InspirationEmbed | null>(
    sampleEmbed ?? null
  )
  const [isResolving, setIsResolving] = useState(false)
  const [contextText, setContextText] = useState('')
  const [isRecordingContext, setIsRecordingContext] = useState(false)
  const [contextElapsedTime, setContextElapsedTime] = useState(0)
  const [showContext, setShowContext] = useState(false)
  const [fullscreenTarget, setFullscreenTarget] = useState<
    'transcript' | 'context' | null
  >(null)

  // Timers
  useEffect(() => {
    if (!isRecording) return
    const interval = setInterval(() => setElapsedTime((t) => t + 1), 1000)
    return () => clearInterval(interval)
  }, [isRecording])

  useEffect(() => {
    if (!isRecordingContext) return
    const interval = setInterval(() => setContextElapsedTime((t) => t + 1), 1000)
    return () => clearInterval(interval)
  }, [isRecordingContext])

  // Handlers
  const handleToggleRecording = useCallback(async () => {
    if (isRecording) {
      setIsRecording(false)
      onStopRecording?.()
      const text = await onTranscribe?.()
      if (text) setTranscript(text)
    } else {
      setIsRecording(true)
      setElapsedTime(0)
      onStartRecording?.()
    }
  }, [isRecording, onStartRecording, onStopRecording, onTranscribe])

  const handleToggleContextRecording = useCallback(async () => {
    if (isRecordingContext) {
      setIsRecordingContext(false)
      onStopRecording?.()
      const text = await onTranscribe?.()
      if (text) setContextText(text)
    } else {
      setIsRecordingContext(true)
      setContextElapsedTime(0)
      onStartRecording?.()
    }
  }, [isRecordingContext, onStartRecording, onStopRecording, onTranscribe])

  const handleExpandIdea = useCallback(async () => {
    if (!transcript.trim() || !onExpandIdea) return
    setIsExpanding(true)
    try {
      const result = await onExpandIdea(transcript)
      setExpansion(result)
    } finally {
      setIsExpanding(false)
    }
  }, [transcript, onExpandIdea])

  const handleRegenerate = useCallback(
    async (feedback: string) => {
      if (!onRegenerateExpansion) return
      setIsExpanding(true)
      try {
        const result = await onRegenerateExpansion(transcript, feedback)
        setExpansion(result)
      } finally {
        setIsExpanding(false)
      }
    },
    [transcript, onRegenerateExpansion]
  )

  const handleUrlChange = useCallback(
    async (value: string) => {
      setUrl(value)
      if (!value.trim() || !onResolveLink) return
      try {
        new URL(value)
      } catch {
        return
      }
      setIsResolving(true)
      try {
        const result = await onResolveLink(value)
        setEmbed(result)
      } finally {
        setIsResolving(false)
      }
    },
    [onResolveLink]
  )

  const handleSubmitIdea = useCallback(() => {
    if (!transcript.trim()) return
    onSubmitIdea?.(transcript, expansion ?? undefined)
  }, [transcript, expansion, onSubmitIdea])

  const handleSubmitInspiration = useCallback(() => {
    if (!embed) return
    onSubmitInspiration?.(embed, contextText || undefined)
  }, [embed, contextText, onSubmitInspiration])

  /* ── Shared sub-renders ── */

  const expandButton = (
    <button
      onClick={handleExpandIdea}
      className="group flex w-full items-center justify-center gap-2 rounded-xl border border-dashed border-emerald-300 bg-emerald-50/50 px-4 py-3 text-sm font-medium text-emerald-700 transition-all hover:border-emerald-400 hover:bg-emerald-50 dark:border-emerald-800/50 dark:bg-emerald-950/20 dark:text-emerald-400 dark:hover:border-emerald-700 dark:hover:bg-emerald-950/30"
    >
      <Sparkles size={14} className="transition-transform group-hover:scale-110" />
      Expand with AI
    </button>
  )

  const expansionContent = (
    <>
      {isExpanding && !expansion && <ExpansionSkeleton />}
      {expansion && (
        <AIExpansionCard
          expansion={expansion}
          isLoading={isExpanding}
          onRegenerate={handleRegenerate}
        />
      )}
    </>
  )

  const contextInput = (
    <div className="space-y-3">
      <VoiceRecorder
        isRecording={isRecordingContext}
        elapsedTime={contextElapsedTime}
        onToggleRecording={handleToggleContextRecording}
        compact
      />
      <div className="relative">
        <textarea
          value={contextText}
          onChange={(e) => setContextText(e.target.value)}
          placeholder="What caught your eye? How does this apply to your content?"
          rows={5}
          className="w-full resize-none rounded-xl border border-zinc-200 bg-white px-4 py-3.5 pr-10 text-[15px] leading-relaxed text-zinc-700 placeholder-zinc-400 outline-none transition-all focus:border-emerald-400 focus:ring-2 focus:ring-emerald-500/10 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:placeholder-zinc-500 dark:focus:border-emerald-600 dark:focus:ring-emerald-500/10"
        />
        <button
          onClick={() => setFullscreenTarget('context')}
          className="absolute right-2.5 top-2.5 flex h-7 w-7 items-center justify-center rounded-lg text-zinc-300 transition-colors hover:bg-zinc-100 hover:text-zinc-500 dark:text-zinc-600 dark:hover:bg-zinc-800 dark:hover:text-zinc-400"
          title="Expand editor"
        >
          <Expand size={14} />
        </button>
      </div>
    </div>
  )

  return (
    <div className="mx-auto max-w-xl px-4 py-4 sm:px-6 md:max-w-5xl md:py-6">
      {/* Mode Toggle */}
      <div className="mb-5 flex justify-center">
        <div className="inline-flex rounded-xl bg-zinc-100 p-1 dark:bg-zinc-800/80">
          <button
            onClick={() => setMode('idea')}
            className={`inline-flex items-center gap-2 rounded-lg px-5 py-2 text-sm font-medium transition-all duration-200 ${
              mode === 'idea'
                ? 'bg-white text-zinc-900 shadow-sm dark:bg-zinc-700 dark:text-zinc-100'
                : 'text-zinc-500 hover:text-zinc-700 dark:text-zinc-400 dark:hover:text-zinc-300'
            }`}
          >
            <Lightbulb size={14} strokeWidth={mode === 'idea' ? 2.2 : 1.5} />
            Idea
          </button>
          <button
            onClick={() => setMode('inspiration')}
            className={`inline-flex items-center gap-2 rounded-lg px-5 py-2 text-sm font-medium transition-all duration-200 ${
              mode === 'inspiration'
                ? 'bg-white text-zinc-900 shadow-sm dark:bg-zinc-700 dark:text-zinc-100'
                : 'text-zinc-500 hover:text-zinc-700 dark:text-zinc-400 dark:hover:text-zinc-300'
            }`}
          >
            <Link2 size={14} strokeWidth={mode === 'inspiration' ? 2.2 : 1.5} />
            Inspiration
          </button>
        </div>
      </div>

      {/* ─── Idea Mode ─── */}
      {mode === 'idea' && (
        <div className="grid grid-cols-1 items-start gap-4 md:grid-cols-2 md:gap-6">
          {/* Left pane — input */}
          <div className="space-y-4">
            <VoiceRecorder
              isRecording={isRecording}
              elapsedTime={elapsedTime}
              onToggleRecording={handleToggleRecording}
            />

            <div className="relative">
              <textarea
                value={transcript}
                onChange={(e) => setTranscript(e.target.value)}
                placeholder="Your idea will appear here after recording, or type it out..."
                rows={6}
                className="w-full resize-none rounded-xl border border-zinc-200 bg-white px-4 py-3.5 pr-10 text-[15px] leading-relaxed text-zinc-700 placeholder-zinc-400 outline-none transition-all focus:border-emerald-400 focus:ring-2 focus:ring-emerald-500/10 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:placeholder-zinc-500 dark:focus:border-emerald-600 dark:focus:ring-emerald-500/10"
              />
              <button
                onClick={() => setFullscreenTarget('transcript')}
                className="absolute right-2.5 top-2.5 flex h-7 w-7 items-center justify-center rounded-lg text-zinc-300 transition-colors hover:bg-zinc-100 hover:text-zinc-500 dark:text-zinc-600 dark:hover:bg-zinc-800 dark:hover:text-zinc-400"
                title="Expand editor"
              >
                <Expand size={14} />
              </button>
            </div>

            {/* Mobile: expansion inline */}
            <div className="space-y-4 md:hidden">
              {transcript.trim() && !expansion && !isExpanding && expandButton}
              {expansionContent}
            </div>

            <button
              onClick={handleSubmitIdea}
              disabled={!transcript.trim()}
              className="group flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-3.5 text-sm font-semibold text-white transition-all hover:bg-emerald-500 disabled:opacity-30 disabled:cursor-not-allowed"
            >
              Add to Library
              <ArrowRight size={14} className="transition-transform group-hover:translate-x-0.5" />
            </button>
          </div>

          {/* Right pane — expansion (desktop) */}
          <div className="hidden md:block">
            {!transcript.trim() && !expansion && !isExpanding && (
              <PaneHint
                icon={Sparkles}
                title="AI Expansion"
                description="Record or type your idea, then expand it into hooks and a script outline."
              />
            )}
            {transcript.trim() && !expansion && !isExpanding && expandButton}
            {expansionContent}
          </div>
        </div>
      )}

      {/* ─── Inspiration Mode ─── */}
      {mode === 'inspiration' && (
        <div className="grid grid-cols-1 items-start gap-4 md:grid-cols-2 md:gap-6">
          {/* Left pane — link + embed */}
          <div className="space-y-4">
            <div className="relative">
              <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4">
                <Link2 size={15} className="text-zinc-400 dark:text-zinc-500" />
              </div>
              <input
                type="url"
                value={url}
                onChange={(e) => handleUrlChange(e.target.value)}
                placeholder="Paste a link — video, tweet, or article..."
                className="w-full rounded-xl border border-zinc-200 bg-white py-3.5 pl-11 pr-4 text-sm text-zinc-700 placeholder-zinc-400 outline-none transition-all focus:border-emerald-400 focus:ring-2 focus:ring-emerald-500/10 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:placeholder-zinc-500 dark:focus:border-emerald-600 dark:focus:ring-emerald-500/10"
              />
            </div>

            {isResolving && (
              <div className="flex items-center justify-center py-10">
                <div className="h-5 w-5 animate-spin rounded-full border-2 border-emerald-500 border-t-transparent" />
                <span className="ml-3 text-sm text-zinc-400 dark:text-zinc-500">
                  Fetching preview...
                </span>
              </div>
            )}

            {embed && !isResolving && embed.contentType === 'video' && embed.thumbnailUrl && (
              <div className="overflow-hidden rounded-xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900">
                <div className="relative aspect-video bg-zinc-100 dark:bg-zinc-800">
                  <img
                    src={embed.thumbnailUrl}
                    alt={embed.title}
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
                  <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between">
                    <div>
                      <p className="text-sm font-medium text-white drop-shadow-sm">
                        {embed.title}
                      </p>
                      <p className="mt-0.5 text-xs text-white/70">
                        {embed.creator}
                      </p>
                    </div>
                    <span className="shrink-0 rounded-full bg-white/20 px-2.5 py-0.5 text-[11px] font-medium text-white backdrop-blur-sm">
                      {platformLabels[embed.platform] ?? embed.platform}
                    </span>
                  </div>
                </div>
              </div>
            )}

            {embed && !isResolving && embed.contentType !== 'video' && (
              <div className="overflow-hidden rounded-xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900">
                <div className="flex items-center gap-2 border-b border-zinc-100 px-4 py-3 dark:border-zinc-800">
                  <span className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
                    {embed.creator}
                  </span>
                  <span className="rounded-full bg-zinc-100 px-2 py-0.5 text-[11px] font-medium text-zinc-500 dark:bg-zinc-800 dark:text-zinc-400">
                    {platformLabels[embed.platform] ?? embed.platform}
                  </span>
                </div>
                {embed.textContent && (
                  <div className="px-4 py-4">
                    <p className="whitespace-pre-wrap text-[15px] leading-relaxed text-zinc-600 dark:text-zinc-400">
                      {embed.textContent}
                    </p>
                  </div>
                )}
              </div>
            )}

            {/* Mobile: context toggle */}
            {embed && !isResolving && (
              <div className="md:hidden">
                <button
                  onClick={() => setShowContext(!showContext)}
                  className="flex w-full items-center gap-2 px-1 py-2 text-sm font-medium text-zinc-500 transition-colors hover:text-zinc-700 dark:text-zinc-400 dark:hover:text-zinc-300"
                >
                  <ChevronDown
                    size={14}
                    className={`transition-transform duration-200 ${showContext ? 'rotate-180' : ''}`}
                  />
                  <MessageSquare size={13} />
                  Add your context
                  <span className="text-xs font-normal text-zinc-400 dark:text-zinc-500">optional</span>
                </button>
                {showContext && <div className="mt-2">{contextInput}</div>}
              </div>
            )}

            <button
              onClick={handleSubmitInspiration}
              disabled={!embed}
              className="group flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-3.5 text-sm font-semibold text-white transition-all hover:bg-emerald-500 disabled:opacity-30 disabled:cursor-not-allowed"
            >
              Submit for Processing
              <ArrowRight size={14} className="transition-transform group-hover:translate-x-0.5" />
            </button>
          </div>

          {/* Right pane — context (desktop) */}
          <div className="hidden md:block">
            {!embed || isResolving ? (
              <PaneHint
                icon={MessageSquare}
                title="Your Context"
                description="Paste a link, then add your thoughts on what caught your eye."
              />
            ) : (
              <div className="space-y-4">
                <div className="flex items-center gap-2 px-1">
                  <MessageSquare size={14} className="text-zinc-400 dark:text-zinc-500" />
                  <span className="text-sm font-medium text-zinc-600 dark:text-zinc-400">
                    Add your context
                  </span>
                  <span className="text-xs text-zinc-400 dark:text-zinc-500">optional</span>
                </div>
                {contextInput}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Fullscreen editor overlay */}
      {fullscreenTarget === 'transcript' && (
        <FullscreenEditor
          value={transcript}
          onChange={setTranscript}
          onClose={() => setFullscreenTarget(null)}
          placeholder="Your idea will appear here after recording, or type it out..."
          title="Edit Transcript"
        />
      )}
      {fullscreenTarget === 'context' && (
        <FullscreenEditor
          value={contextText}
          onChange={setContextText}
          onClose={() => setFullscreenTarget(null)}
          placeholder="What caught your eye? How does this apply to your content?"
          title="Edit Context"
        />
      )}
    </div>
  )
}
