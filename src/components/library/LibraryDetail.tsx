'use client'

import { useState } from 'react'
import {
  ArrowLeft,
  Lightbulb,
  Video,
  Archive,
  Zap,
  Eye,
  MessageSquareQuote,
  Sparkles,
  Pencil,
  Trash2,
  Check,
  X,
} from 'lucide-react'
import type {
  LibraryDetailProps,
  ContentType,
  ContentStatus,
  Hook,
  StyleNote,
} from '@/types/library'

const typeConfig: Record<
  ContentType,
  { label: string; icon: typeof Lightbulb; classes: string; dot: string }
> = {
  idea: {
    label: 'Idea',
    icon: Lightbulb,
    classes: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-400',
    dot: 'bg-emerald-500',
  },
  inspiration: {
    label: 'Inspiration',
    icon: Video,
    classes: 'bg-teal-50 text-teal-700 dark:bg-teal-950/40 dark:text-teal-400',
    dot: 'bg-teal-500',
  },
  archive: {
    label: 'Archive',
    icon: Archive,
    classes: 'bg-zinc-100 text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400',
    dot: 'bg-zinc-400 dark:bg-zinc-500',
  },
}

const statusConfig: Record<ContentStatus, { label: string; classes: string; dot: string }> = {
  backlog: {
    label: 'Backlog',
    classes: 'text-zinc-500 dark:text-zinc-400',
    dot: 'bg-zinc-300 dark:bg-zinc-600',
  },
  in_progress: {
    label: 'In Progress',
    classes: 'text-amber-600 dark:text-amber-400',
    dot: 'bg-amber-400 dark:bg-amber-500',
  },
  confirmed: {
    label: 'Confirmed',
    classes: 'text-blue-600 dark:text-blue-400',
    dot: 'bg-blue-400 dark:bg-blue-500',
  },
  done: { label: 'Done', classes: 'text-emerald-600 dark:text-emerald-400', dot: 'bg-emerald-500' },
}

const statusFlow: ContentStatus[] = ['backlog', 'in_progress', 'confirmed', 'done']

function formatFullDate(iso: string): string {
  return new Date(iso).toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  })
}

function SectionHeader({
  icon: Icon,
  title,
  count,
}: {
  icon: typeof Zap
  title: string
  count?: number
}) {
  return (
    <div className="flex items-center gap-2 mb-3">
      <Icon size={16} strokeWidth={1.5} className="text-zinc-400 dark:text-zinc-500" />
      <h2 className="text-xs font-semibold uppercase tracking-wider text-zinc-400 dark:text-zinc-500">
        {title}
      </h2>
      {count !== undefined && (
        <span className="rounded-full bg-zinc-100 px-1.5 py-0.5 text-[10px] font-medium text-zinc-500 dark:bg-zinc-800 dark:text-zinc-400">
          {count}
        </span>
      )}
    </div>
  )
}

function HookCard({ hook, index }: { hook: Hook; index: number }) {
  return (
    <div className="group rounded-xl border border-zinc-150 bg-white p-4 transition-colors hover:border-emerald-200 dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-emerald-800/60">
      <div className="flex items-start gap-3">
        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-xs font-semibold text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-400">
          {index + 1}
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-sm leading-relaxed text-zinc-800 dark:text-zinc-200">
            &ldquo;{hook.text}&rdquo;
          </p>
          <span className="mt-2 inline-block rounded-md bg-zinc-100 px-2 py-0.5 text-[11px] font-medium text-zinc-500 dark:bg-zinc-800 dark:text-zinc-400">
            {hook.style}
          </span>
        </div>
      </div>
    </div>
  )
}

function StyleNoteItem({ note }: { note: StyleNote }) {
  return (
    <div className="flex items-start gap-3 py-2.5">
      <div className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-teal-400 dark:bg-teal-500" />
      <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">{note.observation}</p>
    </div>
  )
}

