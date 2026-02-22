'use client'

import { useRouter } from 'next/navigation'
import { LibraryList } from '@/components/library'
import { contentItems, categories, tags } from '@/lib/sample-data'

export default function LibraryPage() {
  const router = useRouter()

  return (
    <LibraryList
      contentItems={contentItems}
      categories={categories}
      tags={tags}
      onSelectItem={(id) => router.push(`/library/${id}`)}
    />
  )
}
