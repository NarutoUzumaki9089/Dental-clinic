import FadeUp from '@/components/ui/FadeUp'
import SectionHeader from '@/components/ui/SectionHeader'

const POINTS = [
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
        <circle cx="12" cy="12" r="10" />
        <polyline points="12 6 12 12 16 14" />
      </svg>
    ),
    title: 'Unhurried Appointments',
    desc: 'We schedule generous time per patient so you are never rushed, never unheard. Your concerns matter — all of them.',
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
        <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
      </svg>
    ),
    title: 'Modern Equipment',
    desc: 'RVG digital X-rays, rotary NiTi endodontics, apex locators, and LED whitening systems for precise, comfortable care.',
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
        <line x1="12" y1="1" x2="12" y2="23" />
        <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
      </svg>
    ),
    title: 'Transparent Pricing',
    desc: 'Detailed treatment plans with itemised costs before any work begins. No hidden fees, no surprise invoices.',
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      </svg>
    ),
    title: 'Clinical Sterilisation',
    desc: 'Hospital-grade autoclave sterilisation with documented protocols for every single instrument, every single time.',
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
    title: 'Family-Inclusive Care',
    desc: 'From toddlers to grandparents — we see the whole family under one roof, with tailored care at every life stage.',
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
        <polyline points="22 4 12 14.01 9 11.01" />
      </svg>
    ),
    title: '98% Satisfaction Rate',
    desc: 'Consistently high patient satisfaction built over sixteen years of word-of-mouth referrals and returning families.',
  },
]

export default function WhyUsSection() {
  return (
    <section className="py-20 lg:py-28" style={{ background: 'var(--cream)' }}>
      <div className="max-w-container mx-auto px-6">
        <SectionHeader
          label="Why Choose Us"
          heading={
            <>
              Care built on<br />
              <em className="italic" style={{ color: 'var(--slate)' }}>trust &amp; transparency</em>
            </>
          }
          subheading="Six reasons our patients keep coming back — and referring their families."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-5">
          {POINTS.map((point, i) => (
            <FadeUp key={point.title} delay={i * 0.07}>
              <div
                className="bg-white rounded-[18px] p-7 h-full"
                style={{ border: '1px solid var(--border)' }}
              >
                <div
                  className="w-11 h-11 rounded-xl flex items-center justify-center mb-5 shrink-0"
                  style={{ background: 'var(--teal-light)', color: 'var(--teal)' }}
                >
                  {point.icon}
                </div>
                <h3 className="text-[16px] font-semibold mb-2.5 leading-snug" style={{ color: 'var(--navy)' }}>
                  {point.title}
                </h3>
                <p className="text-[14px] leading-[1.72]" style={{ color: 'var(--slate)' }}>
                  {point.desc}
                </p>
              </div>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  )
}
