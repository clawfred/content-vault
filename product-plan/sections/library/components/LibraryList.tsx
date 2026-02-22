import { useState, useMemo } from 'react'
import { Inbox } from 'lucide-react'
import type {
  LibraryProps,
  ContentItem,
  ContentType,
  ContentStatus,
  Category,
} from '../types'
import { FilterBar } from './FilterBar'

const typeConfig: Record<
  ContentType,
  { label: string; classes: string; dot: string }
> = {
  idea: {
    label: 'Idea',
    classes: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-400',
    dot: 'bg-emerald-500',
  },
  inspiration: {
    label: 'Inspiration',
    classes: 'bg-teal-50 text-teal-700 dark:bg-teal-950/40 dark:text-teal-400',
    dot: 'bg-teal-500',
  },
  archive: {
    label: 'Archive',
    classes: 'bg-zinc-100 text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400',
    dot: 'bg-zinc-400 dark:bg-zinc-500',
  },
}

const statusConfig: Record<
  ContentStatus,
  { label: string; classes: string; dot: string }
> = {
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
  done: {
    label: 'Done',
    classes: 'text-emerald-600 dark:text-emerald-400',
    dot: 'bg-emerald-500',
  },
}

function formatDate(iso: string): string {
  const d = new Date(iso)
  const now = new Date()
  const diff = now.getTime() - d.getTime()
  const days = Math.floor(diff / 86_400_000)

  if (days === 0) return 'Today'
  if (days === 1) return 'Yesterday'
  if (days < 7) return `${days}d ago`
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
}

function TypeBadge({ type }: { type: ContentType }) {
  const config = typeConfig[type]
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium ${config.classes}`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${config.dot}`} />
      {config.label}
    </span>
  )
}

function StatusIndicator({ status }: { status: ContentStatus }) {
  const config = statusConfig[status]
  return (
    <span className={`inline-flex items-center gap-1.5 whitespace-nowrap text-xs font-medium ${config.classes}`}>
      <span className={`h-1.5 w-1.5 shrink-0 rounded-full ${config.dot}`} />
      {config.label}
    </span>
  )
}

function TagPill({ tag }: { tag: string }) {
  return (
    <span className="rounded-md bg-zinc-100 px-2 py-0.5 text-xs font-medium text-zinc-500 dark:bg-zinc-800 dark:text-zinc-400">
      {tag}
    </span>
  )
}

function ContentRow({
  item,
  onSelect,
}: {
  item: ContentItem
  onSelect?: () => void
}) {
  return (
    <tr
      onClick={onSelect}
      className="group cursor-pointer border-b border-zinc-100 transition-colors hover:bg-emerald-50/40 dark:border-zinc-800/60 dark:hover:bg-emerald-950/20"
    >
      {/* Title */}
      <td className="py-3.5 pl-4 pr-3">
        <p className="text-sm font-medium text-zinc-900 group-hover:text-emerald-800 dark:text-zinc-100 dark:group-hover:text-emerald-300 transition-colors">
          {item.title}
        </p>
        <p className="mt-0.5 text-xs text-zinc-400 dark:text-zinc-500 line-clamp-1 max-w-md">
          {item.coreMessage}
        </p>
      </td>
      {/* Type */}
      <td className="hidden py-3.5 px-3 sm:table-cell">
        <TypeBadge type={item.type} />
      </td>
      {/* Status */}
      <td className="hidden py-3.5 px-3 md:table-cell">
        <StatusIndicator status={item.status} />
      </td>
      {/* Category */}
      <td className="hidden py-3.5 px-3 lg:table-cell">
        <span className="text-sm text-zinc-600 dark:text-zinc-400">
          {item.category}
        </span>
      </td>
      {/* Tags */}
      <td className="hidden py-3.5 px-3 xl:table-cell">
        <div className="flex flex-wrap gap-1">
          {item.tags.map((tag) => (
            <TagPill key={tag} tag={tag} />
          ))}
        </div>
      </td>
      {/* Date */}
      <td className="py-3.5 pl-3 pr-4 text-right">
        <span className="text-xs text-zinc-400 dark:text-zinc-500">
          {formatDate(item.createdAt)}
        </span>
      </td>
    </tr>
  )
}

function MobileCard({
  item,
  onSelect,
}: {
  item: ContentItem
  onSelect?: () => void
}) {
  return (
    <button
      onClick={onSelect}
      className="w-full rounded-xl border border-zinc-150 bg-white p-4 text-left transition-all hover:border-emerald-200 hover:shadow-sm active:scale-[0.99] dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-emerald-800"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          <p className="text-sm font-medium text-zinc-900 dark:text-zinc-100">
            {item.title}
          </p>
          <p className="mt-1 text-xs text-zinc-400 dark:text-zinc-500 line-clamp-2">
            {item.coreMessage}
          </p>
        </div>
        <TypeBadge type={item.type} />
      </div>
      <div className="mt-3 flex items-center gap-2 text-xs text-zinc-400 dark:text-zinc-500">
        <StatusIndicator status={item.status} />
        <span className="text-zinc-300 dark:text-zinc-600">·</span>
        <span>{item.category}</span>
        <span className="text-zinc-300 dark:text-zinc-600">·</span>
        <span>{formatDate(item.createdAt)}</span>
      </div>
      {item.tags.length > 0 && (
        <div className="mt-2.5 flex flex-wrap gap-1">
          {item.tags.map((tag) => (
            <TagPill key={tag} tag={tag} />
          ))}
        </div>
      )}
    </button>
  )
}

