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

export interface ContentIntakeProps {
  /** Pre-filled transcript text (e.g., from a previous draft) */
  initialTranscript?: string

  /** Sample AI expansion to display in the preview */
  sampleExpansion?: AIExpansion

  /** Sample inspiration embed to display in the preview */
  sampleEmbed?: InspirationEmbed

  /** Called when the user starts recording */
  onStartRecording?: () => void

  /** Called when the user stops recording */
  onStopRecording?: () => void

  /** Called when a voice recording needs transcription. Returns the transcript text. */
  onTranscribe?: () => Promise<string> | string

  /** Called when the user clicks "Expand with AI" on their transcript */
  onExpandIdea?: (transcript: string) => Promise<AIExpansion> | AIExpansion

  /** Called when the user provides feedback and clicks "Regenerate" on the expansion */
  onRegenerateExpansion?: (transcript: string, feedback: string) => Promise<AIExpansion> | AIExpansion

  /** Called when the user submits an idea (transcript + optional expansion) */
  onSubmitIdea?: (transcript: string, expansion?: AIExpansion) => void

  /** Called when the user pastes a URL for inspiration (video, tweet, or article) */
  onResolveLink?: (url: string) => Promise<InspirationEmbed> | InspirationEmbed

  /** Called when the user submits an inspiration link with optional personal context */
  onSubmitInspiration?: (embed: InspirationEmbed, context?: string) => void
}
