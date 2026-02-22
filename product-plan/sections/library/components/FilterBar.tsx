import { useState, useRef, useEffect } from 'react'
import { Search, X, ChevronDown } from 'lucide-react'
import type { ContentType, ContentStatus, Category } from '../types'

interface FilterBarProps {
  categories: string[]
  tags: string[]
  activeType: ContentType | null
  activeStatus: ContentStatus | null
  activeCategory: Category | null
  activeTag: string | null
  searchQuery: string
  onTypeChange?: (type: ContentType | null) => void
  onStatusChange?: (status: ContentStatus | null) => void
  onCategoryChange?: (category: Category | null) => void
  onTagChange?: (tag: string | null) => void
  onSearchChange?: (query: string) => void
}

const typeOptions: { value: ContentType; label: string }[] = [
  { value: 'idea', label: 'Ideas' },
  { value: 'inspiration', label: 'Inspiration' },
  { value: 'archive', label: 'Archive' },
]

const statusOptions: { value: ContentStatus; label: string }[] = [
  { value: 'backlog', label: 'Backlog' },
  { value: 'in_progress', label: 'In Progress' },
  { value: 'confirmed', label: 'Confirmed' },
  { value: 'done', label: 'Done' },
]

function FilterDropdown<T extends string>({
  label,
  value,
  options,
  onChange,
}: {
  label: string
  value: T | null
  options: { value: T; label: string }[]
  onChange: (value: T | null) => void
}) {
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('mousedown', handleClick)
    return () => document.removeEventListener('mousedown', handleClick)
  }, [])

  const activeLabel = options.find((o) => o.value === value)?.label

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen(!open)}
        className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-sm font-medium transition-colors ${
          value
            ? 'border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-400'
            : 'border-zinc-200 bg-white text-zinc-600 hover:border-zinc-300 hover:text-zinc-800 dark:border-zinc-700 dark:bg-zinc-800/50 dark:text-zinc-400 dark:hover:border-zinc-600 dark:hover:text-zinc-200'
        }`}
      >
        {activeLabel || label}
        {value ? (
          <X
            size={14}
            strokeWidth={2}
            className="cursor-pointer"
            onClick={(e) => {
              e.stopPropagation()
              onChange(null)
              setOpen(false)
            }}
          />
        ) : (
          <ChevronDown size={14} strokeWidth={2} />
        )}
      </button>

      {open && (
        <div className="absolute left-0 top-full z-20 mt-1.5 min-w-[160px] rounded-lg border border-zinc-200 bg-white py-1 shadow-lg dark:border-zinc-700 dark:bg-zinc-800">
          {options.map((option) => (
            <button
              key={option.value}
              onClick={() => {
                onChange(option.value === value ? null : option.value)
                setOpen(false)
              }}
              className={`flex w-full items-center px-3 py-2 text-left text-sm transition-colors ${
                option.value === value
                  ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-400'
                  : 'text-zinc-700 hover:bg-zinc-50 dark:text-zinc-300 dark:hover:bg-zinc-700/50'
              }`}
            >
              {option.label}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

export function FilterBar({
  categories,
  tags,
  activeType,
  activeStatus,
  activeCategory,
  activeTag,
  searchQuery,
  onTypeChange,
  onStatusChange,
  onCategoryChange,
  onTagChange,
  onSearchChange,
}: FilterBarProps) {
  const categoryOptions = categories.map((c) => ({ value: c as Category, label: c }))
  const tagOptions = tags.map((t) => ({ value: t, label: t }))
  const hasActiveFilters = activeType || activeStatus || activeCategory || activeTag

  return (
    <div className="space-y-3">
      {/* Search */}
      <div className="relative">
        <Search
          className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-400 dark:text-zinc-500"
          size={18}
          strokeWidth={1.5}
        />
        <input
          type="text"
          placeholder="Search titles, transcripts, hooks..."
          value={searchQuery}
          onChange={(e) => onSearchChange?.(e.target.value)}
          className="w-full rounded-xl border border-zinc-200 bg-white py-2.5 pl-10 pr-4 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-emerald-300 focus:outline-none focus:ring-2 focus:ring-emerald-100 dark:border-zinc-700 dark:bg-zinc-800/50 dark:text-zinc-100 dark:placeholder:text-zinc-500 dark:focus:border-emerald-700 dark:focus:ring-emerald-900/30"
        />
        {searchQuery && (
          <button
            onClick={() => onSearchChange?.('')}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-600 dark:text-zinc-500 dark:hover:text-zinc-300"
          >
            <X size={16} strokeWidth={2} />
          </button>
        )}
      </div>

      {/* Filter pills */}
      <div className="flex flex-wrap items-center gap-2">
        <FilterDropdown
          label="Type"
          value={activeType}
          options={typeOptions}
          onChange={(v) => onTypeChange?.(v)}
        />
        <FilterDropdown
          label="Status"
          value={activeStatus}
          options={statusOptions}
          onChange={(v) => onStatusChange?.(v)}
        />
        <FilterDropdown
          label="Category"
          value={activeCategory}
          options={categoryOptions}
          onChange={(v) => onCategoryChange?.(v)}
        />
        <FilterDropdown
          label="Tag"
          value={activeTag}
          options={tagOptions}
          onChange={(v) => onTagChange?.(v)}
        />

        {hasActiveFilters && (
          <button
            onClick={() => {
              onTypeChange?.(null)
              onStatusChange?.(null)
              onCategoryChange?.(null)
              onTagChange?.(null)
            }}
            className="text-xs font-medium text-zinc-400 hover:text-zinc-600 dark:text-zinc-500 dark:hover:text-zinc-300 transition-colors"
          >
            Clear all
          </button>
        )}
      </div>
    </div>
  )
}
