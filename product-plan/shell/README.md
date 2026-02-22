# Application Shell

## Overview

ContentVault uses a sidebar navigation pattern with a clean, minimal aesthetic. The sidebar provides persistent access to all sections and houses the user menu at the bottom. On mobile, the sidebar collapses into a fixed bottom tab bar.

## Navigation Items

- **Library** — Browse and search all content items
- **Content Intake** — Add new content (links, voice notes, bulk import)
- **Style Profile** — View extracted style patterns and taste fingerprint
- **Settings** — Manage categories, creators, and integrations

## Components

- `AppShell.tsx` — Main layout wrapper with sidebar (desktop) and bottom tab bar (mobile)
- `MainNav.tsx` — Sidebar navigation + bottom tab bar components
- `UserMenu.tsx` — User avatar with initials fallback and logout action

## Layout

- **Desktop:** Fixed 256px sidebar on the left with scrollable content area
- **Mobile:** Top bar with logo, content area, fixed bottom tab bar

## Props

The shell expects:
- `navigationItems` — Array of `{ label, href, isActive }` for navigation
- `user` — `{ name, avatarUrl? }` for the user menu
- `onNavigate` — Callback when user clicks a nav item
- `onLogout` — Callback when user clicks logout
