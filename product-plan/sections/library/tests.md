# Test Specs: Library

These test specs are **framework-agnostic**. Adapt them to your testing setup (Jest, Vitest, Playwright, Cypress, React Testing Library, etc.).

## Overview

The Library displays all content items in a searchable, filterable table with a detail view. Tests should cover browsing, filtering, searching, navigation to detail, and empty states.

---

## User Flow Tests

### Flow 1: Browse and Select a Content Item

**Scenario:** User browses the library and opens a content item detail view.

#### Success Path

**Setup:**
- contentItems array with 5+ items of mixed types and statuses
- categories: ["AI", "Crypto", "Building"]
- tags: ["short-form", "long-form", "tutorial"]

**Steps:**
1. User sees the Library heading and item count ("X items in your content library")
2. User sees the table with columns: Title, Type, Status, Category, Tags, Date
3. User clicks on a content item row

**Expected Results:**
- [ ] Table renders all content items sorted by date (newest first)
- [ ] Each row shows title, core message preview, type badge, status indicator, category, tags, and relative date
- [ ] Clicking a row calls `onSelectItem` with the item's id

#### Detail View

**Setup:**
- Single ContentItem with hooks, style notes, transcript, howThisApplies, and creator

**Steps:**
1. User sees the detail page with all content sections
2. User clicks "Back to Library"

**Expected Results:**
- [ ] Shows type badge, status indicator, category, creator attribution
- [ ] Shows title and core message
- [ ] Shows tags and formatted date
- [ ] Hook variations displayed as numbered cards with style labels
- [ ] Style notes displayed as bulleted list with teal dots
- [ ] "How This Applies to You" section displayed in emerald callout card
- [ ] Transcript displayed in monospace font
- [ ] Clicking "Back to Library" calls `onBack`

---

### Flow 2: Filter Content

**Scenario:** User filters the library by type, status, category, or tag.

**Steps:**
1. User clicks the "Type" filter dropdown
2. User selects "Ideas"
3. User sees filtered results
4. User clicks the X on the active filter to clear it

**Expected Results:**
- [ ] Dropdown opens showing Ideas, Inspiration, Archive options
- [ ] Selecting "Ideas" filters table to only show idea-type items
- [ ] Active filter pill turns emerald with X clear button
- [ ] "Showing X of Y items" count appears below results
- [ ] Clicking X clears the filter and shows all items
- [ ] "Clear all" link appears when any filter is active
- [ ] Clicking "Clear all" resets all filters

---

### Flow 3: Search Content

**Scenario:** User searches across titles, transcripts, hooks, and style notes.

**Steps:**
1. User types "AI tools" in the search bar
2. User sees filtered results
3. User clicks X in the search bar to clear

**Expected Results:**
- [ ] Search input has placeholder "Search titles, transcripts, hooks..."
- [ ] Results filter in real-time as user types
- [ ] Search matches against title, coreMessage, transcript, hooks text, and style note observations
- [ ] Clicking X clears search and shows all items
- [ ] `onSearch` callback fires with the query string

---

## Empty State Tests

### No Content Items

**Setup:**
- contentItems is empty (`[]`)

**Expected Results:**
- [ ] Shows empty state with inbox icon
- [ ] Shows heading "Your library is empty"
- [ ] Shows text "Add your first piece of content to get started."

### No Filter Matches

**Setup:**
- contentItems has items, but active filter matches none

**Expected Results:**
- [ ] Shows empty state with inbox icon
- [ ] Shows heading "No content matches your filters"
- [ ] Shows text "Try adjusting your search or filters."

---

## Component Interaction Tests

### LibraryList

**Renders correctly:**
- [ ] Displays item count in header
- [ ] Desktop shows table layout (hidden on mobile)
- [ ] Mobile shows card layout (hidden on desktop)

**Mobile cards:**
- [ ] Each card shows title, core message, type badge, status, category, date, and tags
- [ ] Tapping a card calls `onSelectItem`

### FilterBar

- [ ] Search input with search icon and clear button
- [ ] Four filter dropdowns: Type, Status, Category, Tag
- [ ] Dropdowns close when clicking outside
- [ ] Only one dropdown open at a time

---

## Edge Cases

- [ ] Handles items with empty tags array (no tag pills rendered)
- [ ] Handles items with null creator (no "by" attribution shown)
- [ ] Handles items with null howThisApplies (section hidden on detail)
- [ ] Handles items with empty hooks array (hooks section hidden)
- [ ] Handles items with empty styleNotes array (style notes section hidden)
- [ ] Long titles truncate properly in table rows
- [ ] Relative dates display correctly: "Today", "Yesterday", "3d ago", "Jan 15"

---

## Accessibility Checks

- [ ] All interactive elements are keyboard accessible
- [ ] Filter dropdowns navigable with keyboard
- [ ] Search input has appropriate placeholder
- [ ] Table headers use semantic th elements
- [ ] Back button on detail page is focusable

---

## Sample Test Data

```typescript
const mockItem: ContentItem = {
  id: "test-1",
  title: "Why AI Tools Are Changing Everything",
  type: "idea",
  status: "backlog",
  category: "AI",
  tags: ["short-form", "tutorial"],
  creator: null,
  coreMessage: "AI tools are transforming how creators work",
  hooks: [
    { id: "h1", text: "Stop using AI wrong", style: "Contrarian" },
    { id: "h2", text: "3 AI tools that changed my workflow", style: "Listicle" }
  ],
  styleNotes: [
    { id: "s1", observation: "Opens with bold contrarian claim" }
  ],
  transcript: "So here's the thing about AI tools...",
  howThisApplies: "Your audience is already asking about AI tools.",
  createdAt: "2025-12-15T10:00:00Z"
};

const mockEmptyList: ContentItem[] = [];
```
