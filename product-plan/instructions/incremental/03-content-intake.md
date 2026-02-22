# Milestone 3: Content Intake

> **Provide alongside:** `product-overview.md`
> **Prerequisites:** Milestones 1-2 complete

---

## About This Handoff

**What you're receiving:**
- Finished UI designs (React components with full styling)
- Product requirements and user flow specifications
- Design system tokens (colors, typography)
- Sample data showing the shape of data components expect
- Test specs focused on user-facing behavior

**Your job:**
- Integrate these components into your application
- Wire up callback props to your routing and business logic
- Replace sample data with real data from your backend
- Implement loading, error, and empty states

The components are props-based — they accept data and fire callbacks. How you architect the backend, data layer, and business logic is up to you.

---

## Goal

Implement Content Intake — the single-purpose input screen for adding new content to the library.

## Overview

Content Intake supports two modes: **Idea** (default) for capturing thoughts via voice recording or text, and **Inspiration** for saving content from other creators via link. It uses a two-pane responsive layout with AI expansion on the right (desktop) or inline (mobile).

**Key Functionality:**
- Voice recording with live waveform visualization
- Transcript editing with fullscreen editor for mobile
- AI expansion generating hooks and script outlines
- Link resolution for videos, tweets, and articles
- Personal context notes for inspiration items
- Two-pane responsive layout (side-by-side desktop, stacked mobile)

## Components Provided

Copy the section components from `product-plan/sections/content-intake/components/`:

- `ContentIntake` — Main two-pane component with mode toggle and all input flows
- `VoiceRecorder` — Dark waveform audio recorder (uses ElevenLabs LiveWaveform)
- `AIExpansionCard` — AI-generated hooks and outline with regenerate feedback loop
- `FullscreenEditor` — Fixed overlay for fullscreen text editing

**Important:** The `VoiceRecorder` uses `LiveWaveform` from `@11labs/react`. You'll need to install this package or replace it with your own waveform visualization.

## Props Reference

**Callback props:**

| Callback | Triggered When |
|----------|---------------|
| `onStartRecording` | User taps the record button |
| `onStopRecording` | User taps the stop button |
| `onTranscribe` | Recording needs transcription (async) |
| `onExpandIdea` | User clicks "Expand with AI" (async) |
| `onRegenerateExpansion` | User provides feedback and clicks "Regenerate" (async) |
| `onSubmitIdea` | User clicks "Add to Library" |
| `onResolveLink` | User pastes a valid URL (async) |
| `onSubmitInspiration` | User clicks "Submit for Processing" |

## Expected User Flows

### Flow 1: Record and Submit an Idea

1. User taps the green record button
2. Waveform activates, timer starts counting
3. User taps stop, transcript appears in text area
4. User optionally edits the transcript
5. User clicks "Add to Library"
6. **Outcome:** New content item created in the library with status "backlog"

### Flow 2: Expand an Idea with AI

1. User has a transcript (recorded or typed)
2. User clicks "Expand with AI"
3. Loading skeleton appears, then AI expansion card shows hooks and outline
4. User provides feedback and clicks "Regenerate" for a new version
5. **Outcome:** Hooks and outline refine based on feedback

### Flow 3: Save Inspiration

1. User switches to Inspiration mode
2. User pastes a video, tweet, or article link
3. Embed preview auto-generates
4. User optionally adds personal context
5. User clicks "Submit for Processing"
6. **Outcome:** Link queued for background processing (transcription, analysis)

## Empty States

- **Idea mode, no transcript:** Right pane shows "AI Expansion" hint with description
- **Inspiration mode, no link:** Right pane shows "Your Context" hint with description
- **Submit buttons disabled** when required input is empty

## Testing

See `product-plan/sections/content-intake/tests.md` for UI behavior test specs.

## Files to Reference

- `product-plan/sections/content-intake/README.md` — Feature overview
- `product-plan/sections/content-intake/tests.md` — UI behavior test specs
- `product-plan/sections/content-intake/components/` — React components
- `product-plan/sections/content-intake/types.ts` — TypeScript interfaces
- `product-plan/sections/content-intake/sample-data.json` — Test data
- `product-plan/sections/content-intake/content-intake.png` — Visual reference

## Done When

- [ ] Mode toggle switches between Idea and Inspiration
- [ ] Voice recording works with real audio capture and transcription
- [ ] AI expansion generates hooks and outline from transcript
- [ ] Feedback/regenerate loop works
- [ ] Link resolution works for YouTube, Instagram, TikTok, Twitter
- [ ] Embed differentiates video (thumbnail) from text (tweet/article body)
- [ ] Personal context is optional and sent with inspiration submissions
- [ ] Empty state hints display on desktop right pane
- [ ] Fullscreen editor works on mobile
- [ ] Responsive two-pane layout (side-by-side desktop, stacked mobile)
- [ ] Matches the visual design (see screenshot)
