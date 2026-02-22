# Test Specs: Style Profile

These test specs are **framework-agnostic**. Adapt them to your testing setup.

## Overview

The Style Profile has four tabs: Overview (stats + linked accounts + fingerprint), Corpus Library (filterable table with side panel), Favorite Creators (card grid), and Recurring Themes (bar charts). Tests should cover tab navigation, account management, corpus browsing, and theme visualization.

---

## User Flow Tests

### Flow 1: Link a New Account

**Scenario:** User links a social media account.

**Steps:**
1. User navigates to Overview tab (default)
2. User sees linked accounts section
3. User pastes a profile URL in the input
4. User clicks "Link" button

**Expected Results:**
- [ ] Input shows placeholder "Paste profile URL to link..."
- [ ] "Link" button is disabled when input is empty
- [ ] Clicking "Link" calls `onLinkAccount` with the URL
- [ ] Input clears after linking
- [ ] Pressing Enter in the input also triggers linking

### Flow 2: Manage a Linked Account

**Scenario:** User expands an account row and toggles auto-capture.

**Steps:**
1. User clicks on a linked account row
2. Row expands showing controls
3. User clicks "Auto-capture on/off" toggle
4. User clicks "Remove"

**Expected Results:**
- [ ] Clicking row expands to show note (if any), toggle, and remove button
- [ ] Clicking expanded row collapses it
- [ ] Sync status badge shows: Active (emerald), Paused (amber), Error (red)
- [ ] Account shows platform name, display name, content formats, item count
- [ ] Toggle shows ToggleRight (emerald) when enabled, ToggleLeft when disabled
- [ ] Clicking toggle calls `onToggleAutoCapture` with account id and new state
- [ ] Clicking "Remove" calls `onRemoveAccount` with account id

### Flow 3: Browse Style Fingerprint

**Scenario:** User switches between format tabs in the fingerprint card.

**Steps:**
1. User sees style fingerprint card on Overview tab
2. User clicks different format tabs (Short-form, Long-form, Tweets, Articles)
3. User clicks "View full summary" to expand notes

**Expected Results:**
- [ ] Active tab has emerald text and underline indicator
- [ ] Each tab shows item count badge if > 0
- [ ] Opening patterns show as horizontal bars with percentages
- [ ] Quick stats show average length and structure
- [ ] Signature phrases displayed as pill badges
- [ ] Tone shown in teal accent card
- [ ] "View full summary" expands/collapses additional notes
- [ ] Empty format tab shows "No [format] content analyzed yet"

### Flow 4: Browse Corpus Library

**Scenario:** User filters corpus and opens a side panel.

**Steps:**
1. User switches to "Corpus Library" tab
2. User types in search field
3. User selects a source filter (Auto-captured / Manual uploads)
4. User selects a format filter
5. User clicks eye icon or row to open side panel
6. User navigates with up/down arrows
7. User presses ESC to close panel

**Expected Results:**
- [ ] Search filters by title
- [ ] Source dropdown filters by auto/manual
- [ ] Format dropdown filters by short-form/long-form/tweet/article
- [ ] Upload button triggers file picker
- [ ] Item count updates with filter results
- [ ] Clicking row or eye icon opens side panel on right
- [ ] Side panel shows: title, metadata, full transcript, style notes
- [ ] Style notes show hook type (badge), hook text, structure, tone, patterns
- [ ] Up/down arrow keys navigate to prev/next item in filtered list
- [ ] ESC key closes the panel
- [ ] Panel header has up/down/close buttons
- [ ] Delete button in panel footer calls `onDeleteCorpusItem`
- [ ] Manual items show pin icon and "Manual upload" label

### Flow 5: View Recurring Themes

**Scenario:** User views topic breakdown on Themes tab.

**Steps:**
1. User switches to "Themes" tab
2. User sees two columns of bar charts
3. User sees the "Content Edge" overlap section

**Expected Results:**
- [ ] Left column: "Topics You Create About" with emerald bars
- [ ] Right column: "Topics You Save Inspiration About" with teal bars
- [ ] Each bar shows topic name, filled bar, and percentage
- [ ] Overlap section shows topics that appear in both columns
- [ ] "Your Content Edge" header with zap icon
- [ ] Description text explains overlap significance
- [ ] Overlap topics displayed as emerald pill badges

---

## Empty State Tests

### No Favorite Creators

**Setup:**
- favoriteCreators is empty (`[]`)

**Expected Results:**
- [ ] Shows star icon in circle
- [ ] Shows heading "No favorite creators yet"
- [ ] Shows text "Save inspirations from creators to see them here."

### No Recurring Themes

