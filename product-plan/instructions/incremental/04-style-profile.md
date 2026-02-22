# Milestone 4: Style Profile

> **Provide alongside:** `product-overview.md`
> **Prerequisites:** Milestones 1-3 complete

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
