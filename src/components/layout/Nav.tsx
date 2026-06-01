'use client'
import { useState, useEffect } from 'react'
import Link from 'next/link'
import { CLINIC } from '@/content/clinic'

const NAV_LINKS = [
  { label: 'About', href: '/about' },
  { label: 'Services', href: '/services' },
  { label: 'Gallery', href: '/gallery' },
  { label: 'Contact', href: '/contact' },
]

interface NavProps {
  onBooking: () => void
  transparent?: boolean
}

export default function Nav({ onBooking, transparent = false }: NavProps) {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handler, { passive: true })
    return () => window.removeEventListener('scroll', handler)
  }, [])

  const isTransparent = transparent && !scrolled && !mobileOpen

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      style={{
        background: isTransparent ? 'transparent' : 'rgba(253,251,247,0.97)',
        borderBottom: isTransparent ? 'none' : '1px solid var(--border)',
        backdropFilter: isTransparent ? 'none' : 'blur(12px)',
      }}
    >
      <div className="max-w-container mx-auto px-6">
        <div className="flex items-center justify-between h-[68px]">
          {/* Logo */}
          <Link href="/" className="group">
            <div
              className="font-serif text-[19px] font-medium leading-[1.1] transition-colors"
              style={{ color: isTransparent ? 'white' : 'var(--navy)' }}
            >
              {CLINIC.doctorShort}
            </div>
            <div
              className="text-[10px] tracking-[0.14em] uppercase font-medium transition-colors"
              style={{ color: isTransparent ? 'rgba(255,255,255,0.65)' : 'var(--teal)' }}
            >
              Dental Care · {CLINIC.city}
            </div>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-7">
            {NAV_LINKS.map(({ label, href }) => (
              <Link
                key={label}
                href={href}
                className="text-[14px] font-medium transition-colors pb-0.5 border-b-[1.5px] border-transparent"
                style={{ color: isTransparent ? 'rgba(255,255,255,0.82)' : '#374151' }}
                onMouseEnter={(e) => {
                  ;(e.currentTarget as HTMLElement).style.color = '#0d7c7c'
                  ;(e.currentTarget as HTMLElement).style.borderBottomColor = '#0d7c7c'
                }}
                onMouseLeave={(e) => {
                  ;(e.currentTarget as HTMLElement).style.color = isTransparent ? 'rgba(255,255,255,0.82)' : '#374151'
                  ;(e.currentTarget as HTMLElement).style.borderBottomColor = 'transparent'
                }}
              >
                {label}
              </Link>
            ))}
            <button
                onClick={onBooking}
                className="text-[13px] font-medium
                px-5 py-2.5 rounded-xl transition-all duration-200
                hover:-translate-y-0.5 hover:shadow-lg"
                style={{
                background: '#0d7c7c',
                color: '#ffffff'
                      }}
                >
                 Book Appointment
            </button>
          </nav>

          {/* Mobile burger */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
            className="md:hidden flex flex-col gap-[5px] p-1"
          >
            {[22, 16, 22].map((w, i) => (
              <span
                key={i}
                className="block rounded-full transition-all duration-200"
                style={{
                  width: w,
                  height: 2,
                  background: isTransparent ? 'white' : 'var(--navy)',
                }}
              />
            ))}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="md:hidden bg-cream border-t px-6 pb-6" style={{ borderColor: 'var(--border)' }}>
          {NAV_LINKS.map(({ label, href }) => (
            <Link
              key={label}
              href={href}
              onClick={() => setMobileOpen(false)}
              className="block py-3.5 text-[16px] font-medium text-navy border-b"
              style={{ borderColor: 'var(--border)' }}
            >
              {label}
            </Link>
          ))}
          <div className="flex gap-3 mt-5">
            <a
              href={`tel:${CLINIC.phone}`}
              className="flex-1 flex items-center justify-center gap-2 py-3.5 rounded-xl
                         bg-teal-light text-teal-DEFAULT border border-teal-mid text-[14px] font-medium"
            >
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 014.4 10a19.79 19.79 0 01-3.07-8.67A2 2 0 013.31 0h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L7.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z" />
              </svg>
              Call
            </a>
            <button
              onClick={() => { onBooking(); setMobileOpen(false) }}
              className="flex-[2] bg-teal-DEFAULT text-white py-3.5 rounded-xl text-[14px] font-medium"
            >
              Book Now
            </button>
          </div>
        </div>
      )}
    </header>
  )
}