function StatusWorkflow({
  current,
  onStatusChange,
}: {
  current: ContentStatus
  onStatusChange: (status: ContentStatus) => void
}) {
  const currentIdx = statusFlow.indexOf(current)

  return (
    <div className="flex flex-wrap gap-2">
      {statusFlow.map((status, idx) => {
        const config = statusConfig[status]
        const isCurrent = status === current
        return (
          <button
            key={status}
            onClick={() => onStatusChange(status)}
            disabled={isCurrent}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-all ${
              isCurrent
                ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900 cursor-default'
                : idx <= currentIdx
                  ? 'bg-zinc-100 text-zinc-500 hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-400 dark:hover:bg-zinc-700'
                  : 'border border-zinc-200 text-zinc-600 hover:border-zinc-300 hover:bg-zinc-50 dark:border-zinc-700 dark:text-zinc-400 dark:hover:border-zinc-600 dark:hover:bg-zinc-800'
            }`}
          >
            <span
              className={`h-1.5 w-1.5 rounded-full ${isCurrent ? 'bg-white dark:bg-zinc-900' : config.dot}`}
            />
            {config.label}
          </button>
        )
      })}
    </div>
  )
}

export function LibraryDetail({
  item,
  categories,
  onBack,
  onUpdate,
  onDelete,
}: LibraryDetailProps) {
  const config = typeConfig[item.type]
  const [editing, setEditing] = useState(false)
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false)
  const [editTitle, setEditTitle] = useState(item.title)
  const [editCoreMessage, setEditCoreMessage] = useState(item.coreMessage)
  const [editCategory, setEditCategory] = useState(item.category)

  const handleSaveEdit = async () => {
    await onUpdate?.({
      title: editTitle,
      coreMessage: editCoreMessage,
      category: editCategory,
    })
    setEditing(false)
  }

  const handleCancelEdit = () => {
    setEditTitle(item.title)
    setEditCoreMessage(item.coreMessage)
    setEditCategory(item.category)
    setEditing(false)
  }

  const handleStatusChange = async (status: ContentStatus) => {
    await onUpdate?.({ status })
  }

  const handleDelete = async () => {
    await onDelete?.()
  }

  return (
    <div className="mx-auto max-w-2xl px-4 py-6 sm:px-6 lg:px-8">
      <div className="flex items-center justify-between mb-6">
        <button
          onClick={onBack}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-zinc-400 transition-colors hover:text-zinc-700 dark:text-zinc-500 dark:hover:text-zinc-200"
        >
          <ArrowLeft size={16} strokeWidth={1.5} />
          Back to Library
        </button>
        {onUpdate && (
          <div className="flex items-center gap-1">
            {editing ? (
              <>
                <button
                  onClick={handleSaveEdit}
                  className="inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-medium text-emerald-600 transition-colors hover:bg-emerald-50 dark:text-emerald-400 dark:hover:bg-emerald-950/30"
                >
                  <Check size={14} />
                  Save
                </button>
                <button
                  onClick={handleCancelEdit}
                  className="inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-medium text-zinc-400 transition-colors hover:bg-zinc-100 dark:hover:bg-zinc-800"
                >
                  <X size={14} />
                  Cancel
                </button>
              </>
            ) : (
              <>
                <button
                  onClick={() => setEditing(true)}
                  className="inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-medium text-zinc-400 transition-colors hover:bg-zinc-100 hover:text-zinc-700 dark:hover:bg-zinc-800 dark:hover:text-zinc-200"
                >
                  <Pencil size={14} />
                  Edit
                </button>
                {onDelete && (
                  <button
                    onClick={() => setShowDeleteConfirm(true)}
                    className="inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-medium text-zinc-400 transition-colors hover:bg-red-50 hover:text-red-600 dark:hover:bg-red-950/30 dark:hover:text-red-400"
                  >
                    <Trash2 size={14} />
                  </button>
                )}
              </>
            )}
          </div>
        )}
      </div>

      {/* Delete confirmation */}
      {showDeleteConfirm && (
        <div className="mb-6 rounded-xl border border-red-200 bg-red-50 p-4 dark:border-red-900/50 dark:bg-red-950/20">
          <p className="text-sm font-medium text-red-800 dark:text-red-300">
            Delete &ldquo;{item.title}&rdquo;?
          </p>
          <p className="mt-1 text-xs text-red-600 dark:text-red-400">
            This action cannot be undone.
          </p>
          <div className="mt-3 flex gap-2">
            <button
              onClick={handleDelete}
              className="rounded-lg bg-red-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-red-500"
            >
              Delete
            </button>
            <button
              onClick={() => setShowDeleteConfirm(false)}
              className="rounded-lg border border-red-200 px-3 py-1.5 text-xs font-medium text-red-700 hover:bg-red-100 dark:border-red-800 dark:text-red-300 dark:hover:bg-red-900/30"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      <div className="mb-8">
        <div className="flex flex-wrap items-center gap-2 mb-3">
          <span
            className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium ${config.classes}`}
          >
            <span className={`h-1.5 w-1.5 rounded-full ${config.dot}`} />
            {config.label}
          </span>
          <span className="text-xs text-zinc-300 dark:text-zinc-600">&middot;</span>
          <span
            className={`inline-flex items-center gap-1.5 text-xs font-medium ${statusConfig[item.status].classes}`}
          >
            <span className={`h-1.5 w-1.5 rounded-full ${statusConfig[item.status].dot}`} />
            {statusConfig[item.status].label}
          </span>
          <span className="text-xs text-zinc-300 dark:text-zinc-600">&middot;</span>
          {editing ? (
            <select
              value={editCategory}
              onChange={(e) => setEditCategory(e.target.value)}
              className="rounded-md border border-zinc-200 bg-white px-2 py-0.5 text-xs font-medium text-zinc-600 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-400"
            >
              {(categories ?? [item.category]).map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          ) : (
            <span className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
              {item.category}
            </span>
          )}
          {item.creator && (
            <>
              <span className="text-xs text-zinc-300 dark:text-zinc-600">&middot;</span>
              <span className="text-xs text-zinc-500 dark:text-zinc-400">by {item.creator}</span>
            </>
          )}
        </div>

        {editing ? (
          <>
            <input
              value={editTitle}
              onChange={(e) => setEditTitle(e.target.value)}
              className="w-full rounded-lg border border-zinc-200 bg-white px-3 py-2 text-2xl font-semibold tracking-tight text-zinc-900 outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-500/10 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100 sm:text-3xl"
            />
            <textarea
              value={editCoreMessage}
              onChange={(e) => setEditCoreMessage(e.target.value)}
              rows={3}
              className="mt-3 w-full resize-none rounded-lg border border-zinc-200 bg-white px-3 py-2 text-base leading-relaxed text-zinc-600 outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-500/10 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-400"
            />
          </>
        ) : (
          <>
            <h1 className="text-2xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-100 sm:text-3xl">
              {item.title}
            </h1>
            <p className="mt-3 text-base leading-relaxed text-zinc-600 dark:text-zinc-400">
              {item.coreMessage}
            </p>
          </>
        )}

        <div className="mt-4 flex flex-wrap items-center gap-2">
          {item.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-md bg-zinc-100 px-2 py-0.5 text-xs font-medium text-zinc-500 dark:bg-zinc-800 dark:text-zinc-400"
            >
              {tag}
            </span>
          ))}
          <span className="text-xs text-zinc-400 dark:text-zinc-500">
            {formatFullDate(item.createdAt)}
          </span>
        </div>
      </div>

      {/* Status workflow */}
      {onUpdate && (
        <section className="mb-8">
          <SectionHeader icon={Zap} title="Status" />
          <StatusWorkflow current={item.status} onStatusChange={handleStatusChange} />
        </section>
      )}

      <div className="h-px bg-zinc-150 dark:bg-zinc-800 mb-8" />

      {item.hooks.length > 0 && (
        <section className="mb-10">
          <SectionHeader icon={Zap} title="Hook Variations" count={item.hooks.length} />
          <div className="flex flex-col gap-2.5">
            {item.hooks.map((hook, i) => (
              <HookCard key={hook.id} hook={hook} index={i} />
            ))}
          </div>
        </section>
      )}

      {item.styleNotes.length > 0 && (
        <section className="mb-10">
          <SectionHeader icon={Eye} title="Style Notes" count={item.styleNotes.length} />
          <div className="rounded-xl border border-zinc-150 bg-white px-4 py-1 dark:border-zinc-800 dark:bg-zinc-900">
            <div className="divide-y divide-zinc-100 dark:divide-zinc-800">
              {item.styleNotes.map((note) => (
                <StyleNoteItem key={note.id} note={note} />
              ))}
            </div>
          </div>
        </section>
      )}

      {item.howThisApplies && (
        <section className="mb-10">
          <SectionHeader icon={Sparkles} title="How This Applies to You" />
          <div className="rounded-xl border border-emerald-200 bg-emerald-50/60 p-5 dark:border-emerald-800/50 dark:bg-emerald-950/30">
            <p className="text-sm leading-relaxed text-emerald-800 dark:text-emerald-300">
              {item.howThisApplies}
            </p>
          </div>
        </section>
      )}

      <section className="mb-10">
        <SectionHeader icon={MessageSquareQuote} title="Full Transcript" />
        <div className="rounded-xl border border-zinc-150 bg-zinc-50 p-5 dark:border-zinc-800 dark:bg-zinc-900/60">
          <p className="whitespace-pre-wrap font-mono text-sm leading-[1.8] text-zinc-600 dark:text-zinc-400">
            {item.transcript}
          </p>
        </div>
      </section>
    </div>
  )
}
