export type ContentType = 'idea' | 'inspiration' | 'archive'

export type ContentStatus = 'backlog' | 'in_progress' | 'confirmed' | 'done'

export type Category = 'AI' | 'Crypto' | 'Building' | 'Career' | 'Marketing' | 'Mindset'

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

  /** Called when the user clicks a content item row to view its detail */
  onSelectItem?: (itemId: string) => void

  /** Called when the user applies a filter */
  onFilterChange?: (filters: LibraryFilters) => void

  /** Called when the user types in the search bar */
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

  /** Called when the user navigates back to the library list */
  onBack?: () => void
}
