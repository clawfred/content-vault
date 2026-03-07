export type ContentType = 'idea' | 'inspiration' | 'archive'

export type ContentStatus = 'backlog' | 'in_progress' | 'confirmed' | 'done'

export type Category = string

export interface Hook {
  id: string
  text: string
  style: string
}

export interface StyleNote {
  id: string
  observation: string
}

export interface ContentItem {
  id: string
  title: string
  type: ContentType
  status: ContentStatus
  category: Category
  tags: string[]
  creator: string | null
  coreMessage: string
  hooks: Hook[]
  styleNotes: StyleNote[]
  transcript: string
  howThisApplies: string | null
  createdAt: string
}

export interface LibraryProps {
  contentItems: ContentItem[]
  categories: string[]
  tags: string[]
  onSelectItem?: (itemId: string) => void
  onFilterChange?: (filters: LibraryFilters) => void
  onSearch?: (query: string) => void
}

export interface LibraryFilters {
  type?: ContentType | null
  status?: ContentStatus | null
  category?: Category | null
  tag?: string | null
}

export interface LibraryDetailProps {
  item: ContentItem
  categories?: string[]
  onBack?: () => void
  onUpdate?: (updates: Partial<ContentItem>) => Promise<void>
  onDelete?: () => Promise<void>
}
