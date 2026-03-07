'use client'

import { useRouter } from 'next/navigation'
import { LibraryList } from '@/components/library'
import { useVault } from '@/components/VaultProvider'

export default function LibraryPage() {
  const router = useRouter()
  const { data, loading } = useVault()

  if (loading || !data) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="h-5 w-5 animate-spin rounded-full border-2 border-emerald-500 border-t-transparent" />
      </div>
    )
  }

  return (
    <LibraryList
      contentItems={data.contentItems}
      categories={data.categories}
      tags={data.tags}
      onSelectItem={(id) => router.push(`/library/${id}`)}
    />
  )
}
