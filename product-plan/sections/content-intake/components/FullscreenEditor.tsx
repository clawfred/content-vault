import { useEffect, useRef } from 'react'
import { X, Check } from 'lucide-react'

interface FullscreenEditorProps {
  value: string
  onChange: (value: string) => void
  onClose: () => void
  placeholder?: string
  title?: string
}

export function FullscreenEditor({
  value,
  onChange,
  onClose,
  placeholder,
  title = 'Edit',
}: FullscreenEditorProps) {
  const textareaRef = useRef<HTMLTextAreaElement>(null)

  useEffect(() => {
    document.body.style.overflow = 'hidden'
    // Focus and move cursor to end
    const textarea = textareaRef.current
    if (textarea) {
      textarea.focus()
      textarea.selectionStart = textarea.value.length
      textarea.selectionEnd = textarea.value.length
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [])

  return (
    <div className="fixed inset-0 z-50 flex flex-col bg-white dark:bg-zinc-950">
      {/* Header */}
      <div className="flex shrink-0 items-center justify-between border-b border-zinc-200 px-4 py-3 dark:border-zinc-800">
        <button
          onClick={onClose}
          className="flex h-9 w-9 items-center justify-center rounded-lg text-zinc-500 transition-colors hover:bg-zinc-100 hover:text-zinc-700 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-300"
        >
          <X size={18} />
        </button>
        <span className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
          {title}
        </span>
        <button
          onClick={onClose}
          className="flex h-9 w-9 items-center justify-center rounded-lg text-emerald-600 transition-colors hover:bg-emerald-50 dark:text-emerald-400 dark:hover:bg-emerald-950/40"
        >
          <Check size={18} />
        </button>
      </div>

      {/* Editor */}
      <div className="flex-1 overflow-hidden">
        <textarea
          ref={textareaRef}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="h-full w-full resize-none border-none bg-transparent px-5 py-4 text-base leading-relaxed text-zinc-800 placeholder-zinc-400 outline-none sm:px-8 sm:py-6 sm:text-lg dark:text-zinc-200 dark:placeholder-zinc-500"
        />
      </div>

      {/* Character count */}
      <div className="shrink-0 border-t border-zinc-100 px-5 py-2 dark:border-zinc-800/50">
        <p className="text-right text-xs tabular-nums text-zinc-400 dark:text-zinc-500">
          {value.length} characters
        </p>
      </div>
    </div>
  )
}
