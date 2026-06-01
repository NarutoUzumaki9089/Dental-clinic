'use client'
import type { ReactNode } from 'react'
import { useState } from 'react'
import Nav from '@/components/layout/Nav'
import Footer from '@/components/layout/Footer'
import StickyMobileBar from '@/components/layout/StickyMobileBar'
import AppointmentModal from '@/components/ui/AppointmentModal'
import AppointmentForm from '@/components/forms/AppointmentForm'
import FadeUp from '@/components/ui/FadeUp'
import { CLINIC } from '@/content/clinic'

export default function ContactClient() {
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
              <span className="section-label">Get in Touch</span>
              <div className="divider mt-3 mb-5" />
              <h1
                className="font-serif font-medium tracking-tight leading-[1.06] max-w-[520px]"
                style={{ fontSize: 'clamp(36px, 5vw, 64px)', color: 'var(--navy)' }}
              >
                We&apos;d love to<br />
                <em className="italic" style={{ color: 'var(--slate)' }}>hear from you</em>
              </h1>
            </FadeUp>
          </div>
        </section>

        {/* Main contact section */}
        <section className="py-16 lg:py-24" style={{ background: 'var(--cream)' }}>
          <div className="max-w-container mx-auto px-6">
            <div className="grid lg:grid-cols-2 gap-14 lg:gap-20 items-start">

              {/* Left: Form */}
              <FadeUp>
                <h2 className="font-serif font-medium text-[30px] mb-2" style={{ color: 'var(--navy)' }}>
                  Request an Appointment
                </h2>
                <p className="text-[14px] leading-relaxed mb-8" style={{ color: 'var(--slate)' }}>
                  Fill in the form and we'll confirm via WhatsApp or call within a few hours.
                </p>
                <div
                  className="bg-white rounded-[20px] p-6 lg:p-8"
                  style={{ border: '1px solid var(--border)', boxShadow: '0 4px 30px rgba(15,23,42,0.05)' }}
                >
                  <AppointmentForm />
                </div>
              </FadeUp>

              {/* Right: Contact info */}
              <FadeUp delay={0.1}>
                <div className="space-y-6">
                  {/* Phone */}
                  <ContactCard
                    icon={
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--teal)" strokeWidth="1.8">
                        <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 014.4 10a19.79 19.79 0 01-3.07-8.67A2 2 0 013.31 0h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L7.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" />
                      </svg>
                    }
                    label="Phone"
                    value={CLINIC.phone}
                    href={`tel:${CLINIC.phone}`}
                  />

                  {/* WhatsApp */}
                  <ContactCard
                    icon={
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--teal)" strokeWidth="1.8">
                        <path d="M21 11.5a8.38 8.38 0 01-.9 3.8 8.5 8.5 0 01-7.6 4.7 8.38 8.38 0 01-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 01-.9-3.8 8.5 8.5 0 014.7-7.6 8.38 8.38 0 013.8-.9h.5a8.48 8.48 0 018 8v.5z" />
                      </svg>
                    }
                    label="WhatsApp"
                    value="Chat with us"
                    href={`https://wa.me/${CLINIC.whatsapp}`}
                    external
                  />

                  {/* Email */}
                  <ContactCard
                    icon={
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--teal)" strokeWidth="1.8">
                        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                        <polyline points="22,6 12,13 2,6" />
                      </svg>
                    }
                    label="Email"
                    value={CLINIC.email}
                    href={`mailto:${CLINIC.email}`}
                  />

                  {/* Address */}
                  <div
                    className="flex gap-4 p-5 rounded-[16px] bg-white"
                    style={{ border: '1px solid var(--border)' }}
                  >
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 mt-0.5"
                      style={{ background: 'var(--teal-light)' }}
                    >
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--teal)" strokeWidth="1.8">
                        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                        <circle cx="12" cy="10" r="3" />
                      </svg>
                    </div>
                    <div>
                      <div className="text-[12px] font-semibold tracking-wide uppercase mb-1" style={{ color: 'var(--slate)' }}>Address</div>
                      <p className="text-[14.5px] leading-relaxed" style={{ color: 'var(--navy)' }}>
                        {CLINIC.address},<br />
                        {CLINIC.city}, {CLINIC.state} – {CLINIC.pincode}
                      </p>
                      <a
                        href={`https://maps.google.com/?q=${CLINIC.lat},${CLINIC.lng}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[13px] font-medium mt-2 inline-block"
                        style={{ color: 'var(--teal)' }}
                      >
                        Get Directions →
                      </a>
                    </div>
                  </div>

                  {/* Hours */}
                  <div
                    className="p-5 rounded-[16px] bg-white"
                    style={{ border: '1px solid var(--border)' }}
                  >
                    <div className="text-[12px] font-semibold tracking-wide uppercase mb-4" style={{ color: 'var(--slate)' }}>
                      Clinic Hours
                    </div>
                    {CLINIC.hours.map((h) => (
                      <div key={h.days} className="flex justify-between items-center py-2.5" style={{ borderBottom: '1px solid var(--border)' }}>
                        <span className="text-[14px]" style={{ color: 'var(--slate)' }}>{h.days}</span>
                        <span
                          className="text-[14px] font-semibold px-3 py-1 rounded-lg"
                          style={{
                            color: h.time === 'Closed' ? '#dc2626' : 'var(--teal)',
                            background: h.time === 'Closed' ? '#fef2f2' : 'var(--teal-light)',
                          }}
                        >
                          {h.time}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </FadeUp>
            </div>
          </div>
        </section>

        {/* Map placeholder */}
        <section style={{ background: 'var(--cream-dark)', borderTop: '1px solid var(--border)' }}>
          <div className="max-w-container mx-auto px-6 py-10">
            <FadeUp>
              <div
                className="w-full rounded-[20px] overflow-hidden flex items-center justify-center flex-col gap-3"
                style={{ height: 320, background: '#e6f4f4', border: '1px solid var(--teal-mid)' }}
              >
                <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="var(--teal)" strokeWidth="1.4">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
                <p className="text-[14px] font-medium" style={{ color: 'var(--teal)' }}>
                  {CLINIC.address}, {CLINIC.city}
                </p>
                <a
                  href={`https://maps.google.com/?q=${CLINIC.lat},${CLINIC.lng}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[13px] font-semibold px-5 py-2.5 rounded-xl transition-all"
                  style={{ background: 'var(--teal)', color: 'white' }}
                >
                  Open in Google Maps →
                </a>
                <p className="text-[12px]" style={{ color: 'var(--slate)' }}>
                  Replace this section with an embedded Google Map iframe for production
                </p>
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

function ContactCard({
  icon, label, value, href, external = false,
}: {
  icon: ReactNode
  label: string
  value: string
  href: string
  external?: boolean
}) {
  return (
    <a
      href={href}
      target={external ? '_blank' : undefined}
      rel={external ? 'noopener noreferrer' : undefined}
      className="flex gap-4 p-5 rounded-[16px] bg-white card-hover"
      style={{ border: '1px solid var(--border)' }}
    >
      <div
        className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
        style={{ background: 'var(--teal-light)' }}
      >
        {icon}
      </div>
      <div>
        <div className="text-[12px] font-semibold tracking-wide uppercase mb-0.5" style={{ color: 'var(--slate)' }}>
          {label}
        </div>
        <div className="text-[15px] font-medium" style={{ color: 'var(--navy)' }}>{value}</div>
      </div>
    </a>
  )
}