**Setup:**
- recurringThemes.created and recurringThemes.savedInspirations are both empty

**Expected Results:**
- [ ] Shows trending icon in circle
- [ ] Shows heading "No themes detected yet"
- [ ] Shows text "Add more content and inspirations to uncover your content patterns."

### No Corpus Items Matching Filters

**Setup:**
- corpusItems has items, but filters match none

**Expected Results:**
- [ ] Shows "No items match your filters."

### Empty Fingerprint Format

**Setup:**
- StyleFingerprint for a format has itemsAnalyzed: 0

**Expected Results:**
- [ ] Shows "No [format] content analyzed yet."
- [ ] Shows hint to link account or upload content

---

## Component Interaction Tests

### Tab Navigation

- [ ] Four tabs: Overview, Corpus Library, Creators, Themes
- [ ] Active tab has emerald background
- [ ] Mobile tabs scroll horizontally
- [ ] Tab icons visible, labels hidden on mobile (except "Corpus" shows "Corpus" not "Corpus Library")

### OverviewTab

- [ ] Stats card shows total count (large number) and per-format breakdown
- [ ] Last sync time shown as relative time
- [ ] Linked accounts are expandable/collapsible

### CorpusTab

- [ ] Desktop shows table, mobile shows card list
- [ ] Side panel pushes table content (md:pr-[380px])
- [ ] Manual items have amber badge with pin icon
- [ ] Auto items have zinc badge with checkmark icon

### CreatorsTab

- [ ] Two-column grid on desktop, single column on mobile
- [ ] Platform badges use distinct colors: YouTube=red, Instagram=pink, TikTok=zinc, Twitter=sky
- [ ] Remove button appears on hover (opacity-0 → group-hover:opacity-100)
- [ ] Recent inspiration shows title and relative time

---

## Edge Cases

- [ ] Handles account with no note (note field hidden)
- [ ] Handles corpus item with null duration (shows "—" dash)
- [ ] Handles fingerprint with empty topPhrases (phrases section hidden)
- [ ] Handles fingerprint with null tone (tone card hidden)
- [ ] Handles fingerprint with empty notes (expand button hidden)
- [ ] Very long transcript doesn't break side panel layout
- [ ] Keyboard navigation wraps correctly at list boundaries

---

## Accessibility Checks

- [ ] Tab buttons are keyboard accessible
- [ ] Side panel close with ESC is keyboard-friendly
- [ ] Account expand/collapse is keyboard accessible
- [ ] Upload button triggers native file picker
- [ ] Filter selects use native select elements

---

## Sample Test Data

```typescript
const mockAccount: LinkedAccount = {
  id: "acc-1",
  platform: "youtube",
  profileUrl: "https://youtube.com/@keremgurel",
  displayName: "keremgurel",
  contentFormats: ["short-form", "long-form"],
  totalTranscribed: 42,
  lastSyncAt: "2025-12-20T14:00:00Z",
  syncStatus: "active",
  autoCaptureEnabled: true,
  note: "Primary channel — all videos since 2023"
};

const mockCorpusItem: CorpusItem = {
  id: "corpus-1",
  title: "Why I Switched to Building in Public",
  format: "short-form",
  platform: "youtube",
  sourceType: "auto",
  publishedAt: "2025-12-10T10:00:00Z",
  transcribedAt: "2025-12-11T02:00:00Z",
  duration: "0:58",
  transcript: "Building in public changed everything for me...",
  styleNotes: {
    hookType: "Personal reveal",
    hookText: "I was building in stealth mode for 2 years. Here's why I stopped.",
    structure: "Hook → Story → Lesson → CTA",
    tone: "Conversational, slightly vulnerable",
    notablePatterns: ["Direct address", "Numbered lists"]
  }
};

const mockCreator: FavoriteCreator = {
  id: "creator-1",
  name: "Greg Isenberg",
  platform: "youtube",
  inspirationCount: 8,
  topPatterns: ["Interview format", "Whiteboard breakdowns", "Revenue reveals"],
  recentInspiration: {
    title: "How to Build a $10M SaaS",
    savedAt: "2025-12-18T09:00:00Z"
  }
};

const mockThemes: RecurringThemes = {
  created: [
    { topic: "AI & Automation", percentage: 35 },
    { topic: "Building in Public", percentage: 25 },
    { topic: "SaaS", percentage: 20 }
  ],
  savedInspirations: [
    { topic: "AI & Automation", percentage: 40 },
    { topic: "Creator Economy", percentage: 22 },
    { topic: "SaaS", percentage: 18 }
  ],
  overlap: ["AI & Automation", "SaaS"]
};
```
