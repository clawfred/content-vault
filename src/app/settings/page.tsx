'use client'

import { useState, useRef } from 'react'
import { Plus, X, Download, Upload, Trash2, Tag, FolderOpen, Database, Info } from 'lucide-react'
import { useVault } from '@/components/VaultProvider'

function SectionCard({
  icon: Icon,
  title,
  description,
  children,
}: {
  icon: typeof Tag
  title: string
  description: string
  children: React.ReactNode
}) {
  return (
    <div className="rounded-xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900">
      <div className="border-b border-zinc-100 px-5 py-4 dark:border-zinc-800">
        <div className="flex items-center gap-2.5">
          <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-zinc-100 dark:bg-zinc-800">
            <Icon size={14} className="text-zinc-500 dark:text-zinc-400" />
          </div>
          <div>
            <h2 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">{title}</h2>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">{description}</p>
          </div>
        </div>
      </div>
      <div className="p-5">{children}</div>
    </div>
  )
}

function ChipEditor({
  items,
  onAdd,
  onRemove,
  placeholder,
}: {
  items: string[]
  onAdd: (item: string) => void
  onRemove: (item: string) => void
  placeholder: string
}) {
  const [input, setInput] = useState('')

  const handleAdd = () => {
    const trimmed = input.trim()
    if (!trimmed || items.includes(trimmed)) return
    onAdd(trimmed)
    setInput('')
  }

  return (
    <div>
      <div className="flex flex-wrap gap-2 mb-3">
        {items.map((item) => (
          <span
            key={item}
            className="group inline-flex items-center gap-1.5 rounded-lg bg-zinc-100 px-2.5 py-1 text-sm font-medium text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300"
          >
            {item}
            <button
              onClick={() => onRemove(item)}
              className="flex h-4 w-4 items-center justify-center rounded-full text-zinc-400 transition-colors hover:bg-zinc-200 hover:text-zinc-600 dark:hover:bg-zinc-700 dark:hover:text-zinc-200"
            >
              <X size={10} />
            </button>
          </span>
        ))}
      </div>
      <div className="flex gap-2">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleAdd()}
          placeholder={placeholder}
          className="flex-1 rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm text-zinc-700 outline-none transition-all focus:border-emerald-400 focus:ring-2 focus:ring-emerald-500/10 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-300"
        />
        <button
          onClick={handleAdd}
          disabled={!input.trim()}
          className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-3 py-2 text-sm font-medium text-white transition-colors hover:bg-emerald-500 disabled:opacity-30 disabled:cursor-not-allowed"
        >
          <Plus size={14} />
          Add
        </button>
      </div>
    </div>
  )
}