function EmptyState({ hasFilters }: { hasFilters: boolean }) {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center">
      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-zinc-100 dark:bg-zinc-800">
        <Inbox
          className="text-zinc-400 dark:text-zinc-500"
          size={24}
          strokeWidth={1.5}
        />
      </div>
      <p className="mt-4 text-sm font-medium text-zinc-600 dark:text-zinc-400">
        {hasFilters ? 'No content matches your filters' : 'Your library is empty'}
      </p>
      <p className="mt-1 text-xs text-zinc-400 dark:text-zinc-500">
        {hasFilters
          ? 'Try adjusting your search or filters.'
          : 'Add your first piece of content to get started.'}
      </p>
    </div>
  )
}

export function LibraryList({
  contentItems,
  categories,
  tags,
  onSelectItem,
  onFilterChange,
  onSearch,
}: LibraryProps) {
  const [searchQuery, setSearchQuery] = useState('')
  const [activeType, setActiveType] = useState<ContentType | null>(null)
  const [activeStatus, setActiveStatus] = useState<ContentStatus | null>(null)
  const [activeCategory, setActiveCategory] = useState<Category | null>(null)
  const [activeTag, setActiveTag] = useState<string | null>(null)

  const filteredItems = useMemo(() => {
    let items = contentItems

    if (activeType) {
      items = items.filter((i) => i.type === activeType)
    }
    if (activeStatus) {
      items = items.filter((i) => i.status === activeStatus)
    }
    if (activeCategory) {
      items = items.filter((i) => i.category === activeCategory)
    }
    if (activeTag) {
      items = items.filter((i) => i.tags.includes(activeTag))
    }
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase()
      items = items.filter(
        (i) =>
          i.title.toLowerCase().includes(q) ||
          i.coreMessage.toLowerCase().includes(q) ||
          i.transcript.toLowerCase().includes(q) ||
          i.hooks.some((h) => h.text.toLowerCase().includes(q)) ||
          i.styleNotes.some((s) => s.observation.toLowerCase().includes(q))
      )
    }

    return items.sort(
      (a, b) =>
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    )
  }, [contentItems, activeType, activeStatus, activeCategory, activeTag, searchQuery])

  const hasFilters = !!(activeType || activeStatus || activeCategory || activeTag || searchQuery)

  const handleTypeChange = (type: ContentType | null) => {
    setActiveType(type)
    onFilterChange?.({ type, status: activeStatus, category: activeCategory, tag: activeTag })
  }

  const handleStatusChange = (status: ContentStatus | null) => {
    setActiveStatus(status)
    onFilterChange?.({ type: activeType, status, category: activeCategory, tag: activeTag })
  }

  const handleCategoryChange = (category: Category | null) => {
    setActiveCategory(category)
    onFilterChange?.({ type: activeType, status: activeStatus, category, tag: activeTag })
  }

  const handleTagChange = (tag: string | null) => {
    setActiveTag(tag)
    onFilterChange?.({ type: activeType, status: activeStatus, category: activeCategory, tag })
  }

  const handleSearchChange = (query: string) => {
    setSearchQuery(query)
    onSearch?.(query)
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-6 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-xl font-semibold text-zinc-900 dark:text-zinc-100 tracking-tight sm:text-2xl">
          Library
        </h1>
        <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
          {contentItems.length} item{contentItems.length !== 1 && 's'} in your
          content library
        </p>
      </div>

      {/* Filters */}
      <FilterBar
        categories={categories}
        tags={tags}
        activeType={activeType}
        activeStatus={activeStatus}
        activeCategory={activeCategory}
        activeTag={activeTag}
        searchQuery={searchQuery}
        onTypeChange={handleTypeChange}
        onStatusChange={handleStatusChange}
        onCategoryChange={handleCategoryChange}
        onTagChange={handleTagChange}
        onSearchChange={handleSearchChange}
      />

      {/* Results */}
      {filteredItems.length === 0 ? (
        <EmptyState hasFilters={hasFilters} />
      ) : (
        <>
          {/* Desktop table */}
          <div className="mt-4 hidden sm:block">
            <div className="overflow-hidden rounded-xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-zinc-100 dark:border-zinc-800">
                    <th className="py-2.5 pl-4 pr-3 text-left text-xs font-medium uppercase tracking-wider text-zinc-400 dark:text-zinc-500">
                      Title
                    </th>
                    <th className="hidden py-2.5 px-3 text-left text-xs font-medium uppercase tracking-wider text-zinc-400 dark:text-zinc-500 sm:table-cell">
                      Type
                    </th>
                    <th className="hidden py-2.5 px-3 text-left text-xs font-medium uppercase tracking-wider text-zinc-400 dark:text-zinc-500 md:table-cell">
                      Status
                    </th>
                    <th className="hidden py-2.5 px-3 text-left text-xs font-medium uppercase tracking-wider text-zinc-400 dark:text-zinc-500 lg:table-cell">
                      Category
                    </th>
                    <th className="hidden py-2.5 px-3 text-left text-xs font-medium uppercase tracking-wider text-zinc-400 dark:text-zinc-500 xl:table-cell">
                      Tags
                    </th>
                    <th className="py-2.5 pl-3 pr-4 text-right text-xs font-medium uppercase tracking-wider text-zinc-400 dark:text-zinc-500">
                      Date
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {filteredItems.map((item) => (
                    <ContentRow
                      key={item.id}
                      item={item}
                      onSelect={() => onSelectItem?.(item.id)}
                    />
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Mobile cards */}
          <div className="mt-4 flex flex-col gap-2 sm:hidden">
            {filteredItems.map((item) => (
              <MobileCard
                key={item.id}
                item={item}
                onSelect={() => onSelectItem?.(item.id)}
              />
            ))}
          </div>

          {/* Result count */}
          {hasFilters && (
            <p className="mt-3 text-center text-xs text-zinc-400 dark:text-zinc-500">
              Showing {filteredItems.length} of {contentItems.length} items
            </p>
          )}
        </>
      )}
    </div>
  )
}
