# Test Specs: Content Intake

These test specs are **framework-agnostic**. Adapt them to your testing setup.

## Overview

Content Intake is a single-purpose input screen with two modes: Idea (voice + text) and Inspiration (link + context). Tests should cover mode switching, recording flow, AI expansion, link resolution, and submission.

---

## User Flow Tests

### Flow 1: Submit an Idea via Voice Recording

**Scenario:** User records a voice note, reviews the transcript, and submits.

#### Success Path

**Steps:**
1. User sees "Idea" mode active by default with the mode toggle
2. User taps the record button (green circle with mic icon)
3. Waveform activates, timer starts counting
4. User taps the stop button (dark circle with square icon)
5. Transcript text appears in the textarea
6. User edits the transcript
7. User clicks "Add to Library"

**Expected Results:**
- [ ] Mode toggle shows "Idea" as active (white bg, shadow)
- [ ] Record button is centered, green with mic icon
- [ ] Tapping record calls `onStartRecording`, button changes to dark with square
- [ ] Timer increments every second in "M:SS" format
- [ ] Tapping stop calls `onStopRecording`, then `onTranscribe`
- [ ] Transcript from `onTranscribe` populates the textarea
- [ ] Textarea is editable
- [ ] "Add to Library" button is disabled when transcript is empty
- [ ] Clicking "Add to Library" calls `onSubmitIdea` with transcript text

### Flow 2: Expand an Idea with AI

**Scenario:** User writes/records an idea, then uses AI to expand it.

**Steps:**
1. User has text in the transcript textarea
2. User clicks "Expand with AI" button
3. Loading skeleton appears
4. AI expansion card appears with hooks and outline
5. User types feedback and clicks "Regenerate"

**Expected Results:**
- [ ] "Expand with AI" button appears when transcript has content
- [ ] Button disappears and skeleton shows during loading
- [ ] AI expansion card shows hooks with numbered badges and style labels
- [ ] Script outline shown in monospace font
- [ ] Format and category recommendations shown as badges
- [ ] Feedback input and "Regenerate" button appear at bottom
- [ ] "Regenerate" disabled when feedback is empty
- [ ] Pressing Enter in feedback field also triggers regeneration
- [ ] `onRegenerateExpansion` called with transcript and feedback

### Flow 3: Submit Inspiration (Video)

**Scenario:** User pastes a YouTube video link.

**Steps:**
1. User clicks "Inspiration" in the mode toggle
2. User pastes a YouTube URL
3. Embed preview appears with thumbnail
4. User optionally adds context text
5. User clicks "Submit for Processing"

**Expected Results:**
- [ ] Mode switches to Inspiration, showing URL input
- [ ] Input placeholder reads "Paste a link — video, tweet, or article..."
- [ ] Pasting a valid URL calls `onResolveLink`
- [ ] Loading spinner appears while resolving
- [ ] Video embed shows: thumbnail image, title overlay, creator name, platform badge
- [ ] "Submit for Processing" enabled after embed resolves
- [ ] `onSubmitInspiration` called with embed and optional context

### Flow 4: Submit Inspiration (Tweet/Article)

**Scenario:** User pastes a tweet or article link.

**Steps:**
1. User pastes a Twitter URL
2. Text embed preview appears

**Expected Results:**
- [ ] Text embed shows: creator name, platform badge, text content body
- [ ] No thumbnail section (video-only feature)
- [ ] Text content displayed in body with whitespace preserved

---

## Empty State Tests

### Idea Mode — No Transcript

**Setup:**
- initialTranscript is empty

**Expected Results:**
- [ ] Textarea shows placeholder "Your idea will appear here after recording, or type it out..."
- [ ] "Add to Library" button is disabled (opacity-30)
- [ ] Desktop right pane shows "AI Expansion" hint with description

### Inspiration Mode — No Link

**Setup:**
- No URL entered

**Expected Results:**
- [ ] URL input is empty with placeholder
- [ ] "Submit for Processing" button is disabled
- [ ] Desktop right pane shows "Your Context" hint with description

---

## Component Interaction Tests

### Mode Toggle

- [ ] "Idea" active by default with white bg and shadow
- [ ] Clicking "Inspiration" switches mode, "Inspiration" gets active styling
- [ ] Clicking "Idea" switches back
- [ ] Icons change weight: active=2.2, inactive=1.5

### VoiceRecorder

- [ ] Idle state: light zinc background, static waveform, green record button
- [ ] Recording state: dark background, animated emerald waveform, dark stop button
- [ ] Timer resets to "0:00" when recording starts
- [ ] Compact variant has smaller dimensions

### FullscreenEditor

- [ ] Opens as fixed overlay covering entire screen
- [ ] Shows title in header
- [ ] X button and checkmark button both close the editor
- [ ] Textarea auto-focuses with cursor at end
- [ ] Character count shown in footer
- [ ] Body scroll is locked while open

### AIExpansionCard

- [ ] Shows "AI Expansion" header with sparkle icon
- [ ] Hooks numbered with emerald circles
- [ ] Each hook shows text in quotes and style badge
- [ ] Script outline in monospace
- [ ] Regeneration overlay with blur when loading

---

## Edge Cases

- [ ] Very long transcript doesn't break layout
- [ ] URL that fails to resolve shows no embed (graceful handling)
- [ ] Multiple rapid recordings don't create race conditions in timer
- [ ] Switching modes preserves state in each mode
- [ ] Fullscreen editor preserves text when opened and closed
- [ ] Context section on mobile is collapsible via chevron toggle

---

## Accessibility Checks

- [ ] Mode toggle buttons are keyboard accessible
- [ ] Record/stop button has clear visual distinction
- [ ] Textarea labels are implied by placeholder
- [ ] "Expand with AI" and submit buttons show disabled state clearly
- [ ] Fullscreen editor traps focus appropriately

---

## Sample Test Data

```typescript
const mockExpansion: AIExpansion = {
  hooks: [
    { text: "Stop building in public the wrong way", style: "Contrarian" },
    { text: "I wasted 6 months building in public. Here's what I'd do differently", style: "Personal story" },
    { text: "The building in public playbook nobody talks about", style: "Authority" }
  ],
  outline: "1. Hook — Challenge the common approach\n2. Context — Share your experience\n3. Framework — Present the better way\n4. Examples — Show proof\n5. CTA — Invite engagement",
  formatRecommendation: "short-form",
  categoryRecommendation: "Building"
};

const mockVideoEmbed: InspirationEmbed = {
  url: "https://youtube.com/watch?v=abc123",
  creator: "Greg Isenberg",
  title: "How to Build a $10M SaaS in 2025",
  thumbnailUrl: "https://img.youtube.com/vi/abc123/maxresdefault.jpg",
  platform: "youtube",
  contentType: "video"
};

const mockTweetEmbed: InspirationEmbed = {
  url: "https://twitter.com/naval/status/123456",
  creator: "Naval",
  title: "Thread on leverage",
  platform: "twitter",
  contentType: "tweet",
  textContent: "Code and media are permissionless leverage. They're the leverage behind the newly rich."
};
```
