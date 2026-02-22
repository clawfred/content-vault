# Content Intake

## Overview

A single-purpose input screen for adding new content to the library. Supports two modes via a toggle: **Idea** (default) for capturing your own thoughts via voice recording or text, and **Inspiration** for saving content from other creators via link (video, tweet, or article). Uses a two-pane responsive layout with AI expansion on the right.

## User Flows

- Toggle between Idea and Inspiration mode
- (Idea) Tap record, speak, tap stop — transcript appears in text area
- (Idea) Edit transcript text, expand to fullscreen editor on mobile
- (Idea) Click "Expand with AI" to generate hooks and script outline
- (Idea) Provide feedback and click "Regenerate" for a new expansion
- (Idea) Click "Add to Library" to submit
- (Inspiration) Paste a video URL, tweet link, or article link
- (Inspiration) Review the auto-generated embed preview (video thumbnail or text content)
- (Inspiration) Optionally add personal context via voice recording or text
- (Inspiration) Click "Submit for Processing"

## Design Decisions

- Two-pane layout: input on left, AI expansion/context on right (stacks on mobile)
- Voice recorder uses dark background when recording, light zinc when idle
- ElevenLabs LiveWaveform canvas for audio visualization (processing={false} when idle)
- Mode toggle uses direct bg-white on active button (not absolute positioning)
- Fullscreen editor overlay for mobile text editing (locks body scroll)
- Embed card differentiates video (thumbnail) from text content (tweet/article body)
- Loading skeleton mimics the AI expansion card structure

## Data Shapes

**Entities:** AIExpansion, AIExpansionHook, InspirationEmbed

## Visual Reference

See `screenshot.png` for the target UI design.

## Components Provided

- `ContentIntake` — Main two-pane component with mode toggle, all input flows
- `VoiceRecorder` — Apple Voice Memos-inspired dark waveform recorder
- `AIExpansionCard` — Displays AI-generated hooks and script outline with regenerate
- `FullscreenEditor` — Fixed overlay for fullscreen text editing on mobile

## Callback Props

| Callback | Triggered When |
|----------|---------------|
| `onStartRecording` | User starts voice recording |
| `onStopRecording` | User stops voice recording |
| `onTranscribe` | Recording needs transcription |
| `onExpandIdea` | User clicks "Expand with AI" |
| `onRegenerateExpansion` | User provides feedback and clicks "Regenerate" |
| `onSubmitIdea` | User submits an idea to the library |
| `onResolveLink` | User pastes a URL for inspiration |
| `onSubmitInspiration` | User submits an inspiration with optional context |

## Important Note

The `VoiceRecorder` component uses `LiveWaveform` from ElevenLabs. In the exported version, you'll need to install `@11labs/react` or replace it with your own waveform visualization.
