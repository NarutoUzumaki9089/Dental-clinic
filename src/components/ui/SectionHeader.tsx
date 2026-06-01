import type { ReactNode } from 'react'
import FadeUp from './FadeUp'

interface SectionHeaderProps {
  label: string
  heading: ReactNode
  subheading?: string
  centered?: boolean
  maxW?: string
}

export default function SectionHeader({
  label,
  heading,
  subheading,
  centered = false,
  maxW = 'max-w-lg',
}: SectionHeaderProps) {
  return (
    <FadeUp className={`mb-14 ${centered ? 'text-center mx-auto' : ''} ${maxW}`}>
      <span className="section-label">{label}</span>
      <div className={`divider my-3 ${centered ? 'mx-auto' : ''}`} />
      <h2 className="heading-display text-[clamp(30px,4.5vw,50px)] text-navy mt-1">{heading}</h2>
      {subheading && (
        <p className="mt-4 text-[15px] leading-relaxed text-slate-500">{subheading}</p>
      )}
    </FadeUp>
  )
}
