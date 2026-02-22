# UI Data Shapes

These types define the shape of data that the UI components expect to receive as props. They represent the **frontend contract** — what the components need to render correctly.

How you model, store, and fetch this data on the backend is an implementation decision. You may combine, split, or extend these types to fit your architecture.

## Entities

- **ContentItem** — A piece of content in the library (idea, inspiration, or archive entry) (used in: library)
- **Hook** — A hook variation generated for a content item (used in: library)
- **StyleNote** — A style observation extracted from a content item (used in: library)
- **AIExpansion** — AI-generated hooks and script outline from a transcript (used in: content-intake)
- **InspirationEmbed** — Resolved metadata from a pasted link (used in: content-intake)
- **LinkedAccount** — A connected social media account for auto-transcription (used in: style-profile)
- **CorpusItem** — A transcribed piece of content in the style corpus (used in: style-profile)
- **StyleFingerprint** — Extracted style patterns per content format (used in: style-profile)
- **FavoriteCreator** — A creator auto-populated from saved inspirations (used in: style-profile)
- **RecurringThemes** — Topic breakdown for created vs saved content (used in: style-profile)

## Per-Section Types

Each section includes its own `types.ts` with the full interface definitions:

- `sections/library/types.ts`
- `sections/content-intake/types.ts`
- `sections/style-profile/types.ts`

## Combined Reference

See `overview.ts` for all entity types aggregated in one file.
