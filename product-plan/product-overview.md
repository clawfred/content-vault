# ContentVault — Product Overview

## Summary

A personal content research library that gives your AI assistant real data about your taste, style, and ideas — so content suggestions come from what you actually care about, not generic AI knowledge. Every voice note, inspiring video, and past upload becomes reusable research that compounds over time.

## Planned Sections

1. **Library** — Unified content browser for searching, filtering, and browsing all content items across ideas, inspirations, and archive entries with category and format filters.
2. **Content Intake** — Interface for adding new content to the library — paste video links for transcription, submit voice note ideas, or bulk import past YouTube videos.
3. **Style Profile** — Aggregated view of your extracted style patterns, favorite creators, and recurring themes — the "taste fingerprint" your assistant uses to match ideas to your voice.
4. **Settings** — Category management, creator profiles, and integration configuration for connecting input sources.

## Product Entities

- **ContentItem** — A piece of content in the library. Can be an idea, inspiration, or archive entry. Contains source material, transcript, extracted analysis, and categorization.
- **Hook** — A hook variation generated for a content item — the opening line or angle designed to grab attention.
- **StyleNote** — A style observation extracted from a content item — pacing, phrases, delivery patterns, transitions.
- **Category** — A topic area for organizing content (e.g., AI, crypto, building, career, marketing, mindset).
- **Tag** — A format or metadata label applied to content items (e.g., short-form, long-form, demo-style, tutorial, story).
- **Creator** — A content creator whose work you find inspiring, linked to inspiration entries.

## Design System

**Colors:**
- Primary: emerald — buttons, links, key accents
- Secondary: teal — tags, highlights, secondary elements
- Neutral: zinc — backgrounds, text, borders

**Typography:**
- Heading: Inter
- Body: Inter
- Mono: JetBrains Mono

## Implementation Sequence

Build this product in milestones:

1. **Shell** — Set up design tokens and application shell (sidebar navigation, user menu, responsive layout)
2. **Library** — Content browser with filterable table and detail view
3. **Content Intake** — Input screen with voice recording, link intake, AI expansion
4. **Style Profile** — Style fingerprint dashboard with linked accounts, corpus library, creators, and themes

Each milestone has a dedicated instruction document in `product-plan/instructions/`.
