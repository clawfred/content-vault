# Milestone 2: Library

> **Provide alongside:** `product-overview.md`
> **Prerequisites:** Milestone 1 (Shell) complete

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
