# ContentVault — Complete Implementation Instructions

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

## Testing

Each section includes a `tests.md` file with UI behavior test specs. These are **framework-agnostic** — adapt them to your testing setup.

**For each section:**
1. Read `product-plan/sections/[section-id]/tests.md`
2. Write tests for key user flows (success and failure paths)
3. Implement the feature to make tests pass
4. Refactor while keeping tests green

---

## Product Overview

A personal content research library that gives your AI assistant real data about your taste, style, and ideas — so content suggestions come from what you actually care about, not generic AI knowledge.

**Sections:** Library → Content Intake → Style Profile → Settings

**Design System:** emerald (primary), teal (secondary), zinc (neutral), Inter + JetBrains Mono

**Entities:** ContentItem, Hook, StyleNote, Category, Tag, Creator, LinkedAccount, CorpusItem, StyleFingerprint, FavoriteCreator, RecurringThemes

---

# Milestone 1: Shell

> **Provide alongside:** `product-overview.md`
> **Prerequisites:** None

## Goal

Set up the design tokens and application shell — the persistent chrome that wraps all sections.

## What to Implement

### 1. Design Tokens

Configure your styling system with these tokens:

- See `product-plan/design-system/tokens.css` for CSS custom properties
- See `product-plan/design-system/tailwind-colors.md` for Tailwind configuration
- See `product-plan/design-system/fonts.md` for Google Fonts setup

**Colors:** emerald (primary), teal (secondary), zinc (neutral)
**Fonts:** Inter (headings + body), JetBrains Mono (code/technical)

### 2. Application Shell

Copy the shell components from `product-plan/shell/components/` to your project:

- `AppShell.tsx` — Main layout wrapper with sidebar and bottom tab bar
- `MainNav.tsx` — Sidebar navigation + mobile bottom tab bar
- `UserMenu.tsx` — User avatar with initials fallback and logout

**Wire Up Navigation:**

Connect navigation to your routing:

- **Library** → `/library` — Browse and search all content items
- **Content Intake** → `/intake` — Add new content (links, voice notes)
- **Style Profile** → `/style-profile` — View style patterns and taste fingerprint
- **Settings** → `/settings` — Manage categories, creators, integrations

**User Menu:**

The user menu expects:
- User name
- Avatar URL (optional — falls back to initials)
- Logout callback

## Files to Reference

- `product-plan/design-system/` — Design tokens
- `product-plan/shell/README.md` — Shell design intent
- `product-plan/shell/components/` — Shell React components

## Done When

- [ ] Design tokens are configured (emerald, teal, zinc + Inter, JetBrains Mono)
- [ ] Shell renders with sidebar navigation (desktop) and bottom tab bar (mobile)
- [ ] Navigation links to correct routes
- [ ] User menu shows user info with initials fallback
- [ ] Responsive on mobile (top bar + bottom tab bar)

---

# Milestone 2: Library

> **Provide alongside:** `product-overview.md`
> **Prerequisites:** Milestone 1 (Shell) complete

## Goal

Implement the Library — the unified content browser for searching, filtering, and browsing all content items.

## Overview

The Library displays all content items — ideas, inspirations, and archive entries — in a filterable, searchable table. Each item has a production status (Backlog → In Progress → Confirmed → Done) tracking its lifecycle. Clicking a row navigates to a full detail page showing hooks, style notes, transcript, and a personalized "How This Applies" section.

**Key Functionality:**
- Browse all content items in a table with search and multi-filter support
- Filter by Type (idea/inspiration/archive), Status, Category, and Tags
- Full-text search across titles, transcripts, hooks, and style notes
- Detail view with hook variations, style notes, transcript, and "How This Applies" callout
- Mobile-responsive card layout

## Components Provided

Copy the section components from `product-plan/sections/library/components/`:

- `LibraryList` — Main table/card view with search, filters, and empty states
- `LibraryDetail` — Full detail page for a single content item
- `FilterBar` — Search input + filter dropdown pills

## Props Reference

**Data props:**

```typescript
interface LibraryProps {
  contentItems: ContentItem[]
  categories: string[]
  tags: string[]
}

interface LibraryDetailProps {
  item: ContentItem
}
```

**Callback props:**

| Callback | Triggered When |
|----------|---------------|
| `onSelectItem` | User clicks a content item row (receives item id) |
| `onFilterChange` | User applies or clears any filter |
| `onSearch` | User types in the search bar |
| `onBack` | User clicks "Back to Library" on detail page |

## Expected User Flows

### Flow 1: Browse and View Content

1. User sees the Library with all content items listed
2. User clicks on a content item row
3. **Outcome:** Detail page opens showing title, hooks, style notes, transcript, and "How This Applies" section

### Flow 2: Filter Content

1. User clicks a filter dropdown (Type, Status, Category, or Tag)
2. User selects a filter option
3. **Outcome:** Table filters to matching items, showing "X of Y items" count

### Flow 3: Search Content

1. User types a query in the search bar
2. **Outcome:** Results filter across titles, transcripts, hooks, and style notes

## Empty States

- **No content yet:** Shows "Your library is empty" with "Add your first piece of content to get started."
- **No filter matches:** Shows "No content matches your filters" with "Try adjusting your search or filters."

## Testing

See `product-plan/sections/library/tests.md` for UI behavior test specs.

## Files to Reference

- `product-plan/sections/library/README.md` — Feature overview
- `product-plan/sections/library/tests.md` — UI behavior test specs
- `product-plan/sections/library/components/` — React components
- `product-plan/sections/library/types.ts` — TypeScript interfaces
- `product-plan/sections/library/sample-data.json` — Test data
- `product-plan/sections/library/library-list.png` — Visual reference (list view)
- `product-plan/sections/library/library-detail.png` — Visual reference (detail view)

