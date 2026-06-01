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
import type { Service } from '@/types'

export default function ServicePageClient({ service }: { service: Service }) {
  const [bookingOpen, setBookingOpen] = useState(false)
  const [openFaq, setOpenFaq] = useState<number | null>(null)

  const relatedServices = SERVICES.filter((s) => s.id !== service.id).slice(0, 3)

  return (
    <>
      <Nav onBooking={() => setBookingOpen(true)} />

      <main>
        {/* Hero */}
        <section
          className="pt-[108px] pb-16"
          style={{ background: 'var(--cream-dark)', borderBottom: '1px solid var(--border)' }}
        >
          <div className="max-w-container mx-auto px-6">
            <FadeUp>
              <div className="flex items-center gap-2 text-[13px] mb-6" style={{ color: 'var(--slate)' }}>
                <Link href="/" className="hover:underline" style={{ color: 'var(--teal)' }}>Home</Link>
                <span>/</span>
                <Link href="/services" className="hover:underline" style={{ color: 'var(--teal)' }}>Services</Link>
                <span>/</span>
                <span>{service.title}</span>
              </div>
              <div className="text-[32px] mb-5 leading-none" style={{ color: 'var(--teal)' }}>{service.icon}</div>
              <h1
                className="font-serif font-medium tracking-tight leading-[1.07] mb-5 max-w-[600px]"
                style={{ fontSize: 'clamp(34px, 5vw, 62px)', color: 'var(--navy)' }}
              >
                {service.title}
              </h1>
              <p className="text-[15.5px] leading-[1.78] max-w-xl mb-8" style={{ color: 'var(--slate)' }}>
                {service.shortDesc}
              </p>
              <div className="flex flex-wrap gap-3">
                <button
                  onClick={() => setBookingOpen(true)}
                  className="bg-teal-DEFAULT hover:bg-teal-dark text-white font-medium px-7 py-3.5 rounded-xl
                             transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-teal-DEFAULT/20"
                >
                  Book This Treatment
                </button>
                <a
                  href={`tel:${CLINIC.phone}`}
                  className="inline-flex items-center gap-2 font-medium px-7 py-3.5 rounded-xl transition-all"
                  style={{ border: '1.5px solid var(--border)', color: 'var(--navy)' }}
                >
                  Call Us
                </a>
              </div>
            </FadeUp>
          </div>
        </section>

        {/* Quick info bar */}
        <section style={{ background: 'white', borderBottom: '1px solid var(--border)' }}>
          <div className="max-w-container mx-auto px-6">
            <div className="grid grid-cols-2">
              {[
                { label: 'Treatment Duration', value: service.duration, icon: '🕐' },
                { label: 'Price Range', value: service.price, icon: '₹' },
              ].map((item, idx) => (
                <div key={item.label} className="px-6 py-5"
                  style={{ borderRight: idx === 0 ? '1px solid var(--border)' : 'none' }}>
                  <div className="text-[12px] font-semibold tracking-wide uppercase mb-1" style={{ color: 'var(--slate)' }}>
                    {item.icon} {item.label}
                  </div>
                  <div className="text-[15px] font-semibold" style={{ color: 'var(--navy)' }}>{item.value}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Main content */}
        <section className="py-20 lg:py-28" style={{ background: 'var(--cream)' }}>
          <div className="max-w-container mx-auto px-6">
            <div className="grid lg:grid-cols-[1fr_340px] gap-14">

              {/* Left column */}
              <div>
                {/* Full description */}
                <FadeUp>
                  <h2 className="font-serif font-medium text-[32px] mb-6 leading-[1.1]" style={{ color: 'var(--navy)' }}>
                    About the Treatment
                  </h2>
                  <p className="text-[15.5px] leading-[1.82]" style={{ color: 'var(--slate)', maxWidth: 620 }}>
                    {service.fullDesc}
                  </p>
                </FadeUp>

                {/* Benefits */}
                <FadeUp delay={0.1} className="mt-12">
                  <h2 className="font-serif font-medium text-[28px] mb-6 leading-[1.1]" style={{ color: 'var(--navy)' }}>
                    Key Benefits
                  </h2>
                  <ul className="space-y-3">
                    {service.benefits.map((b) => (
                      <li key={b} className="flex items-start gap-3">
                        <div
                          className="w-5 h-5 rounded-full flex items-center justify-center shrink-0 mt-0.5"
                          style={{ background: 'var(--teal-light)' }}
                        >
                          <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="var(--teal)" strokeWidth="3">
                            <polyline points="20 6 9 17 4 12" />
                          </svg>
                        </div>
                        <span className="text-[15px] leading-relaxed" style={{ color: 'var(--navy)' }}>{b}</span>
                      </li>
                    ))}
                  </ul>
                </FadeUp>

                {/* Service-specific FAQs */}
                <FadeUp delay={0.12} className="mt-14">
                  <h2 className="font-serif font-medium text-[28px] mb-6 leading-[1.1]" style={{ color: 'var(--navy)' }}>
                    Frequently Asked
                  </h2>
                  <div
                    className="rounded-[18px] overflow-hidden bg-white"
                    style={{ border: '1px solid var(--border)' }}
                  >
                    {service.faqs.map((faq, i) => (
                      <div
                        key={i}
                        style={{ borderBottom: i < service.faqs.length - 1 ? '1px solid var(--border)' : 'none' }}
                      >
                        <button
                          onClick={() => setOpenFaq(openFaq === i ? null : i)}
                          className="w-full text-left px-6 py-5 flex items-center justify-between gap-4"
                          style={{ background: openFaq === i ? 'var(--teal-light)' : 'transparent' }}
                        >
                          <span className="text-[15px] font-medium" style={{ color: 'var(--navy)' }}>{faq.q}</span>
                          <svg
                            width="16" height="16" viewBox="0 0 24 24" fill="none"
                            stroke="var(--teal)" strokeWidth="2.2"
                            className="shrink-0 transition-transform duration-300"
                            style={{ transform: openFaq === i ? 'rotate(180deg)' : 'rotate(0)' }}
                          >
                            <polyline points="6 9 12 15 18 9" />
                          </svg>
                        </button>
                        <div
                          className="faq-answer"
                          style={openFaq === i ? { gridTemplateRows: '1fr' } : { gridTemplateRows: '0fr' }}
                        >
                          <div>
                            <p className="px-6 pb-5 text-[14px] leading-[1.76]" style={{ color: 'var(--slate)' }}>
                              {faq.a}
                            </p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </FadeUp>
              </div>

              {/* Right sidebar: sticky booking card */}
              <div>
                <FadeUp delay={0.15}>
                  <div
                    className="sticky top-24 rounded-[20px] p-6 bg-white"
                    style={{ border: '1px solid var(--border)', boxShadow: '0 8px 40px rgba(15,23,42,0.07)' }}
                  >
                    <h3 className="font-serif text-[22px] font-medium mb-2" style={{ color: 'var(--navy)' }}>
                      Book This Treatment
                    </h3>
                    <p className="text-[13px] leading-relaxed mb-5" style={{ color: 'var(--slate)' }}>
                      Schedule a consultation. We'll confirm within a few hours.
                    </p>
                    <button
                      onClick={() => setBookingOpen(true)}
                      className="w-full py-3.5 bg-teal-DEFAULT hover:bg-teal-dark text-white font-medium
                                 rounded-xl transition-all duration-200 hover:-translate-y-0.5 mb-3"
                    >
                      Request Appointment
                    </button>
                    <a
                      href={`https://wa.me/${CLINIC.whatsapp}?text=Hi, I'd like to enquire about ${service.title}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl font-medium text-[14px] transition-all"
                      style={{ background: '#dcfce7', color: '#16a34a', border: '1.5px solid #86efac' }}
                    >
                      <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347zM12 0C5.373 0 0 5.373 0 12c0 2.122.552 4.116 1.517 5.847L0 24l6.335-1.494A11.935 11.935 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.794 9.794 0 01-5.003-1.374l-.361-.213-3.762.887.934-3.656-.235-.375A9.778 9.778 0 012.182 12C2.182 6.578 6.578 2.182 12 2.182c5.421 0 9.818 4.396 9.818 9.818 0 5.421-4.397 9.818-9.818 9.818z" />
                      </svg>
                      WhatsApp Enquiry
                    </a>

                    <div className="mt-5 pt-5" style={{ borderTop: '1px solid var(--border)' }}>
                      <p className="text-[12px] font-semibold tracking-wide uppercase mb-3" style={{ color: 'var(--slate)' }}>
                        Clinic Hours
                      </p>
                      {CLINIC.hours.map((h) => (
                        <div key={h.days} className="flex justify-between text-[13px] mb-1">
                          <span style={{ color: 'var(--slate)' }}>{h.days}</span>
                          <span className="font-medium" style={{ color: 'var(--navy)' }}>{h.time}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </FadeUp>
              </div>
            </div>
          </div>
        </section>

        {/* Related services */}
        <section className="py-16" style={{ background: 'var(--cream-dark)', borderTop: '1px solid var(--border)' }}>
          <div className="max-w-container mx-auto px-6">
            <FadeUp>
              <h2 className="font-serif font-medium text-[28px] mb-8" style={{ color: 'var(--navy)' }}>
                Other treatments we offer
              </h2>
            </FadeUp>
            <div className="grid sm:grid-cols-3 gap-4">
              {relatedServices.map((s, i) => (
                <FadeUp key={s.id} delay={i * 0.07}>
                  <Link
                    href={`/services/${s.slug}`}
                    className="group block card-hover bg-white rounded-[16px] p-5"
                    style={{ border: '1px solid var(--border)' }}
                  >
                    <div className="text-[22px] mb-3 leading-none" style={{ color: 'var(--teal)' }}>{s.icon}</div>
                    <h3 className="text-[15px] font-semibold mb-1.5" style={{ color: 'var(--navy)' }}>{s.title}</h3>
                    <p className="text-[13px] leading-relaxed" style={{ color: 'var(--slate)' }}>{s.shortDesc}</p>
                  </Link>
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
