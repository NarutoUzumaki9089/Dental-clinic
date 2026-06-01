'use client'
import { useState } from 'react'
import Nav from '@/components/layout/Nav'
import Footer from '@/components/layout/Footer'
import StickyMobileBar from '@/components/layout/StickyMobileBar'
import AppointmentModal from '@/components/ui/AppointmentModal'
import FadeUp from '@/components/ui/FadeUp'
import ImagePlaceholder from '@/components/ui/ImagePlaceholder'
import { CLINIC } from '@/content/clinic'
import Image from 'next/image'

export default function AboutClient() {
  const [bookingOpen, setBookingOpen] = useState(false)

  return (
    <>
      <Nav onBooking={() => setBookingOpen(true)} />

      <main>
        {/* Page Hero */}
        <section
          className="pt-[108px] pb-16 lg:pb-20"
          style={{ background: 'var(--cream-dark)', borderBottom: '1px solid var(--border)' }}
        >
          <div className="max-w-container mx-auto px-6">
            <FadeUp>
              <span className="section-label">About the Practice</span>
              <div className="divider mt-3 mb-5" />
              <h1
                className="font-serif font-medium tracking-tight leading-[1.06]"
                style={{ fontSize: 'clamp(36px, 5vw, 66px)', color: 'var(--navy)' }}
              >
                Sixteen years of<br />
                <em className="italic" style={{ color: 'var(--slate)' }}>gentle, trusted care</em>
              </h1>
            </FadeUp>
          </div>
        </section>

        {/* Doctor Profile */}
        <section className="py-20 lg:py-28" style={{ background: 'var(--cream)' }}>
          <div className="max-w-container mx-auto px-6">
            <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-start">

              <FadeUp className="relative lg:sticky lg:top-24">
                <div
                      className="relative w-full max-w-[420px] mx-auto lg:mx-0 overflow-hidden rounded-[24px]"
                      style={{ aspectRatio: '3/4' }}
          >
                    <Image
                         src={CLINIC.doctor.image}
                         alt={CLINIC.doctor.name}
                         fill
                         className="object-cover"
                    />
               </div>
              </FadeUp>

              <FadeUp delay={0.1}>
                <span className="section-label">Meet the Dentist</span>
                <div className="divider mt-3 mb-6" />

                <h2 className="font-serif font-medium text-[36px] mb-2" style={{ color: 'var(--navy)' }}>
                  {CLINIC.doctor.name}
                </h2>
                <p className="text-[14px] font-semibold tracking-wide mb-7" style={{ color: 'var(--teal)' }}>
                  {CLINIC.doctor.designation}
                </p>

                <p className="text-[15.5px] leading-[1.8] mb-8" style={{ color: 'var(--slate)', maxWidth: 480 }}>
                  {CLINIC.doctor.bio}
                </p>

                {/* Full qualifications list */}
                <h3 className="text-[13px] tracking-[0.12em] uppercase font-semibold mb-4" style={{ color: 'var(--slate)' }}>
                  Academic Qualifications
                </h3>
                <ul className="space-y-3 mb-8">
                  {CLINIC.doctor.qualifications.map((q) => (
                    <li key={q} className="flex items-start gap-3">
                      <span className="mt-[7px] w-1.5 h-1.5 rounded-full shrink-0" style={{ background: 'var(--teal)' }} />
                      <span className="text-[14.5px]" style={{ color: 'var(--navy)' }}>{q}</span>
                    </li>
                  ))}
                </ul>

                {/* Specialties */}
                <h3 className="text-[13px] tracking-[0.12em] uppercase font-semibold mb-4" style={{ color: 'var(--slate)' }}>
                  Areas of Expertise
                </h3>
                <div className="flex flex-wrap gap-2 mb-8">
                  {CLINIC.doctor.specialties.map((sp) => (
                    <span
                      key={sp}
                      className="text-[12px] font-medium px-3.5 py-2 rounded-lg"
                      style={{ background: 'var(--teal-light)', color: 'var(--teal)', border: '1px solid var(--teal-mid)' }}
                    >
                      {sp}
                    </span>
                  ))}
                </div>

                {/* Credentials */}
                <div className="grid gap-2.5">
                  {[
                    { label: 'Experience', value: CLINIC.doctor.experience },
                    { label: 'Registration No.', value: CLINIC.doctor.registration },
                  ].map((item) => (
                    <div
                      key={item.label}
                      className="flex items-center gap-4 px-4 py-3.5 rounded-xl bg-white"
                      style={{ border: '1px solid var(--border)' }}
                    >
                      <span className="w-2 h-2 rounded-full shrink-0" style={{ background: 'var(--teal)' }} />
                      <span className="text-[13px] min-w-[140px]" style={{ color: 'var(--slate)' }}>{item.label}</span>
                      <span className="text-[14px] font-semibold" style={{ color: 'var(--navy)' }}>{item.value}</span>
                    </div>
                  ))}
                </div>
              </FadeUp>
            </div>
          </div>
        </section>

        {/* Practice Story */}
        <section className="py-20 lg:py-24" style={{ background: 'var(--cream-dark)' }}>
          <div className="max-w-container mx-auto px-6">
            <div className="max-w-[680px] mx-auto">
              <FadeUp>
                <span className="section-label">Our Story</span>
                <div className="divider mt-3 mb-6" />
                <h2 className="font-serif font-medium text-[38px] mb-8 leading-[1.1]" style={{ color: 'var(--navy)' }}>
                  Built on word-of-mouth,<br />
                  <em className="italic" style={{ color: 'var(--slate)' }}>for sixteen years</em>
                </h2>
              </FadeUp>
              <FadeUp delay={0.1}>
                <div className="space-y-5 text-[15.5px] leading-[1.8]" style={{ color: 'var(--slate)' }}>
                  <p>
                    Dr. Meera Sharma Dental Care was established in 2008 in Koregaon Park, Pune — a locality chosen deliberately for its family-oriented community. The practice was built on a simple conviction: that dental care need not be intimidating, painful, or transactional.
                  </p>
                  <p>
                    In the early years, the clinic grew entirely through patient referrals. No advertising, no promotions — just unhurried appointments, honest treatment plans, and a genuine commitment to each patient's comfort. That culture has never changed.
                  </p>
                  <p>
                    Today, the practice serves over three hundred active families across Pune. We have expanded our team to three specialist dentists, invested in modern diagnostic and treatment equipment, and introduced digital workflows — while keeping the warm, personal atmosphere that patients have always returned for.
                  </p>
                  <p>
                    Every clinical decision is guided by a single question: would we recommend this to our own family? That question has kept our practice honest, our patients healthy, and our relationships enduring.
                  </p>
                </div>
              </FadeUp>
            </div>
          </div>
        </section>

        {/* Stats row */}
        <section style={{ background: 'var(--cream)', borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)' }}>
          <div className="max-w-container mx-auto px-6">
            <div className="grid grid-cols-2 md:grid-cols-4">
              {CLINIC.stats.map((stat, i) => (
                <FadeUp key={stat.label} delay={i * 0.07}>
                  <div
                    className="py-8 px-5 text-center"
                    style={{
                      borderRight: i < CLINIC.stats.length - 1 ? '1px solid var(--border)' : 'none',
                      borderBottom: i < 2 ? '1px solid var(--border)' : 'none',
                    }}
                  >
                    <div
                      className="font-serif font-medium leading-none mb-1.5"
                      style={{ fontSize: 'clamp(30px, 4.5vw, 44px)', color: 'var(--navy)' }}
                    >
                      {stat.value}
                    </div>
                    <div className="text-[12px] font-medium" style={{ color: 'var(--slate)' }}>
                      {stat.label}
                    </div>
                  </div>
                </FadeUp>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-20 text-center" style={{ background: 'var(--cream)' }}>
          <FadeUp>
            <p className="text-[15px] mb-6" style={{ color: 'var(--slate)' }}>
              Ready to experience the difference?
            </p>
            <button
              onClick={() => setBookingOpen(true)}
              className="bg-teal-DEFAULT hover:bg-teal-dark text-white font-medium text-[16px]
                         px-8 py-4 rounded-xl transition-all duration-200 hover:-translate-y-0.5
                         hover:shadow-lg hover:shadow-teal-DEFAULT/20"
            >
              Book an Appointment →
            </button>
          </FadeUp>
        </section>
      </main>

      <Footer />
      <div className="h-20 md:hidden" aria-hidden="true" />
      <StickyMobileBar onBooking={() => setBookingOpen(true)} />
      <AppointmentModal open={bookingOpen} onClose={() => setBookingOpen(false)} />
    </>
  )
}
