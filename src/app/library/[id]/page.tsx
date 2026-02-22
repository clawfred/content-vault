'use client'

import { useRouter, useParams } from 'next/navigation'
import { LibraryDetail } from '@/components/library'
import { contentItems } from '@/lib/sample-data'

export default function LibraryDetailPage() {
  const router = useRouter()
  const params = useParams<{ id: string }>()
  const item = contentItems.find((i) => i.id === params.id)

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

  return <LibraryDetail item={item} onBack={() => router.push('/library')} />
}
