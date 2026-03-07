# ContentVault — Next Features to Ship

## Current State

Milestones 1–4 are complete: Shell, Library, Content Intake, and Style Profile are all built with sample data. The app is a fully navigable frontend prototype with no backend, no persistence, no tests, and a stub Settings page. Everything runs on hardcoded mock data from `src/lib/sample-data.ts`.

---

## What to Ship Next (Priority Order)

### 1. Local Persistence with a Data Layer

**Why now:** The app is unusable beyond a demo — nothing saves. Every page reload resets to sample data. Until data persists, no other feature matters.

**What to build:**

- Add a lightweight local data store (localStorage or IndexedDB via a lib like Dexie)
- Create a `src/lib/store.ts` data access layer with CRUD operations for ContentItems
- Seed the store with sample data on first launch
- Wire up Library, Content Intake, and Style Profile to read/write from the store instead of importing `sample-data.ts`
- Content submitted via Intake actually appears in the Library
- Deleting / updating items from Library detail view

**Ship signal:** User can add an idea via Intake, navigate to Library, and see it there. Survives page reload.

---

### 2. Settings Page (Complete Milestone 4)

**Why now:** It's the last planned section and it's a stub. Rounding it out completes the original product scope.

**What to build:**

- Category management: view, add, edit, delete custom categories
- Tag management: same CRUD for tags
- Profile section: display name, avatar placeholder
- Data management: export library as JSON, import from JSON, clear all data
- About section with version info

**Ship signal:** User can add a custom category in Settings and use it when filtering in Library.

---

### 3. Content Item CRUD from Library

**Why now:** Users need to manage their content once it's in the library — edit titles, change status, delete items. The detail view is read-only.

**What to build:**

- Edit mode on LibraryDetail: inline editing of title, core message, category, tags, status
- Delete item with confirmation dialog
- Status workflow buttons (e.g., "Move to In Progress", "Mark Done")
- Bulk actions from library list: multi-select + delete / change status

**Ship signal:** User can change an item's status from "backlog" to "confirmed" and delete items they don't want.

---

### 4. Automated Tests

**Why now:** There are detailed test specs in the product plan but zero tests. Before adding more complexity, lock in the existing behavior. The CI pipeline already has a test step placeholder.

**What to build:**

- Install Vitest + React Testing Library
- Implement tests from `product-plan/sections/library/tests.md`
- Implement tests from `product-plan/sections/content-intake/tests.md`
- Implement tests from `product-plan/sections/style-profile/tests.md`
- Add test command to CI pipeline

**Ship signal:** `pnpm test` passes with coverage of all major user flows.

---

### 5. Real Voice Recording + Transcription

**Why now:** Voice input is a core differentiator ("voice note ideas") but the recorder UI is wired to a hardcoded string. Even a browser-native implementation would unlock real use.

**What to build:**

- Wire VoiceRecorder to the MediaRecorder API for actual audio capture
- Integrate a transcription service (Whisper API, Deepgram, or browser SpeechRecognition as MVP)
- Show transcription progress/loading state
- Allow editing the transcript before submitting

**Ship signal:** User records a real voice note, sees it transcribed, and submits it to their library.

---

## Not Yet (Defer)

These are valuable but premature without the above:

- **AI Expansion with real LLM** — needs persistence first so expansions are saved
- **Social account linking** — needs a backend/auth system
- **Multi-user / auth** — this is a personal tool, single-user is fine for now
- **Mobile app / PWA** — responsive web works, native can wait
- **Import from YouTube / social** — needs API integrations and backend processing

---

## Recommended First Sprint

Ship **#1 (Local Persistence)** and **#2 (Settings Page)** together. This completes the original product vision and makes the app actually usable as a personal tool. Everything else builds on having real data persistence.
