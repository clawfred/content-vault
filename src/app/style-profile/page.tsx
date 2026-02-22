'use client'

import { StyleProfile } from '@/components/style-profile'
import {
  linkedAccounts,
  corpusStats,
  styleFingerprints,
  corpusItems,
  favoriteCreators,
  recurringThemes,
} from '@/lib/sample-data'

export default function StyleProfilePage() {
  return (
    <StyleProfile
      linkedAccounts={linkedAccounts}
      corpusStats={corpusStats}
      styleFingerprints={styleFingerprints}
      corpusItems={corpusItems}
      favoriteCreators={favoriteCreators}
      recurringThemes={recurringThemes}
      onLinkAccount={(url) => console.log('[style-profile] link account', url)}
      onToggleAutoCapture={(id, enabled) =>
        console.log('[style-profile] toggle auto-capture', id, enabled)
      }
      onRemoveAccount={(id) => console.log('[style-profile] remove account', id)}
      onUploadContent={(file) => console.log('[style-profile] upload', file.name)}
      onDeleteCorpusItem={(id) => console.log('[style-profile] delete corpus item', id)}
      onEditStyleNotes={(id, notes) => console.log('[style-profile] edit style notes', id, notes)}
      onUpdatePatternWeight={(format, pattern, action) =>
        console.log('[style-profile] update pattern weight', format, pattern, action)
      }
      onRemoveCreator={(id) => console.log('[style-profile] remove creator', id)}
    />
  )
}