## Done When

- [ ] LibraryList renders with real data from your backend
- [ ] Search filters across titles, transcripts, hooks, and style notes
- [ ] All four filter dropdowns work correctly
- [ ] Clicking a row navigates to the detail page
- [ ] Detail page shows all content sections (hooks, notes, transcript, applies)
- [ ] Empty states display properly when no records or no filter matches
- [ ] Mobile card layout works correctly
- [ ] Matches the visual design (see screenshots)

---

# Milestone 3: Content Intake

> **Provide alongside:** `product-overview.md`
> **Prerequisites:** Milestones 1-2 complete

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

---

# Milestone 4: Style Profile

> **Provide alongside:** `product-overview.md`
> **Prerequisites:** Milestones 1-3 complete

## Goal

Implement the Style Profile — the user's content DNA built from their linked social accounts.

## Overview

The Style Profile auto-transcribes content from linked accounts, extracts style patterns per format, and surfaces a running summary the AI uses as context. It features four tabs: Overview (stats + accounts + fingerprint), Corpus Library (filterable table with side panel), Favorite Creators (card grid), and Recurring Themes (bar charts with overlap).

**Key Functionality:**
- Link social accounts by pasting profile URLs
- View sync status, corpus stats, and per-format style fingerprints
- Browse full corpus with search, filters, and side panel transcript viewer
- Manual content upload (weighted higher in style summary)
- Favorite creators auto-populated from saved inspirations
- Recurring themes with "Content Edge" overlap analysis

## Components Provided

Copy the section components from `product-plan/sections/style-profile/components/`:

- `StyleProfile` — Main container with 4-tab navigation
- `OverviewTab` — Stats dashboard, linked accounts, style fingerprint card
- `CorpusTab` — Filterable table with side panel for transcripts and style notes
- `CreatorsTab` — Two-column creator cards with patterns
- `ThemesTab` — Topic bar charts with overlap "Content Edge" callout

## Props Reference

**Data props:**

```typescript
interface StyleProfileProps {
  linkedAccounts: LinkedAccount[]
  corpusStats: CorpusStats
  styleFingerprints: StyleFingerprint[]
  corpusItems: CorpusItem[]
  favoriteCreators: FavoriteCreator[]
  recurringThemes: RecurringThemes
}
```

**Callback props:**

| Callback | Triggered When |
|----------|---------------|
| `onLinkAccount` | User pastes a profile URL and clicks "Link" |
| `onToggleAutoCapture` | User toggles auto-capture for an account |
| `onRemoveAccount` | User removes a linked account |
| `onUploadContent` | User uploads content manually |
| `onDeleteCorpusItem` | User deletes a corpus item |
| `onEditStyleNotes` | User edits style notes on a corpus item |
| `onUpdatePatternWeight` | User marks a pattern to emphasize or ignore |
| `onRemoveCreator` | User removes a favorite creator |

## Expected User Flows

### Flow 1: Link and Manage Accounts

1. User pastes a YouTube profile URL and clicks "Link"
2. Account appears in the linked accounts list
3. User expands the account row to toggle auto-capture or remove
4. **Outcome:** Account syncs and starts auto-transcribing content

### Flow 2: Browse Style Fingerprint

1. User views the Overview tab with stats dashboard
2. User switches between format tabs (Short-form, Long-form, Tweets, Articles)
3. User sees opening patterns, average length, structure, phrases, and tone per format
4. **Outcome:** User understands their style patterns per content format

### Flow 3: Browse Corpus Library

1. User switches to "Corpus Library" tab
2. User filters by source (auto/manual) or format
3. User clicks a row to open the side panel
4. User reads transcript and style notes, navigates with up/down arrows
5. **Outcome:** User can review any transcribed piece and its extracted patterns

### Flow 4: Discover Content Edge

1. User switches to "Themes" tab
2. User sees topics they create about vs topics they save inspiration about
3. User sees the "Content Edge" section showing overlap
4. **Outcome:** User identifies topics where creation and inspiration intersect

## Empty States

- **No favorite creators:** Shows "No favorite creators yet" with hint to save inspirations
- **No themes detected:** Shows "No themes detected yet" with hint to add more content
- **No corpus filter matches:** Shows "No items match your filters."
- **Empty fingerprint format:** Shows "No [format] content analyzed yet" with hint

## Testing

See `product-plan/sections/style-profile/tests.md` for UI behavior test specs.

## Files to Reference

- `product-plan/sections/style-profile/README.md` — Feature overview
- `product-plan/sections/style-profile/tests.md` — UI behavior test specs
- `product-plan/sections/style-profile/components/` — React components
- `product-plan/sections/style-profile/types.ts` — TypeScript interfaces
- `product-plan/sections/style-profile/sample-data.json` — Test data
- `product-plan/sections/style-profile/style-profile.png` — Visual reference

## Done When

- [ ] Four-tab navigation works correctly
- [ ] Account linking, toggle, and removal work
- [ ] Corpus stats dashboard shows real data
- [ ] Style fingerprint shows per-format patterns
- [ ] Corpus library table with search, filters, and side panel
- [ ] Side panel supports keyboard navigation (up/down/ESC)
- [ ] Manual upload works with file picker
- [ ] Creator cards show platform badges and patterns
- [ ] Theme bar charts render with correct data
- [ ] "Content Edge" overlap section works
- [ ] All empty states display properly
- [ ] Responsive on mobile (scrollable tabs, card lists, fullscreen panel)
- [ ] Matches the visual design (see screenshot)
