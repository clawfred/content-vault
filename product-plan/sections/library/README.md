# Library

## Overview

The Library is the core browsing interface for ContentVault. It displays all content items — ideas, inspirations, and archive entries — in a filterable, searchable table inspired by Linear's issue list but with a warmer, more inviting aesthetic. Each item has a production status tracking its lifecycle from idea to published content. Clicking a row navigates to a full detail page.

## User Flows

- Browse all content items in a table with columns: Title, Type, Status, Category, Tags, Date
- Filter content by Type, Status, Category, and Tags using dropdown pills
- Search across titles, transcripts, hooks, and style notes
- Click a row to navigate to a full detail page
- View detail page with hooks, style notes, transcript, and "How This Applies" section
- Navigate back to the table from the detail page

## Design Decisions

- Desktop uses a full table layout; mobile uses card-based list
- Type badges use emerald (idea), teal (inspiration), zinc (archive)
- Status uses dot + label: zinc (backlog), amber (in progress), blue (confirmed), emerald (done)
- Filter pills turn emerald when active with clear (X) button
- Empty state shows different messages for "no content" vs "no filter matches"
- Detail page uses monospaced font for transcript display

## Data Shapes

**Entities:** ContentItem, Hook, StyleNote, LibraryFilters

## Visual Reference

See `screenshot.png` for the target UI design.

## Components Provided

- `LibraryList` — Main table/card view with search, filters, and empty states
- `LibraryDetail` — Full detail page for a single content item
- `FilterBar` — Search input + filter dropdown pills

## Callback Props

| Callback | Triggered When |
|----------|---------------|
| `onSelectItem` | User clicks a content item row to view its detail |
| `onFilterChange` | User applies or clears a filter |
| `onSearch` | User types in the search bar |
| `onBack` | User navigates back from detail to list |
