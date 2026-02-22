export type ContentFormat = 'short-form' | 'long-form' | 'tweet' | 'article'

export type Platform = 'instagram' | 'youtube' | 'tiktok' | 'twitter'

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

export interface StyleProfileProps {
  linkedAccounts: LinkedAccount[]
  corpusStats: CorpusStats
  styleFingerprints: StyleFingerprint[]
  corpusItems: CorpusItem[]
  favoriteCreators: FavoriteCreator[]
  recurringThemes: RecurringThemes
  onLinkAccount?: (profileUrl: string) => void
  onToggleAutoCapture?: (accountId: string, enabled: boolean) => void
  onRemoveAccount?: (accountId: string) => void
  onUploadContent?: (file: File) => void
  onDeleteCorpusItem?: (itemId: string) => void
  onEditStyleNotes?: (itemId: string, notes: CorpusStyleNotes) => void
  onUpdatePatternWeight?: (
    format: ContentFormat,
    pattern: string,
    action: 'emphasize' | 'ignore' | 'default',
  ) => void
  onRemoveCreator?: (creatorId: string) => void
}
