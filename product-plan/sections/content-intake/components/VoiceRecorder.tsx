import { Mic, Square } from 'lucide-react'
// NOTE: LiveWaveform is from @11labs/react — install or replace with your own waveform visualization
import { LiveWaveform } from '@11labs/react'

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
      {/* Subtle top gradient accent */}
      <div
        className={`pointer-events-none absolute inset-x-0 top-0 h-px transition-opacity duration-500 ${
          isRecording ? 'opacity-100' : 'opacity-0'
        }`}
        style={{
          background:
            'linear-gradient(90deg, transparent, rgba(52,211,153,0.4) 30%, rgba(52,211,153,0.6) 50%, rgba(52,211,153,0.4) 70%, transparent)',
        }}
      />

      {/* Timer */}
      <div className={`text-center ${compact ? 'mb-3' : 'mb-4'}`}>
        <span
          className={`tabular-nums tracking-widest transition-colors duration-300 ${
            compact ? 'text-base' : 'text-xl'
          } ${
            isRecording
              ? 'text-emerald-400'
              : 'text-zinc-400 dark:text-zinc-600'
          }`}
          style={{ fontFamily: "'JetBrains Mono', ui-monospace, monospace" }}
        >
          {formatTime(elapsedTime)}
        </span>
      </div>

      {/* Waveform — ElevenLabs LiveWaveform */}
      <div className={compact ? 'mb-4' : 'mb-5 sm:mb-6'}>
        <LiveWaveform
          active={isRecording}
          processing={false}
          barColor={isRecording ? 'rgb(52, 211, 153)' : undefined}
          barWidth={3}
          barGap={2}
          barRadius={1.5}
          height={compact ? 40 : 56}
          fadeEdges={true}
          fadeWidth={40}
          mode="static"
          sensitivity={1.4}
          smoothingTimeConstant={0.85}
        />
      </div>

      {/* Record button */}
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
            <Square
              size={compact ? 14 : 18}
              className="text-zinc-300"
              fill="currentColor"
            />
          ) : (
            <Mic
              size={compact ? 16 : 20}
              className="text-white"
              strokeWidth={2.2}
            />
          )}
        </button>
      </div>
    </div>
  )
}
