'use client'
import { useEffect, type ReactNode } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import AppointmentForm from '@/components/forms/AppointmentForm'

interface Props {
  open: boolean
  onClose: () => void
}

export default function AppointmentModal({ open, onClose }: Props) {
  // Lock body scroll while open
  useEffect(() => {
    if (open) document.body.style.overflow = 'hidden'
    else document.body.style.overflow = ''
    return () => { document.body.style.overflow = '' }
  }, [open])

  // Close on Escape key
  useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [onClose])

  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Backdrop */}
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[999] bg-[#0f172a]/55 backdrop-blur-sm"
            onClick={onClose}
          />

          {/* Sheet — slides up from bottom on mobile, centred on desktop */}
          <motion.div
            key="sheet"
            initial={{ y: '100%', opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: '100%', opacity: 0 }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
            className="fixed bottom-0 left-0 right-0 z-[1000]
                       md:inset-0 md:flex md:items-center md:justify-center md:pointer-events-none"
          >
            <div
              className="bg-cream rounded-t-[24px] md:rounded-[24px] w-full md:max-w-[560px]
                max-h-[92svh] overflow-y-auto p-6 pb-28 md:p-8 md:pb-8
                shadow-[0_-20px_60px_rgba(0,0,0,0.18)]
                md:pointer-events-auto"
                onClick={(e) => e.stopPropagation()}
            >
              {/* Header */}
              <div className="flex items-center justify-between mb-6">
                <div>
                  <span className="section-label">New Appointment</span>
                  <h3 className="heading-display text-[26px] text-navy mt-1">Book a visit</h3>
                </div>
                <button
                  onClick={onClose}
                  aria-label="Close"
                  className="w-9 h-9 rounded-[10px] border border-white/60 flex items-center justify-center
                             text-slate-400 hover:text-navy hover:border-slate-300 transition-colors"
                  style={{ borderColor: 'var(--border)' }}
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <line x1="18" y1="6" x2="6" y2="18" />
                    <line x1="6" y1="6" x2="18" y2="18" />
                  </svg>
                </button>
              </div>

              <AppointmentForm onSuccess={() => {}} />
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
