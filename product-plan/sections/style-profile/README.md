# Style Profile

## Overview

The Style Profile is the user's content DNA — a living fingerprint built from their linked social accounts. The app auto-transcribes all content on a rolling cadence, extracts style patterns per format (short-form, long-form, tweets, articles), and surfaces a running summary that the AI uses as context when expanding new ideas.

## User Flows

- Link a new social account by pasting a profile URL
- View sync status and corpus stats on the Overview tab
- Browse the style fingerprint card with per-format tabs
- View full style summary or edit/emphasize/ignore specific patterns
- Browse the full corpus library with filters (platform, format, auto vs manual)
- View a transcript + auto-extracted style notes in a slide-out side panel
- Manually upload content (weighted higher in the running summary)
- Delete individual corpus items
- Browse favorite creators auto-populated from saved inspirations
- View recurring themes across corpus and saved inspirations
- Remove a linked account or pause auto-capture

## Design Decisions

- Four-tab layout: Overview (default), Corpus Library, Favorite Creators, Recurring Themes
- Style fingerprint card with per-format tabs (emerald underline indicator)
- Opening patterns as horizontal bars with percentages
- Linked accounts as expandable rows with toggle/remove actions
- Corpus library uses side panel (slide-in, keyboard nav, ESC to close, up/down arrows)
- Manual uploads get a pin icon and higher weight
- Creators use platform-colored badges (red=YouTube, pink=Instagram, etc.)
- Themes use two-column bar charts (emerald for created, teal for saved)
- "Content Edge" overlap callout in emerald

## Data Shapes

**Entities:** LinkedAccount, CorpusItem, CorpusStyleNotes, CorpusStats, StyleFingerprint, OpeningPattern, FavoriteCreator, RecurringThemes, ThemeStat

## Visual Reference

See `screenshot.png` for the target UI design.

## Components Provided

- `StyleProfile` — Main container with 4-tab navigation
- `OverviewTab` — Stats dashboard, linked accounts, style fingerprint card
- `CorpusTab` — Filterable table with side panel for transcripts
- `CreatorsTab` — Two-column creator cards with patterns and recent inspiration
- `ThemesTab` — Topic bar charts with overlap "Content Edge" callout

## Callback Props

| Callback | Triggered When |
|----------|---------------|
| `onLinkAccount` | User pastes a profile URL to link |
| `onToggleAutoCapture` | User toggles auto-capture for an account |
| `onRemoveAccount` | User removes a linked account |
| `onUploadContent` | User uploads content manually |
| `onDeleteCorpusItem` | User deletes a corpus item |
| `onEditStyleNotes` | User edits style notes on a corpus item |
| `onUpdatePatternWeight` | User marks a pattern to emphasize or ignore |
| `onRemoveCreator` | User removes a favorite creator |
