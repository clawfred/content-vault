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
  textContent?: string
}

export interface ContentIntakeProps {
  initialTranscript?: string
  sampleExpansion?: AIExpansion
  sampleEmbed?: InspirationEmbed
  onStartRecording?: () => void
  onStopRecording?: () => void
  onTranscribe?: () => Promise<string> | string
  onExpandIdea?: (transcript: string) => Promise<AIExpansion> | AIExpansion
  onRegenerateExpansion?: (
    transcript: string,
    feedback: string,
  ) => Promise<AIExpansion> | AIExpansion
  onSubmitIdea?: (transcript: string, expansion?: AIExpansion) => void
  onResolveLink?: (url: string) => Promise<InspirationEmbed> | InspirationEmbed
  onSubmitInspiration?: (embed: InspirationEmbed, context?: string) => void
}