export default function SettingsPage() {
  const { data, loading, setCategories, setTags, exportData, importData, clearData } = useVault()
  const [showClearConfirm, setShowClearConfirm] = useState(false)
  const [importStatus, setImportStatus] = useState<'idle' | 'success' | 'error'>('idle')
  const fileInputRef = useRef<HTMLInputElement>(null)

  if (loading || !data) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="h-5 w-5 animate-spin rounded-full border-2 border-emerald-500 border-t-transparent" />
      </div>
    )
  }

  const handleExport = async () => {
    const json = await exportData()
    const blob = new Blob([json], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `content-vault-backup-${new Date().toISOString().slice(0, 10)}.json`
    a.click()
    URL.revokeObjectURL(url)
  }

  const handleImport = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    try {
      const text = await file.text()
      await importData(text)
      setImportStatus('success')
      setTimeout(() => setImportStatus('idle'), 3000)
    } catch {
      setImportStatus('error')
      setTimeout(() => setImportStatus('idle'), 3000)
    }
    if (fileInputRef.current) fileInputRef.current.value = ''
  }

  const handleClear = async () => {
    await clearData()
    setShowClearConfirm(false)
  }

  return (
    <div className="mx-auto max-w-2xl px-4 py-6 sm:px-6 lg:px-8">
      <div className="mb-8">
        <h1 className="text-xl font-semibold text-zinc-900 dark:text-zinc-100 tracking-tight sm:text-2xl">
          Settings
        </h1>
        <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
          Manage your categories, tags, and data.
        </p>
      </div>

      <div className="space-y-6">
        {/* Categories */}
        <SectionCard
          icon={FolderOpen}
          title="Categories"
          description="Organize your content with custom categories."
        >
          <ChipEditor
            items={data.categories}
            onAdd={(cat) => setCategories([...data.categories, cat])}
            onRemove={(cat) => setCategories(data.categories.filter((c) => c !== cat))}
            placeholder="New category name..."
          />
        </SectionCard>

        {/* Tags */}
        <SectionCard icon={Tag} title="Tags" description="Label your content with custom tags.">
          <ChipEditor
            items={data.tags}
            onAdd={(tag) => setTags([...data.tags, tag])}
            onRemove={(tag) => setTags(data.tags.filter((t) => t !== tag))}
            placeholder="New tag name..."
          />
        </SectionCard>

        {/* Data Management */}
        <SectionCard
          icon={Database}
          title="Data Management"
          description="Export, import, or reset your ContentVault data."
        >
          <div className="space-y-4">
            <div className="flex flex-col gap-3 sm:flex-row">
              <button
                onClick={handleExport}
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-zinc-200 px-4 py-2.5 text-sm font-medium text-zinc-700 transition-colors hover:bg-zinc-50 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800"
              >
                <Download size={14} />
                Export as JSON
              </button>
              <button
                onClick={() => fileInputRef.current?.click()}
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-zinc-200 px-4 py-2.5 text-sm font-medium text-zinc-700 transition-colors hover:bg-zinc-50 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800"
              >
                <Upload size={14} />
                Import from JSON
              </button>
              <input
                ref={fileInputRef}
                type="file"
                accept=".json"
                onChange={handleImport}
                className="hidden"
              />
            </div>

            {importStatus === 'success' && (
              <p className="text-sm font-medium text-emerald-600 dark:text-emerald-400">
                Data imported successfully.
              </p>
            )}
            {importStatus === 'error' && (
              <p className="text-sm font-medium text-red-600 dark:text-red-400">
                Failed to import. Make sure the file is a valid ContentVault export.
              </p>
            )}

            <div className="h-px bg-zinc-100 dark:bg-zinc-800" />

            {showClearConfirm ? (
              <div className="rounded-lg border border-red-200 bg-red-50 p-4 dark:border-red-900/50 dark:bg-red-950/20">
                <p className="text-sm font-medium text-red-800 dark:text-red-300">
                  Clear all data? This removes all content items, accounts, and corpus items.
                </p>
                <p className="mt-1 text-xs text-red-600 dark:text-red-400">
                  Categories and tags will be reset to defaults. This cannot be undone.
                </p>
                <div className="mt-3 flex gap-2">
                  <button
                    onClick={handleClear}
                    className="rounded-lg bg-red-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-red-500"
                  >
                    Clear Everything
                  </button>
                  <button
                    onClick={() => setShowClearConfirm(false)}
                    className="rounded-lg border border-red-200 px-3 py-1.5 text-xs font-medium text-red-700 hover:bg-red-100 dark:border-red-800 dark:text-red-300 dark:hover:bg-red-900/30"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            ) : (
              <button
                onClick={() => setShowClearConfirm(true)}
                className="inline-flex items-center gap-2 text-sm font-medium text-red-500 transition-colors hover:text-red-600 dark:text-red-400 dark:hover:text-red-300"
              >
                <Trash2 size={14} />
                Clear all data
              </button>
            )}
          </div>
        </SectionCard>

        {/* About */}
        <SectionCard icon={Info} title="About" description="ContentVault version and info.">
          <div className="space-y-2 text-sm text-zinc-600 dark:text-zinc-400">
            <p>
              <span className="font-medium text-zinc-900 dark:text-zinc-100">ContentVault</span>{' '}
              v0.1.0
            </p>
            <p>
              Your personal content research library. Build your taste fingerprint, save
              inspirations, and expand ideas — all in your voice.
            </p>
            <p className="text-xs text-zinc-400 dark:text-zinc-500">
              {data.contentItems.length} content items &middot; {data.corpusItems.length} corpus
              items &middot; {data.linkedAccounts.length} linked accounts
            </p>
          </div>
        </SectionCard>
      </div>
    </div>
  )
}
