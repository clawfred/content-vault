'use client'

import { createContext, useContext, useState, useEffect, useCallback, type ReactNode } from 'react'
import type { ContentItem } from '@/types/library'
import type { VaultData } from '@/lib/store'
import {
  loadVault,
  addContentItem,
  updateContentItem,
  deleteContentItem,
  saveCategories,
  saveTags,
  saveLinkedAccounts,
  saveCorpusItems,
  saveFavoriteCreators,
  exportVault,
  importVault,
  clearVault,
} from '@/lib/store'

interface VaultContextValue {
  data: VaultData | null
  loading: boolean
  addItem: (item: ContentItem) => Promise<void>
  updateItem: (id: string, updates: Partial<ContentItem>) => Promise<void>
  deleteItem: (id: string) => Promise<void>
  setCategories: (categories: string[]) => Promise<void>
  setTags: (tags: string[]) => Promise<void>
  removeLinkedAccount: (id: string) => Promise<void>
  deleteCorpusItem: (id: string) => Promise<void>
  removeCreator: (id: string) => Promise<void>
  exportData: () => Promise<string>
  importData: (json: string) => Promise<void>
  clearData: () => Promise<void>
  reload: () => Promise<void>
}

const VaultContext = createContext<VaultContextValue | null>(null)

export function useVault(): VaultContextValue {
  const ctx = useContext(VaultContext)
  if (!ctx) throw new Error('useVault must be used within VaultProvider')
  return ctx
}

export function VaultProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState<VaultData | null>(null)
  const [loading, setLoading] = useState(true)

  const reload = useCallback(async () => {
    const vault = await loadVault()
    setData(vault)
    setLoading(false)
  }, [])

  useEffect(() => {
    let cancelled = false
    loadVault().then((vault) => {
      if (!cancelled) {
        setData(vault)
        setLoading(false)
      }
    })
    return () => {
      cancelled = true
    }
  }, [])

  const addItem = useCallback(async (item: ContentItem) => {
    await addContentItem(item)
    setData((prev) => (prev ? { ...prev, contentItems: [...prev.contentItems, item] } : prev))
  }, [])

  const updateItem = useCallback(async (id: string, updates: Partial<ContentItem>) => {
    const updated = await updateContentItem(id, updates)
    if (!updated) return
    setData((prev) =>
      prev
        ? {
            ...prev,
            contentItems: prev.contentItems.map((i) => (i.id === id ? updated : i)),
          }
        : prev,
    )
  }, [])

  const deleteItem = useCallback(async (id: string) => {
    await deleteContentItem(id)
    setData((prev) =>
      prev ? { ...prev, contentItems: prev.contentItems.filter((i) => i.id !== id) } : prev,
    )
  }, [])

  const setCategoriesFn = useCallback(async (categories: string[]) => {
    await saveCategories(categories)
    setData((prev) => (prev ? { ...prev, categories } : prev))
  }, [])

  const setTagsFn = useCallback(async (tags: string[]) => {
    await saveTags(tags)
    setData((prev) => (prev ? { ...prev, tags } : prev))
  }, [])

  const removeLinkedAccount = useCallback(async (id: string) => {
    setData((prev) => {
      if (!prev) return prev
      const updated = prev.linkedAccounts.filter((a) => a.id !== id)
      saveLinkedAccounts(updated)
      return { ...prev, linkedAccounts: updated }
    })
  }, [])

  const deleteCorpusItemFn = useCallback(async (id: string) => {
    setData((prev) => {
      if (!prev) return prev
      const updated = prev.corpusItems.filter((i) => i.id !== id)
      saveCorpusItems(updated)
      return { ...prev, corpusItems: updated }
    })
  }, [])

  const removeCreator = useCallback(async (id: string) => {
    setData((prev) => {
      if (!prev) return prev
      const updated = prev.favoriteCreators.filter((c) => c.id !== id)
      saveFavoriteCreators(updated)
      return { ...prev, favoriteCreators: updated }
    })
  }, [])

  const exportData = useCallback(async () => {
    return exportVault()
  }, [])

  const importData = useCallback(async (json: string) => {
    const vault = await importVault(json)
    setData(vault)
  }, [])

  const clearData = useCallback(async () => {
    const vault = await clearVault()
    setData(vault)
  }, [])

  return (
    <VaultContext.Provider
      value={{
        data,
        loading,
        addItem,
        updateItem,
        deleteItem,
        setCategories: setCategoriesFn,
        setTags: setTagsFn,
        removeLinkedAccount,
        deleteCorpusItem: deleteCorpusItemFn,
        removeCreator,
        exportData,
        importData,
        clearData,
        reload,
      }}
    >
      {children}
    </VaultContext.Provider>
  )
}
