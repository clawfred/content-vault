import { useState } from 'react'
import {
  BarChart3,
  Library,
  Star,
  TrendingUp,
} from 'lucide-react'
import type {
  StyleProfileTab,
  StyleProfileProps,
} from '../types'
import { OverviewTab } from './OverviewTab'
import { CorpusTab } from './CorpusTab'
import { CreatorsTab } from './CreatorsTab'
import { ThemesTab } from './ThemesTab'

const tabs: { id: StyleProfileTab; label: string; icon: typeof BarChart3 }[] = [
  { id: 'overview', label: 'Overview', icon: BarChart3 },
  { id: 'corpus', label: 'Corpus Library', icon: Library },
  { id: 'creators', label: 'Creators', icon: Star },
  { id: 'themes', label: 'Themes', icon: TrendingUp },
]

export function StyleProfile({
  linkedAccounts,
  corpusStats,
  styleFingerprints,
  corpusItems,
  favoriteCreators,
  recurringThemes,
  onLinkAccount,
  onToggleAutoCapture,
  onRemoveAccount,
  onUploadContent,
  onDeleteCorpusItem,
  onEditStyleNotes,
  onUpdatePatternWeight,
  onRemoveCreator,
}: StyleProfileProps) {
  const [activeTab, setActiveTab] = useState<StyleProfileTab>('overview')

  return (
    <div className="mx-auto max-w-5xl px-4 py-5 sm:px-6 md:py-6">
      {/* Tab navigation */}
      <div className="mb-6 flex gap-1 overflow-x-auto pb-px scrollbar-none">
        {tabs.map((tab) => {
          const Icon = tab.icon
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`relative inline-flex shrink-0 items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition-all ${
                activeTab === tab.id
                  ? 'bg-zinc-100 text-zinc-900 dark:bg-zinc-800 dark:text-zinc-100'
                  : 'text-zinc-400 hover:text-zinc-600 dark:text-zinc-500 dark:hover:text-zinc-400'
              }`}
            >
              <Icon size={14} />
              <span className="hidden sm:inline">{tab.label}</span>
              <span className="sm:hidden">
                {tab.id === 'corpus' ? 'Corpus' : tab.label}
              </span>
            </button>
          )
        })}
      </div>

      {/* Tab content */}
      {activeTab === 'overview' && (
        <OverviewTab
          linkedAccounts={linkedAccounts}
          corpusStats={corpusStats}
          styleFingerprints={styleFingerprints}
          onLinkAccount={onLinkAccount}
          onToggleAutoCapture={onToggleAutoCapture}
          onRemoveAccount={onRemoveAccount}
          onUpdatePatternWeight={onUpdatePatternWeight}
        />
      )}

      {activeTab === 'corpus' && (
        <CorpusTab
          corpusItems={corpusItems}
          onDeleteCorpusItem={onDeleteCorpusItem}
          onEditStyleNotes={onEditStyleNotes}
          onUploadContent={onUploadContent}
        />
      )}

      {activeTab === 'creators' && (
        <CreatorsTab
          favoriteCreators={favoriteCreators}
          onRemoveCreator={onRemoveCreator}
        />
      )}

      {activeTab === 'themes' && (
        <ThemesTab recurringThemes={recurringThemes} />
      )}
    </div>
  )
}
