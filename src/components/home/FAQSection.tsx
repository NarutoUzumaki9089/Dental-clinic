'use client'
import { useState } from 'react'
import { GENERAL_FAQS } from '@/content/faq'
import FadeUp from '@/components/ui/FadeUp'
import SectionHeader from '@/components/ui/SectionHeader'
import { CLINIC } from '@/content/clinic'

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  const toggle = (i: number) => setOpenIndex(openIndex === i ? null : i)

  return (
    <section className="py-20 lg:py-28" style={{ background: 'var(--cream-dark)' }}>
      <div className="max-w-container mx-auto px-6">
        <SectionHeader
          label="Frequently Asked"
          heading="Questions we often hear"
          subheading="Honest, plain-language answers to help you feel informed before your visit."
          centered
          maxW="max-w-xl"
        />

        <div
          className="max-w-[720px] mx-auto bg-white rounded-[20px] overflow-hidden"
          style={{ border: '1px solid var(--border)' }}
        >
          {GENERAL_FAQS.map((faq, i) => (
            <FadeUp key={i} delay={i * 0.04}>
              <div style={{ borderBottom: i < GENERAL_FAQS.length - 1 ? '1px solid var(--border)' : 'none' }}>
                <button
                  onClick={() => toggle(i)}
                  className="w-full text-left px-6 py-5 flex items-center justify-between gap-4
                             transition-colors duration-150"
                  style={{ background: openIndex === i ? 'var(--teal-light)' : 'transparent' }}
                  aria-expanded={openIndex === i}
                >
                  <span className="text-[15.5px] font-medium leading-snug pr-2" style={{ color: 'var(--navy)' }}>
                    {faq.q}
                  </span>
                  <svg
                    width="18" height="18" viewBox="0 0 24 24" fill="none"
                    stroke="var(--teal)" strokeWidth="2.2"
                    className="shrink-0 transition-transform duration-300"
                    style={{ transform: openIndex === i ? 'rotate(180deg)' : 'rotate(0deg)' }}
                  >
                    <polyline points="6 9 12 15 18 9" />
                  </svg>
                </button>

                <div
                  className="faq-answer"
                  style={openIndex === i ? { gridTemplateRows: '1fr' } : { gridTemplateRows: '0fr' }}
                >
                  <div>
                    <p className="px-6 pb-5 text-[14.5px] leading-[1.76]" style={{ color: 'var(--slate)' }}>
                      {faq.a}
                    </p>
                  </div>
                </div>
              </div>
            </FadeUp>
          ))}
        </div>

        {/* Schema markup for FAQPage — rendered server-side in parent page */}
        <FadeUp delay={0.2}>
          <p className="text-center text-[13px] mt-8" style={{ color: 'var(--slate)' }}>
            Have more questions?{' '}
            <a href={`tel:${CLINIC.phone}`} className="font-medium transition-colors" style={{ color: 'var(--teal)' }}>
              Call us
            </a>
            {' '}or{' '}
            <a href={`https://wa.me/${CLINIC.whatsapp}`} className="font-medium transition-colors" style={{ color: 'var(--teal)' }}>
              chat on WhatsApp
            </a>
            .
          </p>
        </FadeUp>
      </div>
    </section>
  )
}
