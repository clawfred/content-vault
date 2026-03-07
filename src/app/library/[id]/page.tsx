'use client'

import { useRouter, useParams } from 'next/navigation'
import { LibraryDetail } from '@/components/library'
import { useVault } from '@/components/VaultProvider'

export default function LibraryDetailPage() {
  const router = useRouter()
  const params = useParams<{ id: string }>()
  const { data, loading, updateItem, deleteItem } = useVault()

  if (loading || !data) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="h-5 w-5 animate-spin rounded-full border-2 border-emerald-500 border-t-transparent" />
      </div>
    )
  }

  const item = data.contentItems.find((i) => i.id === params.id)

  if (!item) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <p className="text-sm font-medium text-zinc-600 dark:text-zinc-400">
          Content item not found
        </p>
        <button
          onClick={() => router.push('/library')}
          className="mt-3 text-sm font-medium text-emerald-600 hover:text-emerald-500 dark:text-emerald-400"
        >
          Back to Library
        </button>
      </div>
    )
  }

  return (
    <LibraryDetail
      item={item}
      categories={data.categories}
      onBack={() => router.push('/library')}
      onUpdate={async (updates) => {
        await updateItem(item.id, updates)
      }}
      onDelete={async () => {
        await deleteItem(item.id)
        router.push('/library')
      }}
    />
  )
}
