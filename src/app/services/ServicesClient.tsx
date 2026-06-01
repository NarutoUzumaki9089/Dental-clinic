'use client'
import { useState } from 'react'
import Link from 'next/link'
import Nav from '@/components/layout/Nav'
import Footer from '@/components/layout/Footer'
import StickyMobileBar from '@/components/layout/StickyMobileBar'
import AppointmentModal from '@/components/ui/AppointmentModal'
import FadeUp from '@/components/ui/FadeUp'
import { SERVICES } from '@/content/services'
import { CLINIC } from '@/content/clinic'

export default function ServicesClient() {
  const [bookingOpen, setBookingOpen] = useState(false)

  return (
    <>
      <Nav onBooking={() => setBookingOpen(true)} />

      <main>
        {/* Page Hero */}
        <section
          className="pt-[108px] pb-16"
          style={{ background: 'var(--cream-dark)', borderBottom: '1px solid var(--border)' }}
        >
          <div className="max-w-container mx-auto px-6">
            <FadeUp>
              <span className="section-label">What We Treat</span>
              <div className="divider mt-3 mb-5" />
              <h1
                className="font-serif font-medium tracking-tight leading-[1.06] max-w-[560px]"
                style={{ fontSize: 'clamp(36px, 5vw, 66px)', color: 'var(--navy)' }}
              >
                Every dental treatment<br />
                <em className="italic" style={{ color: 'var(--slate)' }}>your family may need</em>
              </h1>
              <p className="mt-5 text-[15px] leading-relaxed max-w-xl" style={{ color: 'var(--slate)' }}>
                From routine check-ups to complex implant surgeries — all under one roof, by a team you can trust.
              </p>
            </FadeUp>
          </div>
        </section>

        {/* Services grid */}
        <section className="py-20 lg:py-28" style={{ background: 'var(--cream)' }}>
          <div className="max-w-container mx-auto px-6">
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {SERVICES.map((service, i) => (
                <FadeUp key={service.id} delay={i * 0.07}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="group block card-hover bg-white rounded-[20px] p-7 h-full"
                    style={{ border: '1px solid var(--border)' }}
                  >
                    <div className="text-[28px] mb-5 leading-none" style={{ color: 'var(--teal)' }}>
                      {service.icon}
                    </div>
                    <h2 className="text-[18px] font-semibold mb-3 leading-snug" style={{ color: 'var(--navy)' }}>
                      {service.title}
                    </h2>
                    <p className="text-[14px] leading-[1.74] mb-5" style={{ color: 'var(--slate)' }}>
                      {service.shortDesc}
                    </p>

                    {/* Duration & Price */}
                    <div className="space-y-1.5 mb-5">
                      <div className="flex items-center gap-2 text-[12.5px]" style={{ color: 'var(--slate)' }}>
                        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="var(--teal)" strokeWidth="2">
                          <circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" />
                        </svg>
                        {service.duration}
                      </div>
                      <div className="flex items-center gap-2 text-[12.5px]" style={{ color: 'var(--slate)' }}>
                        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="var(--teal)" strokeWidth="2">
                          <line x1="12" y1="1" x2="12" y2="23" /><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
                        </svg>
                        {service.price}
                      </div>
                    </div>

                    <div
                      className="inline-flex items-center gap-1.5 text-[13px] font-semibold transition-all duration-200 group-hover:gap-2.5"
                      style={{ color: 'var(--teal)' }}
                    >
                      Learn more
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                        <path d="M5 12h14M12 5l7 7-7 7" />
                      </svg>
                    </div>
                  </Link>
                </FadeUp>
              ))}
            </div>
          </div>
        </section>

        {/* Booking CTA */}
        <section className="py-16 text-center" style={{ background: 'var(--cream-dark)' }}>
          <div className="max-w-container mx-auto px-6">
            <FadeUp>
              <p className="text-[16px] font-medium mb-2" style={{ color: 'var(--navy)' }}>
                Not sure which treatment you need?
              </p>
              <p className="text-[14px] mb-7" style={{ color: 'var(--slate)' }}>
                Book a consultation. We will assess and advise — with no pressure and no obligations.
              </p>
              <div className="flex flex-wrap justify-center gap-3">
                <button
                  onClick={() => setBookingOpen(true)}
                  className="bg-teal-DEFAULT hover:bg-teal-dark text-white font-medium
                             px-7 py-3.5 rounded-xl transition-all duration-200
                             hover:-translate-y-0.5 hover:shadow-lg hover:shadow-teal-DEFAULT/20"
                >
                  Book a Consultation
                </button>
                <a
                  href={`tel:${CLINIC.phone}`}
                  className="inline-flex items-center gap-2 font-medium px-7 py-3.5 rounded-xl transition-all"
                  style={{ border: '1.5px solid var(--border)', color: 'var(--navy)' }}
                >
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                    <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 014.4 10a19.79 19.79 0 01-3.07-8.67A2 2 0 013.31 0h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L7.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" />
                  </svg>
                  Call Us
                </a>
              </div>
            </FadeUp>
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
