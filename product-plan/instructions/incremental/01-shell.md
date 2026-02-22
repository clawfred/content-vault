# Milestone 1: Shell

> **Provide alongside:** `product-overview.md`
> **Prerequisites:** None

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

Set up the design tokens and application shell — the persistent chrome that wraps all sections.

## What to Implement

### 1. Design Tokens

Configure your styling system with these tokens:

- See `product-plan/design-system/tokens.css` for CSS custom properties
- See `product-plan/design-system/tailwind-colors.md` for Tailwind configuration
- See `product-plan/design-system/fonts.md` for Google Fonts setup

**Colors:** emerald (primary), teal (secondary), zinc (neutral)
**Fonts:** Inter (headings + body), JetBrains Mono (code/technical)

### 2. Application Shell

Copy the shell components from `product-plan/shell/components/` to your project:

- `AppShell.tsx` — Main layout wrapper with sidebar and bottom tab bar
- `MainNav.tsx` — Sidebar navigation + mobile bottom tab bar
- `UserMenu.tsx` — User avatar with initials fallback and logout

**Wire Up Navigation:**

Connect navigation to your routing:

- **Library** → `/library` — Browse and search all content items
- **Content Intake** → `/intake` — Add new content (links, voice notes)
- **Style Profile** → `/style-profile` — View style patterns and taste fingerprint
- **Settings** → `/settings` — Manage categories, creators, integrations

**User Menu:**

The user menu expects:
- User name
- Avatar URL (optional — falls back to initials)
- Logout callback

## Files to Reference

- `product-plan/design-system/` — Design tokens
- `product-plan/shell/README.md` — Shell design intent
- `product-plan/shell/components/` — Shell React components

## Done When

- [ ] Design tokens are configured (emerald, teal, zinc + Inter, JetBrains Mono)
- [ ] Shell renders with sidebar navigation (desktop) and bottom tab bar (mobile)
- [ ] Navigation links to correct routes
- [ ] User menu shows user info with initials fallback
- [ ] Responsive on mobile (top bar + bottom tab bar)
