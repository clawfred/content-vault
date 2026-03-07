'use client'

import { StyleProfile } from '@/components/style-profile'
import { useVault } from '@/components/VaultProvider'

export default function StyleProfilePage() {
  const { data, loading, removeLinkedAccount, deleteCorpusItem, removeCreator } = useVault()

  if (loading || !data) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="h-5 w-5 animate-spin rounded-full border-2 border-emerald-500 border-t-transparent" />
      </div>
    )
  }

  return (
    <StyleProfile
      linkedAccounts={data.linkedAccounts}
      corpusStats={data.corpusStats}
      styleFingerprints={data.styleFingerprints}
      corpusItems={data.corpusItems}
      favoriteCreators={data.favoriteCreators}
      recurringThemes={data.recurringThemes}
      onLinkAccount={(url) => console.log('[style-profile] link account', url)}
      onToggleAutoCapture={(id, enabled) =>
        console.log('[style-profile] toggle auto-capture', id, enabled)
      }
      onRemoveAccount={(id) => removeLinkedAccount(id)}
      onUploadContent={(file) => console.log('[style-profile] upload', file.name)}
      onDeleteCorpusItem={(id) => deleteCorpusItem(id)}
      onEditStyleNotes={(id, notes) => console.log('[style-profile] edit style notes', id, notes)}
      onUpdatePatternWeight={(format, pattern, action) =>
        console.log('[style-profile] update pattern weight', format, pattern, action)
      }
      onRemoveCreator={(id) => removeCreator(id)}
    />
  )
}
