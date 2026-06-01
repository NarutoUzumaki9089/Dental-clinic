import { cn } from '@/lib/utils'

interface ImagePlaceholderProps {
  label?: string
  hint?: string
  className?: string
  aspectRatio?: string
}

export default function ImagePlaceholder({
  label = 'Photo',
  hint,
  className,
  aspectRatio,
}: ImagePlaceholderProps) {
  return (
    <div
      className={cn('img-placeholder rounded-3xl border border-white/50 overflow-hidden', className)}
      style={{ aspectRatio }}
    >
      <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#0d7c7c" strokeWidth="1" opacity="0.45">
        <rect x="3" y="3" width="18" height="18" rx="2" />
        <circle cx="8.5" cy="8.5" r="1.5" />
        <polyline points="21 15 16 10 5 21" />
      </svg>
      <span className="text-slate-400 text-[13px]">{label}</span>
      {hint && <span className="text-slate-300 text-[11px]">{hint}</span>}
    </div>
  )
}
