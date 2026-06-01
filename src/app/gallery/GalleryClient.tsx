'use client'
import { useState } from 'react'
import Nav from '@/components/layout/Nav'
import Footer from '@/components/layout/Footer'
import StickyMobileBar from '@/components/layout/StickyMobileBar'
import AppointmentModal from '@/components/ui/AppointmentModal'
import FadeUp from '@/components/ui/FadeUp'
import { GALLERY } from '@/content/gallery'
import Image from 'next/image'

export default function GalleryClient() {
  const [bookingOpen, setBookingOpen] = useState(false)

  return (
    <>
      <Nav onBooking={() => setBookingOpen(true)} />

      <main>
        {/* Page Hero */}
        <section
          className="pt-[108px] pb-14"
          style={{ background: 'var(--cream-dark)', borderBottom: '1px solid var(--border)' }}
        >
          <div className="max-w-container mx-auto px-6">
            <FadeUp>
              <span className="section-label">Clinic Gallery</span>
              <div className="divider mt-3 mb-5" />
              <h1
                className="font-serif font-medium tracking-tight leading-[1.06] max-w-[520px]"
                style={{ fontSize: 'clamp(36px, 5vw, 64px)', color: 'var(--navy)' }}
              >
                A space designed<br />
                <em className="italic" style={{ color: 'var(--slate)' }}>to put you at ease</em>
              </h1>
              <p className="mt-5 text-[15px] leading-relaxed max-w-lg" style={{ color: 'var(--slate)' }}>
                Every corner of our clinic is intentionally designed — clean, modern, and warm. Come see for yourself.
              </p>
            </FadeUp>
          </div>
        </section>

        {/* Gallery grid */}
        <section className="py-16 lg:py-24" style={{ background: 'var(--cream)' }}>
          <div className="max-w-container mx-auto px-6">
            <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 lg:gap-4">
              {GALLERY.map((item, i) => (
                <FadeUp
                  key={item.id}
                  delay={i * 0.06}
                  className={item.span === 2 ? 'col-span-2 lg:col-span-2' : 'col-span-1'}
                >
                  <div
                    className="relative overflow-hidden rounded-[16px] w-full"
                    style={{
                      aspectRatio: item.span === 2 ? '16/9' : '4/5',
                      border: '1px solid var(--border)',
                    }}
                  >
                    {/*
                      REAL IMAGE: Replace this placeholder with:
                      <Image
                        src={item.src}
                        alt={item.label}
                        fill
                        className="object-cover"
                        sizes="(max-width: 768px) 100vw, 50vw"
                      />
                    */}
                   <Image
                        src={item.src}
                        alt={item.label}
                        fill
                        className="object-cover"
                        sizes="(max-width: 768px) 100vw, 50vw"
                    />
                  </div>
                </FadeUp>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <div className="h-20 md:hidden" aria-hidden="true" />
      <StickyMobileBar onBooking={() => setBookingOpen(true)} />
      <AppointmentModal open={bookingOpen} onClose={() => setBookingOpen(false)} />
    </>
  )
}
