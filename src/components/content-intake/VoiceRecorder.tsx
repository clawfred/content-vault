'use client'

import { Mic, Square } from 'lucide-react'

// Deterministic pseudo-random for pure rendering
function seededRandom(seed: number): number {
  const x = Math.sin(seed * 127.1) * 43758.5453
  return x - Math.floor(x)
}

interface VoiceRecorderProps {
  isRecording: boolean
  elapsedTime: number
  onToggleRecording?: () => void
  compact?: boolean
}

function formatTime(seconds: number): string {
  const m = Math.floor(seconds / 60)
  const s = seconds % 60
  return `${m}:${s.toString().padStart(2, '0')}`
}

function Waveform({ active, compact }: { active: boolean; compact: boolean }) {
  const barCount = compact ? 24 : 32
  const height = compact ? 40 : 56

  const barStyles = Array.from({ length: barCount }, (_, i) => ({
    activeHeight: `${20 + Math.sin(i * 0.8) * 30 + seededRandom(i) * 20}%`,
    inactiveHeight: `${15 + Math.sin(i * 0.6) * 10}%`,
    animationDuration: `${0.3 + seededRandom(i + 100) * 0.4}s`,
    animationDelay: `${i * 30}ms`,
  }))

  return (
    <div className="flex items-center justify-center gap-[3px]" style={{ height }}>
      {barStyles.map((style, i) => (
        <div
          key={i}
          className={`w-[3px] rounded-full transition-all duration-300 ${
            active ? 'bg-emerald-400' : 'bg-zinc-300 dark:bg-zinc-700'
          }`}
          style={{
            height: active ? style.activeHeight : style.inactiveHeight,
            animation: active
              ? `waveform ${style.animationDuration} ease-in-out infinite alternate`
              : 'none',
            animationDelay: style.animationDelay,
          }}
        />
      ))}
      <style jsx>{`
        @keyframes waveform {
          from {
            transform: scaleY(0.4);
          }
          to {
            transform: scaleY(1);
          }
        }
      `}</style>
    </div>
  )
}

export function VoiceRecorder({
  isRecording,
  elapsedTime,
  onToggleRecording,
  compact = false,
}: VoiceRecorderProps) {
  return (
    <div
      className={`relative overflow-hidden rounded-2xl transition-all duration-500 ${
        compact ? 'px-5 py-5' : 'px-6 py-6 sm:px-8 sm:py-8'
      } ${
        isRecording
          ? 'bg-zinc-950 ring-1 ring-emerald-500/20 shadow-[0_0_80px_-16px_rgba(52,211,153,0.15)] dark:bg-zinc-950'
          : 'bg-zinc-100 dark:bg-zinc-950'
      }`}
    >
      <div
        className={`pointer-events-none absolute inset-x-0 top-0 h-px transition-opacity duration-500 ${
          isRecording ? 'opacity-100' : 'opacity-0'
        }`}
        style={{
          background:
            'linear-gradient(90deg, transparent, rgba(52,211,153,0.4) 30%, rgba(52,211,153,0.6) 50%, rgba(52,211,153,0.4) 70%, transparent)',
        }}
      />

      <div className={`text-center ${compact ? 'mb-3' : 'mb-4'}`}>
        <span
          className={`font-mono tabular-nums tracking-widest transition-colors duration-300 ${
            compact ? 'text-base' : 'text-xl'
          } ${isRecording ? 'text-emerald-400' : 'text-zinc-400 dark:text-zinc-600'}`}
        >
          {formatTime(elapsedTime)}
        </span>
      </div>

      <div className={compact ? 'mb-4' : 'mb-5 sm:mb-6'}>
        <Waveform active={isRecording} compact={compact} />
      </div>

      <div className="flex justify-center">
        <button
          onClick={onToggleRecording}
          className={`flex items-center justify-center rounded-full transition-all duration-300 ${
            compact ? 'h-11 w-11' : 'h-14 w-14'
          } ${
            isRecording
              ? 'bg-zinc-800 hover:bg-zinc-700 ring-1 ring-zinc-700/80'
              : 'bg-emerald-500 hover:bg-emerald-400 shadow-[0_0_24px_-4px_rgba(52,211,153,0.4)] hover:shadow-[0_0_32px_-4px_rgba(52,211,153,0.5)]'
          }`}
        >
          {isRecording ? (
            <Square size={compact ? 14 : 18} className="text-zinc-300" fill="currentColor" />
          ) : (
            <Mic size={compact ? 16 : 20} className="text-white" strokeWidth={2.2} />
          )}
        </button>
      </div>
    </div>
  )
}
