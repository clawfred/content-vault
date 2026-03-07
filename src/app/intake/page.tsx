'use client'

import { useRouter } from 'next/navigation'
import { ContentIntake } from '@/components/content-intake'
import { sampleAIExpansion } from '@/lib/sample-data'
import { useVault } from '@/components/VaultProvider'
import type { ContentItem } from '@/types/library'
import type { AIExpansion, InspirationEmbed } from '@/types/content-intake'

function generateId(): string {
  return `ci_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`
}

export default function IntakePage() {
  const router = useRouter()
  const { addItem } = useVault()

  const handleSubmitIdea = async (transcript: string, expansion?: AIExpansion) => {
    const item: ContentItem = {
      id: generateId(),
      title: transcript.slice(0, 60) + (transcript.length > 60 ? '...' : ''),
      type: 'idea',
      status: 'backlog',
      category: expansion?.categoryRecommendation ?? 'AI',
      tags: expansion?.formatRecommendation ? [expansion.formatRecommendation] : [],
      creator: null,
      coreMessage: transcript.slice(0, 200),
      hooks: (expansion?.hooks ?? []).map((h, i) => ({
        id: `h_${Date.now()}_${i}`,
        text: h.text,
        style: h.style,
      })),
      styleNotes: [],
      transcript,
      howThisApplies: null,
      createdAt: new Date().toISOString(),
    }
    await addItem(item)
    router.push('/library')
  }

  const handleSubmitInspiration = async (embed: InspirationEmbed, context?: string) => {
    const item: ContentItem = {
      id: generateId(),
      title: embed.title,
      type: 'inspiration',
      status: 'backlog',
      category: 'AI',
      tags: [],
      creator: embed.creator,
      coreMessage: context ?? `Inspiration from ${embed.creator} on ${embed.platform}`,
      hooks: [],
      styleNotes: [],
      transcript: embed.textContent ?? '',
      howThisApplies: context ?? null,
      createdAt: new Date().toISOString(),
    }
    await addItem(item)
    router.push('/library')
  }

  return (
    <ContentIntake
      onStartRecording={() => console.log('[intake] start recording')}
      onStopRecording={() => console.log('[intake] stop recording')}
      onTranscribe={() =>
        "Okay so I've been playing with this idea of connecting an AI agent to Base through the Coinbase Developer Platform. Like, what if I could just tell Claude 'deploy a token contract with these parameters' and it actually does it?"
      }
      onExpandIdea={async () => {
        await new Promise((r) => setTimeout(r, 1500))
        return sampleAIExpansion
      }}
      onRegenerateExpansion={async () => {
        await new Promise((r) => setTimeout(r, 1200))
        return { ...sampleAIExpansion, hooks: [...sampleAIExpansion.hooks].reverse() }
      }}
      onSubmitIdea={handleSubmitIdea}
      onResolveLink={async (url: string) => {
        await new Promise((r) => setTimeout(r, 800))
        return {
          url,
          creator: 'Baxate Carter',
          title: 'You Should Be Using the Latest AI Tooling',
          thumbnailUrl: 'https://picsum.photos/seed/baxate/640/360',
          platform: 'instagram' as const,
          contentType: 'video' as const,
        }
      }}
      onSubmitInspiration={handleSubmitInspiration}
    />
  )
}
