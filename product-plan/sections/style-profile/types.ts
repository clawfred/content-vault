/* ── Shared types (also defined in content-intake/types.ts) ── */

export type ContentFormat = 'short-form' | 'long-form' | 'tweet' | 'article'

export type Platform = 'instagram' | 'youtube' | 'tiktok' | 'twitter'

/* ── Linked Accounts ── */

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

/* ── Corpus ── */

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

/* ── Style Fingerprint ── */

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

/* ── Favorite Creators ── */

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

/* ── Recurring Themes ── */

export interface ThemeStat {
  topic: string
  percentage: number
}

export interface RecurringThemes {
  created: ThemeStat[]
  savedInspirations: ThemeStat[]
  overlap: string[]
}

/* ── Props ── */

export type StyleProfileTab = 'overview' | 'corpus' | 'creators' | 'themes'

export interface StyleProfileProps {
  linkedAccounts: LinkedAccount[]
  corpusStats: CorpusStats
  styleFingerprints: StyleFingerprint[]
  corpusItems: CorpusItem[]
  favoriteCreators: FavoriteCreator[]
  recurringThemes: RecurringThemes

  /** Called when the user pastes a profile URL to link a new account */
  onLinkAccount?: (profileUrl: string) => void

  /** Called when the user toggles auto-capture for an account */
  onToggleAutoCapture?: (accountId: string, enabled: boolean) => void

  /** Called when the user removes a linked account */
  onRemoveAccount?: (accountId: string) => void

  /** Called when the user uploads content manually */
  onUploadContent?: (file: File) => void

  /** Called when the user deletes a corpus item */
  onDeleteCorpusItem?: (itemId: string) => void

  /** Called when the user edits style notes on a corpus item */
  onEditStyleNotes?: (itemId: string, notes: CorpusStyleNotes) => void

  /** Called when the user marks a pattern to emphasize or ignore */
  onUpdatePatternWeight?: (format: ContentFormat, pattern: string, action: 'emphasize' | 'ignore' | 'default') => void

  /** Called when the user removes a favorite creator */
  onRemoveCreator?: (creatorId: string) => void
}
