// =============================================================================
// UI Data Shapes — Combined Reference
//
// These types define the data that UI components expect to receive as props.
// They are a frontend contract, not a database schema. How you model, store,
// and fetch this data is an implementation decision.
// =============================================================================

// -----------------------------------------------------------------------------
// From: sections/library
// -----------------------------------------------------------------------------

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

export interface LibraryFilters {
  type?: ContentType | null
  status?: ContentStatus | null
  category?: Category | null
  tag?: string | null
}

// -----------------------------------------------------------------------------
// From: sections/content-intake
// -----------------------------------------------------------------------------

export type IntakeMode = 'idea' | 'inspiration'

export type ContentFormat = 'short-form' | 'long-form' | 'tweet' | 'article'

export type Platform = 'instagram' | 'youtube' | 'tiktok' | 'twitter'

export interface AIExpansionHook {
  text: string
  style: string
}

export interface AIExpansion {
  hooks: AIExpansionHook[]
  outline: string
  formatRecommendation: ContentFormat
  categoryRecommendation: string
}

export type InspirationContentType = 'video' | 'tweet' | 'article'

export interface InspirationEmbed {
  url: string
  creator: string
  title: string
  thumbnailUrl?: string
  platform: Platform
  contentType: InspirationContentType
  /** Text body for tweets or article excerpts — no transcription needed */
  textContent?: string
}

// -----------------------------------------------------------------------------
// From: sections/style-profile
// -----------------------------------------------------------------------------

export type SyncStatus = 'active' | 'paused' | 'error'

export interface LinkedAccount {
  id: string
  platform: Platform
  profileUrl: string
  displayName: string
  contentFormats: ContentFormat[]
  totalTranscribed: number
  lastSyncAt: string
  syncStatus: SyncStatus
  autoCaptureEnabled: boolean
  note?: string
}

export type SourceType = 'auto' | 'manual'

export interface CorpusStyleNotes {
  hookType: string
  hookText: string
  structure: string
  tone: string
  notablePatterns: string[]
}

export interface CorpusItem {
  id: string
  title: string
  format: ContentFormat
  platform: Platform
  sourceType: SourceType
  publishedAt: string
  transcribedAt: string
  /** Duration string for video/audio (e.g., "1:23"), null for text content */
  duration: string | null
  transcript: string
  styleNotes: CorpusStyleNotes
}

export type SyncHealth = 'all_active' | 'some_paused' | 'some_error'

export interface CorpusStats {
  total: number
  byFormat: Record<ContentFormat, number>
  lastSyncAt: string
  syncHealth: SyncHealth
}

export interface OpeningPattern {
  pattern: string
  percentage: number
}

export interface StyleFingerprint {
  format: ContentFormat
  itemsAnalyzed: number
  lastUpdatedAt: string | null
  openingPatterns: OpeningPattern[]
  averageLength: string | null
  structure: string | null
  topPhrases: string[]
  tone: string | null
  notes: string[]
}

export interface FavoriteCreator {
  id: string
  name: string
  platform: Platform
  inspirationCount: number
  topPatterns: string[]
  recentInspiration: {
    title: string
    savedAt: string
  }
}

export interface ThemeStat {
  topic: string
  percentage: number
}

export interface RecurringThemes {
  created: ThemeStat[]
  savedInspirations: ThemeStat[]
  overlap: string[]
}

export type StyleProfileTab = 'overview' | 'corpus' | 'creators' | 'themes'
