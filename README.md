# ContentVault

Personal content research library — learn from what you actually create.

## Overview

ContentVault helps content creators build a system where their AI assistant sounds like THEM, not like ChatGPT.

**The Problem:**
Most AI content tools generate generic ideas because they don't know your voice. They work from training data, not from what you actually create or what inspires you.

**The Solution:**
Build a living corpus of your actual content style across formats (short-form, long-form, tweets, articles). When you ask for content ideas, the AI pulls from YOUR voice, YOUR patterns, YOUR style.

## How It Works

### 1. Style Profile (Foundation)

- Link your social accounts (YouTube, Instagram, Twitter, etc.)
- Auto-transcribe your content on a rolling cadence
- Build a "taste fingerprint" across different formats
- Running summary captures your style patterns without storing everything forever

### 2. Content Intake (Input)

Two ways ideas enter:

**Original Ideas:**

- Send voice note or text idea
- AI expands it with hooks/script in YOUR voice
- Pulls from the right format's style (thread ideas use thread voice, reels use reel voice)

**Inspirations:**

- Send video/article link with optional context
- AI transcribes and extracts style patterns
- Creates "How this applies to you" section

### 3. Library (Storage)

- Everything searchable and filterable
- Track what works (feedback learning)
- Personal content backlog ready to produce

## The Loop

Style Profile → Content Intake → Library → Better ideas over time

## Current Status

**Phase 1 (In Progress):** Notion prototype with Kerem + Clawfred

- Validating workflow
- Building transcription pipeline
- Testing style extraction

**Phase 2 (Next):** Package as standalone app

- Anyone can use it (not just OpenClaw users)
- Target: Content creators who want AI that sounds like them

## Tech Stack

TBD — designing first, building second

## Project Links

- [Linear Project](https://linear.app/clawfred/project/content-library-system-8babda1df307)
- [Epic Ticket (CLA-54)](https://linear.app/clawfred/issue/CLA-54/contentvault-personal-content-research-library-epic)

---

Built by [@openclawfred](https://twitter.com/openclawfred) with [@cankeremgurel](https://twitter.com/cankeremgurel)

---

This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
