'use client'

import { get, set } from 'idb-keyval'
import type { ContentItem } from '@/types/library'
import type {
  LinkedAccount,
  CorpusItem,
  StyleFingerprint,
  FavoriteCreator,
  RecurringThemes,
  CorpusStats,
} from '@/types/style-profile'
import {
  contentItems as seedItems,
  categories as seedCategories,
  tags as seedTags,
  linkedAccounts as seedLinkedAccounts,
  corpusStats as seedCorpusStats,
  styleFingerprints as seedStyleFingerprints,
  corpusItems as seedCorpusItems,
  favoriteCreators as seedFavoriteCreators,
  recurringThemes as seedRecurringThemes,
} from './sample-data'

// ── Keys ──

const KEYS = {
  contentItems: 'cv:contentItems',
  categories: 'cv:categories',
  tags: 'cv:tags',
  linkedAccounts: 'cv:linkedAccounts',
  corpusStats: 'cv:corpusStats',
  styleFingerprints: 'cv:styleFingerprints',
  corpusItems: 'cv:corpusItems',
  favoriteCreators: 'cv:favoriteCreators',
  recurringThemes: 'cv:recurringThemes',
  seeded: 'cv:seeded',
} as const

// ── Helpers ──

async function getOrSeed<T>(key: string, seed: T): Promise<T> {
  const stored = await get<T>(key)
  if (stored !== undefined) return stored
  await set(key, seed)
  return seed
}

// ── Public API ──

export interface VaultData {
  contentItems: ContentItem[]
  categories: string[]
  tags: string[]
  linkedAccounts: LinkedAccount[]
  corpusStats: CorpusStats
  styleFingerprints: StyleFingerprint[]
  corpusItems: CorpusItem[]
  favoriteCreators: FavoriteCreator[]
  recurringThemes: RecurringThemes
}

export async function loadVault(): Promise<VaultData> {
  const seeded = await get<boolean>(KEYS.seeded)

  if (!seeded) {
    // First launch — seed all stores
    await Promise.all([
      set(KEYS.contentItems, seedItems),
      set(KEYS.categories, seedCategories),
      set(KEYS.tags, seedTags),
      set(KEYS.linkedAccounts, seedLinkedAccounts),
      set(KEYS.corpusStats, seedCorpusStats),
      set(KEYS.styleFingerprints, seedStyleFingerprints),
      set(KEYS.corpusItems, seedCorpusItems),
      set(KEYS.favoriteCreators, seedFavoriteCreators),
      set(KEYS.recurringThemes, seedRecurringThemes),
      set(KEYS.seeded, true),
    ])

    return {
      contentItems: seedItems,
      categories: seedCategories,
      tags: seedTags,
      linkedAccounts: seedLinkedAccounts,
      corpusStats: seedCorpusStats,
      styleFingerprints: seedStyleFingerprints,
      corpusItems: seedCorpusItems,
      favoriteCreators: seedFavoriteCreators,
      recurringThemes: seedRecurringThemes,
    }
  }

  const [
    contentItems,
    categories,
    tags,
    linkedAccounts,
    corpusStats,
    styleFingerprints,
    corpusItems,
    favoriteCreators,
    recurringThemes,
  ] = await Promise.all([
    getOrSeed(KEYS.contentItems, seedItems),
    getOrSeed(KEYS.categories, seedCategories),
    getOrSeed(KEYS.tags, seedTags),
    getOrSeed(KEYS.linkedAccounts, seedLinkedAccounts),
    getOrSeed(KEYS.corpusStats, seedCorpusStats),
    getOrSeed(KEYS.styleFingerprints, seedStyleFingerprints),
    getOrSeed(KEYS.corpusItems, seedCorpusItems),
    getOrSeed(KEYS.favoriteCreators, seedFavoriteCreators),
    getOrSeed(KEYS.recurringThemes, seedRecurringThemes),
  ])

  return {
    contentItems,
    categories,
    tags,
    linkedAccounts,
    corpusStats,
    styleFingerprints,
    corpusItems,
    favoriteCreators,
    recurringThemes,
  }
}

// ── Content Items ──

export async function saveContentItems(items: ContentItem[]): Promise<void> {
  await set(KEYS.contentItems, items)
}

export async function addContentItem(item: ContentItem): Promise<void> {
  const items = (await get<ContentItem[]>(KEYS.contentItems)) ?? []
  items.push(item)
  await set(KEYS.contentItems, items)
}

export async function updateContentItem(
  id: string,
  updates: Partial<ContentItem>,
): Promise<ContentItem | null> {
  const items = (await get<ContentItem[]>(KEYS.contentItems)) ?? []
  const idx = items.findIndex((i) => i.id === id)
  if (idx === -1) return null
  items[idx] = { ...items[idx], ...updates }
  await set(KEYS.contentItems, items)
  return items[idx]
}

export async function deleteContentItem(id: string): Promise<void> {
  const items = (await get<ContentItem[]>(KEYS.contentItems)) ?? []
  await set(
    KEYS.contentItems,
    items.filter((i) => i.id !== id),
  )
}

// ── Categories & Tags ──

export async function saveCategories(categories: string[]): Promise<void> {
  await set(KEYS.categories, categories)
}

export async function saveTags(tags: string[]): Promise<void> {
  await set(KEYS.tags, tags)
}

// ── Style Profile ──

export async function saveLinkedAccounts(accounts: LinkedAccount[]): Promise<void> {
  await set(KEYS.linkedAccounts, accounts)
}

export async function saveCorpusItems(items: CorpusItem[]): Promise<void> {
  await set(KEYS.corpusItems, items)
}

export async function saveFavoriteCreators(creators: FavoriteCreator[]): Promise<void> {
  await set(KEYS.favoriteCreators, creators)
}

// ── Data Management ──

export async function exportVault(): Promise<string> {
  const data = await loadVault()
  return JSON.stringify(data, null, 2)
}

export async function importVault(json: string): Promise<VaultData> {
  const data = JSON.parse(json) as VaultData
  await Promise.all([
    set(KEYS.contentItems, data.contentItems),
    set(KEYS.categories, data.categories),
    set(KEYS.tags, data.tags),
    set(KEYS.linkedAccounts, data.linkedAccounts),
    set(KEYS.corpusStats, data.corpusStats),
    set(KEYS.styleFingerprints, data.styleFingerprints),
    set(KEYS.corpusItems, data.corpusItems),
    set(KEYS.favoriteCreators, data.favoriteCreators),
    set(KEYS.recurringThemes, data.recurringThemes),
    set(KEYS.seeded, true),
  ])
  return data
}

export async function clearVault(): Promise<VaultData> {
  await Promise.all([
    set(KEYS.contentItems, []),
    set(KEYS.categories, seedCategories),
    set(KEYS.tags, seedTags),
    set(KEYS.linkedAccounts, []),
    set(KEYS.corpusStats, {
      ...seedCorpusStats,
      total: 0,
      byFormat: { 'short-form': 0, 'long-form': 0, tweet: 0, article: 0 },
    }),
    set(
      KEYS.styleFingerprints,
      seedStyleFingerprints.map((f) => ({ ...f, itemsAnalyzed: 0 })),
    ),
    set(KEYS.corpusItems, []),
    set(KEYS.favoriteCreators, []),
    set(KEYS.recurringThemes, { created: [], savedInspirations: [], overlap: [] }),
  ])
  return loadVault()
}
