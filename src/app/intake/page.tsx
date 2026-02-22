'use client'

import { ContentIntake } from '@/components/content-intake'
import { sampleAIExpansion } from '@/lib/sample-data'

export default function IntakePage() {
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
      onSubmitIdea={(transcript, expansion) => {
        console.log('[intake] submit idea', { transcript, expansion })
        alert('Idea added to library!')
      }}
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
      onSubmitInspiration={(embed, context) => {
        console.log('[intake] submit inspiration', { embed, context })
        alert('Inspiration submitted for processing!')
      }}
    />
  )
}
